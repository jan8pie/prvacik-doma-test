/* ==========================================================================
   Botov Kód — Herný engine, SVG grafika, blokový editor a debugger
   ========================================================================== */

(function () {
  "use strict";

  var LEVELY = window.KODOVANIE_LEVELY || [];
  var TEMY = window.KODOVANIE_TEMY || {};
  var TEXTY = window.KODOVANIE_TEXTY || {};
  var STORAGE_KEY = "prvacik-kodovanie-stav";

  var SMERY = {
    N: { dr: -1, dc: 0, deg: 0 },
    E: { dr: 0, dc: 1, deg: 90 },
    S: { dr: 1, dc: 0, deg: 180 },
    W: { dr: 0, dc: -1, deg: 270 }
  };
  var PORADIE_SMEROV = ["N", "E", "S", "W"];

  var stav = {
    lang: "sk",
    zvuk: true,
    rychlo: false,
    detsky: false,
    uroven: 0,
    levelId: LEVELY[0] ? LEVELY[0].id : "l1",
    program: [],
    targetRepeatId: null,
    poslednyVlozenyId: null,
    splnene: {},
    dalsieId: 1,
    audioCtx: null,
    sayTimer: null,
    bezi: false,
    runTimer: null,
    krokyQueue: null,
    krokIndex: 0,
    aktivnyBlokId: null,
    aktivnaIter: null,
    svet: null
  };

  /* Stav plynulého ťahania blokov (Pointer Events) */
  var dragStav = null;

  /* ================= Pomocné funkcie & preklady ================= */
  function T(kluc, nahrad) {
    var slov = TEXTY[stav.lang] || TEXTY.sk;
    var str = slov[kluc] || kluc;
    if (nahrad) {
      Object.keys(nahrad).forEach(function (k) {
        str = str.replace("{" + k + "}", nahrad[k]);
      });
    }
    return str;
  }

  function L(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[stav.lang] || obj.sk || obj.en || "";
  }

  function getLevel() {
    return LEVELY.find(function (l) { return l.id === stav.levelId; }) || LEVELY[0];
  }

  function klonujBloky(list) {
    return (list || []).map(function (b) {
      var novy = {
        id: "b" + (stav.dalsieId++),
        type: b.type,
        param: b.param
      };
      if (b.type === "repeat") {
        novy.body = klonujBloky(b.body || []);
      }
      return novy;
    });
  }

  function spocitajBloky(list) {
    var spolu = 0;
    (list || []).forEach(function (b) {
      spolu += 1;
      if (b.type === "repeat") {
        spolu += spocitajBloky(b.body || []);
      }
    });
    return spolu;
  }

  function nacitajUlozenie() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var data = JSON.parse(raw);
      if (data.lang === "sk" || data.lang === "en") stav.lang = data.lang;
      if (typeof data.zvuk === "boolean") stav.zvuk = data.zvuk;
      if (data.splnene && typeof data.splnene === "object") stav.splnene = data.splnene;
      if (data.levelId && LEVELY.some(function (l) { return l.id === data.levelId; })) {
        stav.levelId = data.levelId;
        var lvl = getLevel();
        stav.uroven = lvl.uroven;
      }
    } catch (e) { /* ignorovať chybu storage */ }
  }

  function ulozStav() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        lang: stav.lang,
        zvuk: stav.zvuk,
        splnene: stav.splnene,
        levelId: stav.levelId
      }));
    } catch (e) { /* ignorovať */ }
  }

  /* ================= Zvuk (Web Audio API) & Hlas ================= */
  function hrajTon(typ) {
    if (!stav.zvuk) return;
    try {
      if (!stav.audioCtx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        stav.audioCtx = new AC();
      }
      var ctx = stav.audioCtx;
      if (ctx.state === "suspended") ctx.resume();
      var now = ctx.currentTime;

      function ton(freq, trvanie, delay, vlna, vol) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = vlna || "sine";
        osc.frequency.setValueAtTime(freq, now + (delay || 0));
        gain.gain.setValueAtTime(vol || 0.08, now + (delay || 0));
        gain.gain.exponentialRampToValueAtTime(0.001, now + (delay || 0) + trvanie);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + (delay || 0));
        osc.stop(now + (delay || 0) + trvanie + 0.02);
      }

      if (typ === "snap") ton(520, 0.06, 0, "triangle", 0.07);
      else if (typ === "delete") ton(300, 0.08, 0, "sine", 0.06);
      else if (typ === "step") ton(360, 0.05, 0, "sine", 0.05);
      else if (typ === "collect") {
        ton(660, 0.1, 0, "triangle", 0.09);
        ton(880, 0.14, 0.07, "triangle", 0.09);
      } else if (typ === "bump") {
        ton(190, 0.15, 0, "sawtooth", 0.07);
        ton(135, 0.18, 0.09, "sawtooth", 0.06);
      } else if (typ === "mud") {
        ton(260, 0.12, 0, "square", 0.05);
        ton(180, 0.16, 0.08, "triangle", 0.07);
      } else if (typ === "win") {
        ton(523, 0.12, 0, "triangle", 0.09);
        ton(659, 0.12, 0.1, "triangle", 0.09);
        ton(784, 0.14, 0.2, "triangle", 0.09);
        ton(1046, 0.28, 0.3, "triangle", 0.1);
      }
    } catch (e) { /* audio voliteľné */ }
  }

  /* Pravidlá 16-18: rozohriatie hlasu, bez useknutia, bez bodky za číslom */
  function zastavHlas() {
    if (stav.sayTimer) {
      clearTimeout(stav.sayTimer);
      stav.sayTimer = null;
    }
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    }
  }

  function say(text, jazyk, oneskorenieMs) {
    if (!stav.zvuk || !("speechSynthesis" in window) || !text) return;
    try {
      zastavHlas();
      var clean = String(text).replace(/(\d+)\.$/, "$1");
      var warm = new SpeechSynthesisUtterance("a");
      warm.volume = 0.02;
      warm.lang = jazyk || (stav.lang === "en" ? "en-GB" : "sk-SK");

      var u = new SpeechSynthesisUtterance(clean);
      u.lang = warm.lang;
      u.rate = 0.95;

      window.speechSynthesis.speak(warm);
      stav.sayTimer = setTimeout(function () {
        stav.sayTimer = null;
        if (!stav.zvuk) return;
        window.speechSynthesis.speak(u);
      }, typeof oneskorenieMs === "number" ? oneskorenieMs : 200);
    } catch (e) { /* ignore */ }
  }

  /* ================= Inline SVG grafika (vlastná) ================= */
  function svgBot(nalada, smer) {
    var oci = "";
    var usta = "";
    var blato = "";
    if (nalada === "happy") {
      oci = '<path d="M31 46 Q35 41 39 46" stroke="#7CF29B" stroke-width="3" fill="none" stroke-linecap="round"/>' +
            '<path d="M45 46 Q49 41 53 46" stroke="#7CF29B" stroke-width="3" fill="none" stroke-linecap="round"/>';
      usta = '<path d="M35 53 Q42 60 49 53" stroke="#7CF29B" stroke-width="3" fill="none" stroke-linecap="round"/>';
    } else if (nalada === "bumped") {
      oci = '<path d="M32 42 L38 48 M38 42 L32 48" stroke="#FCA5A5" stroke-width="2.6" stroke-linecap="round"/>' +
            '<path d="M46 42 L52 48 M52 42 L46 48" stroke="#FCA5A5" stroke-width="2.6" stroke-linecap="round"/>';
      usta = '<rect x="37" y="54" width="10" height="4" rx="2" fill="#FCA5A5"/>';
    } else if (nalada === "confused") {
      oci = '<rect x="32" y="42" width="6" height="8" fill="#FDE047"/>' +
            '<rect x="46" y="44" width="6" height="6" fill="#FDE047"/>';
      usta = '<path d="M36 55 Q42 52 48 56" stroke="#FDE047" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
    } else {
      oci = '<rect x="32" y="42" width="6" height="8" rx="1" fill="#7CF29B"/>' +
            '<rect x="46" y="42" width="6" height="8" rx="1" fill="#7CF29B"/>';
      usta = '<rect x="36" y="54" width="12" height="3" rx="1" fill="#7CF29B"/>';
    }

    if (nalada === "muddy") {
      blato = '<circle cx="26" cy="64" r="5" fill="#784421" opacity="0.9"/>' +
              '<circle cx="55" cy="66" r="6" fill="#784421" opacity="0.9"/>' +
              '<circle cx="40" cy="70" r="4" fill="#5B3215" opacity="0.85"/>';
    }

    var rot = SMERY[smer] ? SMERY[smer].deg : 90;
    return '<svg viewBox="0 0 100 94" aria-label="Bot">' +
      '<g transform="translate(0,0)">' +
        '<line x1="50" y1="22" x2="50" y2="9" stroke="#4FA8D1" stroke-width="3.2"/>' +
        '<circle cx="50" cy="8" r="5" fill="#FFD23F"/>' +
        '<path d="M20 29 L38 18 L82 18 L64 29 Z" fill="#A9DDF2"/>' +
        '<path d="M64 29 L82 18 L82 61 L64 72 Z" fill="#4FA8D1"/>' +
        '<rect x="20" y="29" width="44" height="43" rx="3" fill="#73C2E6"/>' +
        '<rect x="26" y="36" width="32" height="25" rx="3" fill="#1F3550"/>' +
        oci + usta + blato +
        '<rect x="26" y="72" width="10" height="9" rx="2" fill="#2E2B36"/>' +
        '<rect x="48" y="72" width="10" height="9" rx="2" fill="#2E2B36"/>' +
      '</g>' +
      '<g transform="rotate(' + rot + ' 50 47)">' +
        '<polygon points="50,1 42,13 58,13" fill="#FACC15" stroke="#1E293B" stroke-width="2.2" stroke-linejoin="round"/>' +
      '</g>' +
    '</svg>';
  }

  function svgVevericka(poza) {
    var oci = '<circle cx="38" cy="36" r="3" fill="#2D1B0E"/><circle cx="39" cy="35" r="1" fill="#FFF"/>' +
              '<circle cx="54" cy="36" r="3" fill="#2D1B0E"/><circle cx="55" cy="35" r="1" fill="#FFF"/>';
    var usta = '<path d="M42 46 Q46 50 50 46" stroke="#5B3215" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
    var extra = "";

    if (poza === "cheer") {
      oci = '<path d="M35 37 Q38 33 41 37" stroke="#2D1B0E" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
            '<path d="M51 37 Q54 33 57 37" stroke="#2D1B0E" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
      extra = '<path d="M20 22 L23 28 L29 29 L23 32 L20 38 L17 32 L11 29 L17 28 Z" fill="#FACC15"/>';
    } else if (poza === "giggle") {
      oci = '<path d="M35 37 Q38 33 41 37" stroke="#2D1B0E" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
            '<path d="M51 37 Q54 33 57 37" stroke="#2D1B0E" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
      usta = '<ellipse cx="46" cy="48" rx="4" ry="3.5" fill="#991B1B"/>';
    } else if (poza === "think") {
      usta = '<circle cx="46" cy="47" r="2.2" fill="#5B3215"/>';
    }

    return '<svg viewBox="0 0 96 96" aria-hidden="true">' +
      '<path d="M62 72 C84 72 88 46 78 30 C72 20 62 24 62 36 C62 48 68 58 58 66 Z" fill="#E38A3E" stroke="#5B3215" stroke-width="2.5"/>' +
      '<path d="M66 64 C76 62 79 44 73 34" stroke="#F4B274" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="46" cy="67" rx="16" ry="18" fill="#E38A3E" stroke="#5B3215" stroke-width="2.5"/>' +
      '<ellipse cx="46" cy="69" rx="9" ry="12" fill="#FDEBD0"/>' +
      '<path d="M31 24 L27 10 L39 18 Z" fill="#E38A3E" stroke="#5B3215" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M61 24 L65 10 L53 18 Z" fill="#E38A3E" stroke="#5B3215" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<circle cx="46" cy="37" r="18" fill="#E38A3E" stroke="#5B3215" stroke-width="2.5"/>' +
      '<ellipse cx="46" cy="44" rx="12" ry="8.5" fill="#FDEBD0"/>' +
      '<ellipse cx="46" cy="41" rx="3" ry="2" fill="#5B3215"/>' +
      '<circle cx="34" cy="43" r="3" fill="#F29C9C" opacity="0.6"/>' +
      '<circle cx="58" cy="43" r="3" fill="#F29C9C" opacity="0.6"/>' +
      oci + usta + extra +
    '</svg>';
  }

  function svgPredmet(typ, tema) {
    if (typ === "tree") {
      if (tema.id === "jaskyna") {
        return '<svg viewBox="0 0 48 48"><rect x="8" y="14" width="32" height="26" rx="4" fill="#A16B3E" stroke="#4D2E15" stroke-width="2.5"/>' +
               '<line x1="8" y1="27" x2="40" y2="27" stroke="#4D2E15" stroke-width="2.5"/>' +
               '<line x1="20" y1="14" x2="20" y2="40" stroke="#4D2E15" stroke-width="2"/></svg>';
      }
      return '<svg viewBox="0 0 48 48">' +
        '<rect x="19" y="28" width="10" height="14" fill="' + tema.treeTrunk + '" stroke="#3B2313" stroke-width="2"/>' +
        '<rect x="8" y="8" width="32" height="24" rx="5" fill="' + tema.treeTop + '" stroke="#19522B" stroke-width="2.5"/>' +
        '<rect x="12" y="12" width="10" height="7" rx="2" fill="rgba(255,255,255,0.22)"/></svg>';
    }
    if (typ === "diamond") {
      if (tema.collectIcon === "star") {
        return '<svg viewBox="0 0 48 48"><polygon points="24,5 29,18 43,18 32,27 36,41 24,33 12,41 16,27 5,18 19,18" fill="#FACC15" stroke="#B45309" stroke-width="2.5" stroke-linejoin="round"/></svg>';
      }
      if (tema.collectIcon === "gem") {
        return '<svg viewBox="0 0 48 48"><polygon points="24,6 40,20 24,42 8,20" fill="#EC4899" stroke="#831843" stroke-width="2.5" stroke-linejoin="round"/><polygon points="24,6 32,20 24,42 16,20" fill="#F9A8D4" opacity="0.55"/></svg>';
      }
      return '<svg viewBox="0 0 48 48"><polygon points="15,8 33,8 42,20 24,42 6,20" fill="#38BDF8" stroke="#0369A1" stroke-width="2.5" stroke-linejoin="round"/>' +
             '<polygon points="15,8 33,8 24,20" fill="#BAE6FD"/>' +
             '<polygon points="6,20 42,20 24,42" fill="#0EA5E9" opacity="0.7"/></svg>';
    }
    return "";
  }

  /* ================= Stav sveta (mriežka a ciele) ================= */
  function vytvorSvet(lvl) {
    var rCount = lvl.mapa.length;
    var cCount = lvl.mapa[0].length;
    var bunky = [];
    var botR = 0, botC = 0;
    var polozkyNaMape = {};
    var pocetDiamantov = 0;

    for (var r = 0; r < rCount; r++) {
      var riadok = [];
      for (var c = 0; c < cCount; c++) {
        var ch = lvl.mapa[r][c];
        if (ch === "B") {
          botR = r;
          botC = c;
          riadok.push(".");
        } else if (ch === "*") {
          pocetDiamantov++;
          polozkyNaMape[r + "," + c] = { typ: "diamond", label: "💎" };
          riadok.push(".");
        } else if (lvl.polozky && lvl.polozky[ch]) {
          polozkyNaMape[r + "," + c] = Object.assign({ key: ch }, lvl.polozky[ch]);
          riadok.push(".");
        } else {
          riadok.push(ch);
        }
      }
      bunky.push(riadok);
    }

    return {
      rCount: rCount,
      cCount: cCount,
      bunky: bunky,
      botR: botR,
      botC: botC,
      smer: lvl.smer,
      nalada: "normal",
      polozkyNaMape: polozkyNaMape,
      pocetDiamantov: pocetDiamantov,
      zobrane: [],
      sucet: 0
    };
  }

  function resetSvet(ticho) {
    if (stav.runTimer) {
      clearTimeout(stav.runTimer);
      stav.runTimer = null;
    }
    stav.bezi = false;
    stav.krokyQueue = null;
    stav.krokIndex = 0;
    stav.aktivnyBlokId = null;
    stav.aktivnaIter = null;
    stav.svet = vytvorSvet(getLevel());
    document.getElementById("krok-info").textContent = "";
    if (!ticho) {
      zastavHlas();
      nastavBublinu("neutral", L(getLevel().zadanie), "wave");
    }
    vykresliMriezku();
    vykresliProgram();
    aktualizujTlacidla();
  }

  function aktualizujTlacidloVycistit() {
    var lvl = getLevel();
    var btn = document.getElementById("btn-vycistit");
    if (!btn) return;
    if (lvl && lvl.predvyplnene) {
      btn.innerHTML = '↺ <span>' + T("restoreBtn") + "</span>";
    } else {
      btn.innerHTML = '🗑 <span>' + T("clearBtn") + "</span>";
    }
  }

  function vyberLevel(id) {
    if (dragStav) ukonciTahanie(true);
    stav.levelId = id;
    var lvl = getLevel();
    stav.uroven = lvl.uroven;
    stav.targetRepeatId = null;
    stav.poslednyVlozenyId = null;
    stav.dalsieId = 1;
    stav.program = lvl.predvyplnene ? klonujBloky(lvl.predvyplnene) : [];
    ulozStav();
    aktualizujTlacidloVycistit();
    resetSvet(false);
    vykresliUrovne();
    vykresliPaletu();
    vykresliPatu();
    document.getElementById("vyhra-prekryv").classList.remove("otvorene");
  }

  /* ================= Kompilátor & Vykonávanie príkazov ================= */
  function kompilujBloky(list, out, iterInfo) {
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      if (b.type === "repeat") {
        var kolko = Math.max(1, Math.min(12, parseInt(b.param, 10) || 2));
        for (var k = 1; k <= kolko; k++) {
          if (out.length > 210) return;
          kompilujBloky(b.body || [], out, k + "/" + kolko);
        }
      } else {
        if (out.length > 210) return;
        out.push({
          blockId: b.id,
          type: b.type,
          param: b.param,
          iterInfo: iterInfo || null
        });
      }
    }
  }

  function jeVyhra() {
    var lvl = getLevel();
    var s = stav.svet;
    if (lvl.ciel.typ === "vsetky") {
      return Object.keys(s.polozkyNaMape).length === 0;
    }
    if (lvl.ciel.typ === "poradie") {
      return s.zobrane.length === lvl.ciel.poradie.length &&
        lvl.ciel.poradie.every(function (p, i) { return s.zobrane[i] === p; });
    }
    if (lvl.ciel.typ === "sucet") {
      return s.sucet === lvl.ciel.hodnota;
    }
    return false;
  }

  function ukonciFrontuPoZastaveni() {
    stav.krokyQueue = null;
    stav.krokIndex = 0;
  }

  function vykonajJedenKrok() {
    var lvl = getLevel();
    var tema = TEMY[lvl.tema] || TEMY.luka;
    var s = stav.svet;
    var krok = stav.krokyQueue[stav.krokIndex];
    stav.krokIndex++;
    stav.aktivnyBlokId = krok.blockId;
    stav.aktivnaIter = krok.iterInfo;

    var cmdLabel = krok.type + (krok.param ? " " + krok.param : "");
    document.getElementById("krok-info").textContent = T("stepDone", { n: stav.krokIndex, cmd: cmdLabel });

    if (krok.type === "turn") {
      var idx = PORADIE_SMEROV.indexOf(s.smer);
      if (krok.param === "right") s.smer = PORADIE_SMEROV[(idx + 1) % 4];
      else s.smer = PORADIE_SMEROV[(idx + 3) % 4];
      s.nalada = "normal";
      hrajTon("step");
      vykresliMriezku();
      vykresliProgram();
      return { pokracuj: true };
    }

    if (krok.type === "move") {
      var d = SMERY[s.smer];
      var mult = krok.param === "backward" ? -1 : 1;
      var nr = s.botR + d.dr * mult;
      var nc = s.botC + d.dc * mult;

      if (nr < 0 || nr >= s.rCount || nc < 0 || nc >= s.cCount) {
        return naraz("bumpWall", "bumped", "giggle");
      }
      var bunka = s.bunky[nr][nc];
      if (bunka === "#") return naraz("bumpWall", "bumped", "giggle");
      if (bunka === "T") return naraz("bumpTree", "bumped", "giggle");
      if (bunka === "W") {
        var kluc = tema.hazardType === "lava" ? "sizzleLava" : "splashWater";
        return naraz(kluc, "bumped", "giggle");
      }
      if (bunka === "M") {
        s.botR = nr;
        s.botC = nc;
        s.nalada = "muddy";
        hrajTon("mud");
        vykresliMriezku("muddy");
        vykresliProgram();
        nastavBublinu("chyba", T("mudSplash"), "giggle");
        ukonciFrontuPoZastaveni();
        return { pokracuj: false, zlyhalo: true };
      }

      s.botR = nr;
      s.botC = nc;
      s.nalada = "normal";
      hrajTon("step");
      vykresliMriezku();
      vykresliProgram();
      return { pokracuj: true };
    }

    if (krok.type === "collect") {
      var key = s.botR + "," + s.botC;
      var item = s.polozkyNaMape[key];
      if (!item) {
        s.nalada = "confused";
        hrajTon("bump");
        vykresliMriezku("bumped");
        vykresliProgram();
        nastavBublinu("chyba", T("collectEmpty"), "think");
        ukonciFrontuPoZastaveni();
        return { pokracuj: false, zlyhalo: true };
      }

      /* Kontrola cieľa poradia (SJL) */
      if (lvl.ciel.typ === "poradie") {
        var cakane = lvl.ciel.poradie[s.zobrane.length];
        if (item.label !== cakane) {
          s.nalada = "confused";
          hrajTon("bump");
          vykresliMriezku("bumped");
          vykresliProgram();
          nastavBublinu("chyba", T("wrongOrder", { need: cakane, got: item.label }), "think");
          ukonciFrontuPoZastaveni();
          return { pokracuj: false, zlyhalo: true };
        }
      }

      delete s.polozkyNaMape[key];
      s.zobrane.push(item.label);
      if (typeof item.value === "number") s.sucet += item.value;
      s.nalada = "happy";
      hrajTon("collect");
      zobrazIskru(s.botR, s.botC);
      vykresliMriezku();
      vykresliProgram();

      /* Kontrola prekročenia súčtu (MAT) */
      if (lvl.ciel.typ === "sucet" && s.sucet > lvl.ciel.hodnota) {
        s.nalada = "confused";
        hrajTon("bump");
        vykresliMriezku("bumped");
        nastavBublinu("chyba", T("sumTooHigh", { sum: s.sucet, target: lvl.ciel.hodnota }), "think");
        ukonciFrontuPoZastaveni();
        return { pokracuj: false, zlyhalo: true };
      }

      if (jeVyhra()) {
        ukonciFrontuPoZastaveni();
        dokonciVyhru();
        return { pokracuj: false, vyhra: true };
      }
      return { pokracuj: true };
    }

    return { pokracuj: true };
  }

  function naraz(spravaKluc, animTrieda, veverickaPoza) {
    stav.svet.nalada = "bumped";
    hrajTon("bump");
    vykresliMriezku(animTrieda);
    vykresliProgram();
    nastavBublinu("chyba", T(spravaKluc), veverickaPoza || "giggle");
    ukonciFrontuPoZastaveni();
    return { pokracuj: false, zlyhalo: true };
  }

  function najdiNevyplnenyRepeat(list) {
    for (var i = 0; i < (list || []).length; i++) {
      var b = list[i];
      if (b.type === "repeat") {
        var n = parseInt(b.param, 10);
        if (b.param === "?" || isNaN(n) || n < 1) return b;
        var inner = najdiNevyplnenyRepeat(b.body || []);
        if (inner) return inner;
      }
    }
    return null;
  }

  function najdiPrazdnyRepeat(list) {
    for (var i = 0; i < (list || []).length; i++) {
      var b = list[i];
      if (b.type === "repeat") {
        if (!b.body || b.body.length === 0) return b;
        var inner = najdiPrazdnyRepeat(b.body);
        if (inner) return inner;
      }
    }
    return null;
  }

  function pripravFrontu() {
    if (stav.program.length === 0) {
      nastavBublinu("chyba", T("emptyProgram"), "think");
      return false;
    }
    var zlyRepeat = najdiNevyplnenyRepeat(stav.program);
    if (zlyRepeat) {
      stav.aktivnyBlokId = zlyRepeat.id;
      stav.aktivnaIter = null;
      vykresliProgram();
      hrajTon("bump");
      nastavBublinu("chyba", T("repeatMissingCount"), "think");
      return false;
    }
    var prazdnyRepeat = najdiPrazdnyRepeat(stav.program);
    if (prazdnyRepeat) {
      stav.aktivnyBlokId = prazdnyRepeat.id;
      stav.aktivnaIter = null;
      vykresliProgram();
      hrajTon("bump");
      nastavBublinu("chyba", T("emptyRepeat"), "think");
      return false;
    }
    var q = [];
    kompilujBloky(stav.program, q);
    if (q.length === 0) {
      nastavBublinu("chyba", T("emptyProgram"), "think");
      return false;
    }
    if (q.length > 200) {
      nastavBublinu("chyba", T("tooManySteps"), "think");
      return false;
    }
    stav.krokyQueue = q;
    stav.krokIndex = 0;
    return true;
  }

  function spustiRun() {
    if (stav.bezi) return;
    if (!stav.krokyQueue || stav.krokIndex >= stav.krokyQueue.length) {
      resetSvet(true);
      if (!pripravFrontu()) return;
    }
    stav.bezi = true;
    aktualizujTlacidla();

    function tick() {
      if (!stav.bezi) return;
      if (!stav.krokyQueue || stav.krokIndex >= stav.krokyQueue.length) {
        skontrolujKoniecBezVyhry();
        return;
      }
      var res = vykonajJedenKrok();
      if (!res.pokracuj) {
        stav.bezi = false;
        aktualizujTlacidla();
        return;
      }
      if (!stav.krokyQueue || stav.krokIndex >= stav.krokyQueue.length) {
        stav.runTimer = setTimeout(skontrolujKoniecBezVyhry, stav.rychlo ? 180 : 320);
        return;
      }
      stav.runTimer = setTimeout(tick, stav.rychlo ? 250 : 540);
    }

    tick();
  }

  function spustiStep() {
    if (stav.bezi) return;
    if (!stav.krokyQueue) {
      resetSvet(true);
      if (!pripravFrontu()) return;
    }
    if (stav.krokIndex >= stav.krokyQueue.length) {
      skontrolujKoniecBezVyhry();
      return;
    }
    var res = vykonajJedenKrok();
    if (res.pokracuj && stav.krokyQueue && stav.krokIndex >= stav.krokyQueue.length) {
      skontrolujKoniecBezVyhry();
    }
  }

  function skontrolujKoniecBezVyhry() {
    stav.bezi = false;
    stav.krokyQueue = null;
    stav.krokIndex = 0;
    stav.aktivnyBlokId = null;
    stav.aktivnaIter = null;
    vykresliProgram();
    aktualizujTlacidla();

    if (jeVyhra()) {
      dokonciVyhru();
      return;
    }
    var lvl = getLevel();
    if (lvl.ciel.typ === "sucet") {
      nastavBublinu("chyba", T("sumTooLow", { sum: stav.svet.sucet, target: lvl.ciel.hodnota }), "think");
    } else {
      nastavBublinu("chyba", T("notAllCollected"), "think");
    }
    hrajTon("bump");
  }

  function dokonciVyhru() {
    stav.bezi = false;
    var lvl = getLevel();
    var pocet = spocitajBloky(stav.program);
    stav.splnene[lvl.id] = {
      bloky: pocet,
      optimal: pocet <= lvl.maxBloky
    };
    ulozStav();
    hrajTon("win");
    vykresliMriezku("happy");
    vykresliUrovne();
    aktualizujTlacidla();

    var pochvala = pocet <= lvl.maxBloky ? T("winPerfect") : T("winSolved");
    var vyhraRec = stav.detsky ? (T("winTitle") + " " + T("winHandBack")) : (T("winTitle") + " " + pochvala);
    nastavBublinu("ok", T("winTitle") + " " + pochvala, "cheer", true);
    say(vyhraRec, null, 380);

    document.getElementById("vyhra-nadpis").textContent = T("winTitle");
    document.getElementById("vyhra-detail").textContent =
      pochvala + " (" + pocet + " / " + lvl.maxBloky + " " + T("blocksLabel") + ")";

    var dietaInfo = document.getElementById("vyhra-dieta-info");
    dietaInfo.style.display = stav.detsky ? "block" : "none";
    dietaInfo.textContent = T("winHandBack");

    var idx = LEVELY.findIndex(function (l) { return l.id === lvl.id; });
    var btnDalsi = document.getElementById("btn-dalsi");
    btnDalsi.style.display = idx < LEVELY.length - 1 ? "inline-flex" : "none";
    btnDalsi.textContent = T("nextLevel") + " →";
    document.getElementById("btn-znova").textContent = "↺ " + T("playAgain");

    setTimeout(function () {
      document.getElementById("vyhra-prekryv").classList.add("otvorene");
    }, 350);
  }

  /* ================= Vykresľovanie mriežky a cieľov ================= */
  function vykresliMriezku(animTrieda) {
    var lvl = getLevel();
    var tema = TEMY[lvl.tema] || TEMY.luka;
    var s = stav.svet;
    var plocha = document.getElementById("mriezka-plocha");
    var scenaObal = document.getElementById("scena-obal");
    scenaObal.className = "scena-obal tema-" + tema.id;

    var maxTile = s.cCount >= 8 ? 46 : (s.cCount >= 7 ? 50 : 56);
    if (window.innerWidth < 480) maxTile = Math.min(maxTile, Math.floor((window.innerWidth - 76) / s.cCount));
    plocha.style.setProperty("--tile", maxTile + "px");
    plocha.style.gridTemplateColumns = "repeat(" + s.cCount + ", " + maxTile + "px)";

    plocha.innerHTML = "";
    for (var r = 0; r < s.rCount; r++) {
      for (var c = 0; c < s.cCount; c++) {
        var ch = s.bunky[r][c];
        var tile = document.createElement("div");
        tile.className = "dlazdica";

        if (ch === "#") {
          tile.classList.add("typ-wall");
          tile.style.backgroundColor = tema.wallTop;
          tile.style.setProperty("--lip", tema.wallFront);
        } else if (ch === "W") {
          tile.classList.add(tema.hazardType === "lava" ? "typ-lava" : "typ-water");
        } else if (ch === "M") {
          tile.classList.add("typ-mud");
        } else {
          tile.style.backgroundColor = (r + c) % 2 === 0 ? tema.groundA : tema.groundB;
          tile.style.setProperty("--lip", tema.groundLip);
        }

        if (ch === "T") {
          var prekazka = document.createElement("div");
          prekazka.className = "predmet-v-poli";
          prekazka.innerHTML = svgPredmet("tree", tema);
          tile.appendChild(prekazka);
        }

        var item = s.polozkyNaMape[r + "," + c];
        if (item) {
          var vec = document.createElement("div");
          if (item.typ === "diamond") {
            vec.className = "predmet-v-poli plava";
            vec.innerHTML = svgPredmet("diamond", tema);
          } else {
            vec.className = "polozka-kocka" + (item.typ === "cislo" ? " cislo" : "");
            vec.textContent = item.label;
          }
          tile.appendChild(vec);
        }

        plocha.appendChild(tile);
      }
    }

    var botEl = document.createElement("div");
    botEl.className = "bot-hrac" + (animTrieda ? " " + animTrieda : "");
    var krokPx = maxTile + 4;
    botEl.style.transform = "translate(" + (s.botC * krokPx) + "px, " + (s.botR * krokPx) + "px)";
    botEl.innerHTML = '<div class="bot-vnutor">' + svgBot(s.nalada, s.smer) + "</div>";
    plocha.appendChild(botEl);

    vykresliCiel();
  }

  function zobrazIskru(r, c) {
    var plocha = document.getElementById("mriezka-plocha");
    var tilePx = parseInt(getComputedStyle(plocha).getPropertyValue("--tile"), 10) || 54;
    var el = document.createElement("div");
    el.className = "iskra-efekt";
    el.textContent = "✨";
    el.style.left = (6 + c * (tilePx + 4)) + "px";
    el.style.top = (6 + r * (tilePx + 4)) + "px";
    plocha.appendChild(el);
    setTimeout(function () { el.remove(); }, 600);
  }

  function vykresliCiel() {
    var lvl = getLevel();
    var tema = TEMY[lvl.tema] || TEMY.luka;
    var s = stav.svet;
    var box = document.getElementById("ciel-odznak");
    box.innerHTML = "";

    var prefix = document.createElement("span");
    prefix.textContent = T("goalPrefix") + ": ";
    box.appendChild(prefix);

    if (lvl.ciel.typ === "vsetky") {
      var ik = tema.collectIcon === "star" ? "⭐ " : "💎 ";
      var span = document.createElement("span");
      span.textContent = ik + s.zobrane.length + " / " + s.pocetDiamantov;
      box.appendChild(span);
    } else if (lvl.ciel.typ === "poradie") {
      lvl.ciel.poradie.forEach(function (ch, idx) {
        var slot = document.createElement("span");
        var hotovo = idx < s.zobrane.length;
        slot.className = "pismeno-slot" + (hotovo ? " ok" : "");
        slot.textContent = hotovo ? s.zobrane[idx] : "_";
        box.appendChild(slot);
      });
    } else if (lvl.ciel.typ === "sucet") {
      var sumSpan = document.createElement("span");
      var cisla = s.zobrane.length ? s.zobrane.join(" + ") + " = " + s.sucet : "0";
      sumSpan.textContent = cisla + " / " + lvl.ciel.hodnota;
      box.appendChild(sumSpan);
    }
  }

  function nastavBublinu(typ, sprava, veverickaPoza, bezHlasu) {
    var lvl = getLevel();
    var tema = TEMY[lvl.tema] || TEMY.luka;
    var bublina = document.getElementById("stav-bublina");
    bublina.className = "prichod-bublina" + (typ === "ok" ? " stav-ok" : typ === "chyba" ? " stav-chyba" : "");
    document.getElementById("vevericka-box").innerHTML = svgVevericka(veverickaPoza || "wave");
    document.getElementById("level-nazov").textContent = L(lvl.nazov);
    document.getElementById("tema-odznak").textContent = L(tema.nazov);
    document.getElementById("level-zadanie").textContent = sprava || L(lvl.zadanie);
    document.getElementById("level-rada").textContent = typ === "neutral" ? L(lvl.rada) : L(lvl.zadanie);

    /* Automaticky prečítať reakciu pri akcii (náraz, láva, mláka, chyba, výhra) */
    if (!bezHlasu && (typ === "chyba" || typ === "ok") && sprava) {
      say(sprava, null, 240);
    }
  }

  /* ================= Editor blokov (Plynulé ťahanie + Ťukanie) ================= */
  function najdiZoznamPreId(list, targetId) {
    if (!targetId || targetId === "root") return list;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === targetId && list[i].type === "repeat") return list[i].body;
      if (list[i].type === "repeat") {
        var found = najdiZoznamPreId(list[i].body, targetId);
        if (found) return found;
      }
    }
    return null;
  }

  function najdiBlokPodlaId(list, id) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
      if (list[i].type === "repeat") {
        var f = najdiBlokPodlaId(list[i].body, id);
        if (f) return f;
      }
    }
    return null;
  }

  function vyberZoznamu(list, id) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list.splice(i, 1)[0];
      if (list[i].type === "repeat") {
        var res = vyberZoznamu(list[i].body, id);
        if (res) return res;
      }
    }
    return null;
  }

  function vytvorNovyBlok(type) {
    var b = { id: "b" + (stav.dalsieId++), type: type };
    if (type === "move") b.param = "forward";
    else if (type === "turn") b.param = "right";
    else if (type === "repeat") { b.param = "?"; b.body = []; }
    return b;
  }

  function pridajBlokTuknutim(type) {
    var ciel = najdiZoznamPreId(stav.program, stav.targetRepeatId) || stav.program;
    var novy = vytvorNovyBlok(type);
    ciel.push(novy);
    stav.poslednyVlozenyId = novy.id;
    if (type === "repeat") stav.targetRepeatId = novy.id;
    hrajTon("snap");
    poZmeneProgramu();
  }

  function poZmeneProgramu() {
    stav.krokyQueue = null;
    stav.krokIndex = 0;
    stav.aktivnyBlokId = null;
    stav.aktivnaIter = null;
    if (stav.bezi) {
      stav.bezi = false;
      clearTimeout(stav.runTimer);
    }
    vykresliProgram();
    stav.poslednyVlozenyId = null;
    aktualizujTlacidla();
  }

  /* ---- Pomocné funkcie pre plynulé ťahanie (Pointer Events) ---- */
  function popisBlokuText(blok) {
    if (blok.type === "move") return "⬆ move " + (blok.param || "forward");
    if (blok.type === "turn") return "↪ turn " + (blok.param || "right");
    if (blok.type === "collect") return "💎 collect";
    return "🔁 repeat " + (blok.param || "?") + " times";
  }

  function vytvorGhostBlok(blok) {
    var ghost = document.createElement("div");
    ghost.className = "plavajuci-blok kod-blok typ-" + blok.type;
    var hlava = document.createElement("div");
    hlava.className = "kod-hlava";
    hlava.textContent = popisBlokuText(blok);
    ghost.appendChild(hlava);
    if (blok.type === "repeat" && blok.body && blok.body.length > 0) {
      var telo = document.createElement("div");
      telo.className = "repeat-telo";
      telo.style.fontSize = "12px";
      telo.style.color = "#2B1A00";
      telo.textContent = "+ " + spocitajBloky(blok.body) + " " + T("blocksLabel");
      ghost.appendChild(telo);
    }
    return ghost;
  }

  function vytvorDropMedzeru(blok) {
    var m = document.createElement("div");
    m.className = "drop-medzera";
    m.textContent = "↳ " + popisBlokuText(blok);
    return m;
  }

  function najdiPriameDieta(el, trieda) {
    for (var i = 0; i < el.children.length; i++) {
      if (el.children[i].classList && el.children[i].classList.contains(trieda)) {
        return el.children[i];
      }
    }
    return null;
  }

  function ziskajPriameBloky(containerEl) {
    var out = [];
    for (var i = 0; i < containerEl.children.length; i++) {
      var ch = containerEl.children[i];
      if (ch.classList && ch.classList.contains("kod-blok")) {
        out.push(ch);
      }
    }
    return out;
  }

  function najdiKontajnerElPodlaId(targetId) {
    if (!targetId || targetId === "root") {
      return document.getElementById("zoznam-blokov");
    }
    return document.querySelector('[data-drop-list="' + targetId + '"]');
  }

  function umiestniMedzeru(containerEl, targetId, index) {
    if (!dragStav || !dragStav.medzeraEl || !containerEl) return;
    if (dragStav.dropTargetId === targetId && dragStav.dropIndex === index && dragStav.medzeraEl.parentNode === containerEl) {
      return;
    }
    /* Odstrániť príznak z predchádzajúceho repeat-telo */
    if (dragStav.medzeraEl.parentNode && dragStav.medzeraEl.parentNode.classList) {
      var oldPrazdne = najdiPriameDieta(dragStav.medzeraEl.parentNode, "repeat-prazdne");
      if (oldPrazdne) oldPrazdne.style.display = "";
    }

    dragStav.dropTargetId = targetId;
    dragStav.dropIndex = index;

    var blokDeti = ziskajPriameBloky(containerEl);
    if (index < blokDeti.length) {
      containerEl.insertBefore(dragStav.medzeraEl, blokDeti[index]);
    } else {
      containerEl.appendChild(dragStav.medzeraEl);
    }

    var newPrazdne = najdiPriameDieta(containerEl, "repeat-prazdne");
    if (newPrazdne) newPrazdne.style.display = "none";
  }

  function skryMedzeru() {
    if (!dragStav || !dragStav.medzeraEl) return;
    if (dragStav.medzeraEl.parentNode) {
      var pr = najdiPriameDieta(dragStav.medzeraEl.parentNode, "repeat-prazdne");
      if (pr) pr.style.display = "";
      dragStav.medzeraEl.parentNode.removeChild(dragStav.medzeraEl);
    }
    dragStav.dropTargetId = null;
    dragStav.dropIndex = -1;
  }

  function najdiPoziciuVlozenia(containerEl, listId, x, y) {
    var deti = ziskajPriameBloky(containerEl);
    for (var i = 0; i < deti.length; i++) {
      var blokEl = deti[i];
      if (blokEl.classList.contains("typ-repeat")) {
        var hlavaEl = najdiPriameDieta(blokEl, "kod-hlava");
        var teloEl = najdiPriameDieta(blokEl, "repeat-telo");
        if (hlavaEl && teloEl) {
          var hlavaRect = hlavaEl.getBoundingClientRect();
          var teloRect = teloEl.getBoundingClientRect();
          /* Horná polovica hlavičky repeat -> vložiť PRED repeat */
          if (y < hlavaRect.top + hlavaRect.height * 0.55) {
            return { containerEl: containerEl, targetId: listId, index: i };
          }
          /* Vnútro C-bloku repeat (nad spodnou 12px lištou) -> zostúpiť dovnútra slučky */
          if (y <= teloRect.bottom - 14) {
            var innerId = teloEl.getAttribute("data-drop-list");
            return najdiPoziciuVlozenia(teloEl, innerId, x, y);
          }
          /* Spodná lišta C-bloku alebo nižšie -> pokračovať (vloží sa ZA repeat) */
        }
      } else {
        var r = blokEl.getBoundingClientRect();
        if (y < r.top + r.height * 0.5) {
          return { containerEl: containerEl, targetId: listId, index: i };
        }
      }
    }
    return { containerEl: containerEl, targetId: listId, index: deti.length };
  }

  function bodVObdlzniku(x, y, rect, pad) {
    var p = pad || 0;
    return x >= rect.left - p && x <= rect.right + p &&
           y >= rect.top - p && y <= rect.bottom + p;
  }

  function aktualizujCielTahania(x, y) {
    if (!dragStav || !dragStav.started) return;
    var kos = document.getElementById("kos-zona");
    var kosText = document.getElementById("kos-text");
    var paleta = document.getElementById("paleta");
    var plocha = document.getElementById("pracovna-plocha");

    var kosRect = kos.getBoundingClientRect();
    var paletaRect = paleta.getBoundingClientRect();
    var plochaRect = plocha.getBoundingClientRect();

    /* Kontrola koša / vymazania */
    var nadKosom = bodVObdlzniku(x, y, kosRect, 6) ||
      (dragStav.source === "workspace" && bodVObdlzniku(x, y, paletaRect, 4));

    if (nadKosom) {
      skryMedzeru();
      plocha.classList.remove("drag-over");
      if (dragStav.source === "workspace") {
        dragStav.overTrash = true;
        kos.classList.add("drag-over");
        kosText.textContent = T("dropDelete");
      } else {
        dragStav.overTrash = false;
      }
      return;
    }

    var vPloche = x >= plochaRect.left - 34 && x <= plochaRect.right + 34 &&
                  y >= plochaRect.top - 24 && y <= plochaRect.bottom + 46;

    if (!vPloche) {
      skryMedzeru();
      plocha.classList.remove("drag-over");
      if (dragStav.source === "workspace") {
        dragStav.overTrash = true;
        kos.classList.add("drag-over");
        kosText.textContent = T("dropDelete");
      } else {
        dragStav.overTrash = false;
        kos.classList.remove("drag-over");
        kosText.textContent = T("dragHint");
      }
      return;
    }

    dragStav.overTrash = false;
    kos.classList.remove("drag-over");
    kosText.textContent = T("dragHint");
    plocha.classList.add("drag-over");

    var rootZoznam = document.getElementById("zoznam-blokov");
    var pos = najdiPoziciuVlozenia(rootZoznam, "root", x, y);
    umiestniMedzeru(pos.containerEl, pos.targetId, pos.index);
  }

  function posunGhost(x, y) {
    if (!dragStav || !dragStav.ghostEl) return;
    var gx = Math.round(x - dragStav.offsetX);
    var gy = Math.round(y - dragStav.offsetY);
    dragStav.ghostEl.style.transform = "translate3d(" + gx + "px, " + gy + "px, 0) rotate(1.5deg)";
  }

  function zacniAktivneTahanie(e) {
    dragStav.started = true;
    document.body.classList.add("tahanie-aktivne");

    if (stav.bezi) {
      stav.bezi = false;
      clearTimeout(stav.runTimer);
      aktualizujTlacidla();
    }
    stav.krokyQueue = null;
    stav.krokIndex = 0;
    stav.aktivnyBlokId = null;
    stav.aktivnaIter = null;

    if (dragStav.source === "palette") {
      dragStav.blok = vytvorNovyBlok(dragStav.paletteType);
    } else {
      vyberZoznamu(stav.program, dragStav.blok.id);
      vykresliProgram();
    }

    dragStav.ghostEl = vytvorGhostBlok(dragStav.blok);
    document.body.appendChild(dragStav.ghostEl);
    dragStav.medzeraEl = vytvorDropMedzeru(dragStav.blok);
    posunGhost(e.clientX, e.clientY);

    if (dragStav.source === "workspace") {
      var origTarget = dragStav.origParentId || "root";
      var origEl = najdiKontajnerElPodlaId(origTarget);
      if (origEl) {
        umiestniMedzeru(origEl, origTarget, dragStav.origIndex);
      }
    }
    aktualizujCielTahania(e.clientX, e.clientY);
  }

  function ukonciTahanie(zrusene) {
    if (!dragStav) return;
    var d = dragStav;
    dragStav = null;

    document.body.classList.remove("tahanie-aktivne");
    document.getElementById("pracovna-plocha").classList.remove("drag-over");
    var kos = document.getElementById("kos-zona");
    kos.classList.remove("drag-over");
    document.getElementById("kos-text").textContent = T("dragHint");

    if (d.ghostEl && d.ghostEl.parentNode) {
      d.ghostEl.parentNode.removeChild(d.ghostEl);
    }
    if (d.medzeraEl && d.medzeraEl.parentNode) {
      var pr = najdiPriameDieta(d.medzeraEl.parentNode, "repeat-prazdne");
      if (pr) pr.style.display = "";
      d.medzeraEl.parentNode.removeChild(d.medzeraEl);
    }

    /* Krátke ťuknutie bez ťahania */
    if (!d.started) {
      if (!zrusene && d.source === "palette") {
        pridajBlokTuknutim(d.paletteType);
      } else if (!zrusene && d.source === "workspace" && d.blok && d.blok.type === "repeat") {
        stav.targetRepeatId = (stav.targetRepeatId === d.blok.id) ? (d.origParentId || null) : d.blok.id;
        vykresliProgram();
      }
      return;
    }

    /* Zrušenie (Escape / pointercancel) vráti presúvaný blok späť */
    if (zrusene) {
      if (d.source === "workspace") {
        var origZoznam = najdiZoznamPreId(stav.program, d.origParentId) || stav.program;
        var kamSpat = Math.min(d.origIndex, origZoznam.length);
        origZoznam.splice(kamSpat, 0, d.blok);
      }
      poZmeneProgramu();
      return;
    }

    /* Platné vloženie do rozostúpenej medzery */
    if (d.dropTargetId && d.dropIndex >= 0 && !d.overTrash) {
      var ciel = najdiZoznamPreId(stav.program, d.dropTargetId) || stav.program;
      var idx = Math.min(d.dropIndex, ciel.length);
      ciel.splice(idx, 0, d.blok);
      stav.poslednyVlozenyId = d.blok.id;

      if (d.source === "palette" && d.blok.type === "repeat") {
        stav.targetRepeatId = d.blok.id;
      } else {
        stav.targetRepeatId = d.dropTargetId === "root" ? null : d.dropTargetId;
      }
      hrajTon("snap");
      poZmeneProgramu();
      return;
    }

    /* Pustenie do koša alebo mimo pracovnej plochy */
    if (d.source === "workspace") {
      if (stav.targetRepeatId === d.blok.id) stav.targetRepeatId = null;
      hrajTon("delete");
      poZmeneProgramu();
    }
  }

  function pripojGlobalneTahanie() {
    window.addEventListener("pointermove", function (e) {
      if (!dragStav || e.pointerId !== dragStav.pointerId) return;
      var dx = e.clientX - dragStav.startX;
      var dy = e.clientY - dragStav.startY;
      if (!dragStav.started) {
        if (dx * dx + dy * dy < 36) return;
        zacniAktivneTahanie(e);
      } else {
        if (e.clientY > window.innerHeight - 44) window.scrollBy(0, 12);
        else if (e.clientY < 44) window.scrollBy(0, -12);
        posunGhost(e.clientX, e.clientY);
        aktualizujCielTahania(e.clientX, e.clientY);
      }
    });

    window.addEventListener("pointerup", function (e) {
      if (!dragStav || e.pointerId !== dragStav.pointerId) return;
      if (dragStav.started) {
        aktualizujCielTahania(e.clientX, e.clientY);
      }
      ukonciTahanie(false);
    });

    window.addEventListener("pointercancel", function (e) {
      if (!dragStav || e.pointerId !== dragStav.pointerId) return;
      ukonciTahanie(true);
    });

    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && dragStav) {
        ukonciTahanie(true);
      }
    });
  }

  /* ---- Vykresľovanie palety a stromu blokov ---- */
  function vykresliPaletu() {
    var lvl = getLevel();
    var paleta = document.getElementById("paleta");
    paleta.innerHTML = "";

    var definicie = [
      { type: "move", text: "⬆ move forward" },
      { type: "turn", text: "↪ turn right" },
      { type: "collect", text: "💎 collect" },
      { type: "repeat", text: "🔁 repeat ?×" }
    ];

    definicie.forEach(function (def) {
      if (lvl.povolene.indexOf(def.type) === -1) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "paleta-blok typ-" + def.type;
      btn.textContent = def.text;

      btn.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        e.preventDefault();
        var rect = btn.getBoundingClientRect();
        dragStav = {
          pointerId: e.pointerId,
          source: "palette",
          paletteType: def.type,
          blok: null,
          startX: e.clientX,
          startY: e.clientY,
          offsetX: e.clientX - rect.left,
          offsetY: e.clientY - rect.top,
          started: false,
          ghostEl: null,
          medzeraEl: null,
          dropTargetId: null,
          dropIndex: -1,
          overTrash: false
        };
      });

      /* Ovládanie klávesnicou (Enter / Medzerník majú detail === 0) */
      btn.addEventListener("click", function (e) {
        if (e.detail === 0) {
          pridajBlokTuknutim(def.type);
        }
      });

      paleta.appendChild(btn);
    });
  }

  function vykresliZoznamBlokov(list, container, parentRepeatId) {
    list.forEach(function (blok, index) {
      var wrap = document.createElement("div");
      wrap.className = "kod-blok typ-" + blok.type +
        (stav.aktivnyBlokId === blok.id ? " bezi-teraz" : "") +
        (stav.poslednyVlozenyId === blok.id ? " prave-vlozeny" : "");
      wrap.setAttribute("data-blok-id", blok.id);

      var hlava = document.createElement("div");
      hlava.className = "kod-hlava";

      hlava.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        if (e.target && e.target.closest && e.target.closest("select, option, button, .kod-akcie")) {
          return;
        }
        e.preventDefault();
        e.stopPropagation();
        var rect = wrap.getBoundingClientRect();
        dragStav = {
          pointerId: e.pointerId,
          source: "workspace",
          blok: blok,
          origParentId: parentRepeatId || null,
          origIndex: index,
          startX: e.clientX,
          startY: e.clientY,
          offsetX: Math.min(Math.max(16, e.clientX - rect.left), 160),
          offsetY: Math.min(Math.max(12, e.clientY - rect.top), 32),
          started: false,
          ghostEl: null,
          medzeraEl: null,
          dropTargetId: null,
          dropIndex: -1,
          overTrash: false
        };
      });

      var grip = document.createElement("span");
      grip.className = "kod-grip";
      grip.setAttribute("aria-hidden", "true");
      grip.textContent = "⋮⋮";
      hlava.appendChild(grip);

      var ikona = document.createElement("span");
      ikona.textContent = blok.type === "move" ? "⬆" :
                          blok.type === "turn" ? "↪" :
                          blok.type === "collect" ? "💎" : "🔁";
      hlava.appendChild(ikona);

      var nazov = document.createElement("span");
      nazov.textContent = blok.type === "repeat" ? "repeat" : blok.type;
      hlava.appendChild(nazov);

      if (blok.type === "move" || blok.type === "turn" || blok.type === "repeat") {
        var sel = document.createElement("select");
        sel.className = "kod-select";
        var opts = blok.type === "move" ? ["forward", "backward"] :
                   blok.type === "turn" ? ["right", "left"] :
                   ["?", 2, 3, 4, 5, 6, 7, 8, 9];
        opts.forEach(function (val) {
          var o = document.createElement("option");
          o.value = String(val);
          o.textContent = String(val);
          if (String(blok.param) === String(val)) o.selected = true;
          sel.appendChild(o);
        });
        ["click", "mousedown", "pointerdown", "touchstart"].forEach(function (ev) {
          sel.addEventListener(ev, function (e) { e.stopPropagation(); });
        });
        sel.addEventListener("change", function () {
          blok.param = blok.type === "repeat"
            ? (sel.value === "?" ? "?" : parseInt(sel.value, 10))
            : sel.value;
          hrajTon("snap");
          poZmeneProgramu();
        });
        hlava.appendChild(sel);

        if (blok.type === "repeat") {
          var timesTxt = document.createElement("span");
          timesTxt.textContent = "times";
          hlava.appendChild(timesTxt);
        }
      }

      if (stav.aktivnyBlokId === blok.id && stav.aktivnaIter) {
        var iterB = document.createElement("span");
        iterB.className = "iter-odznak";
        iterB.textContent = stav.aktivnaIter;
        hlava.appendChild(iterB);
      }

      var akcie = document.createElement("div");
      akcie.className = "kod-akcie";

      var btnUp = document.createElement("button");
      btnUp.type = "button";
      btnUp.className = "blok-mini-btn";
      btnUp.title = T("moveUp");
      btnUp.textContent = "↑";
      btnUp.disabled = index === 0;
      btnUp.addEventListener("click", function (e) {
        e.stopPropagation();
        if (index > 0) {
          var tmp = list[index - 1];
          list[index - 1] = list[index];
          list[index] = tmp;
          stav.poslednyVlozenyId = blok.id;
          poZmeneProgramu();
        }
      });

      var btnDown = document.createElement("button");
      btnDown.type = "button";
      btnDown.className = "blok-mini-btn";
      btnDown.title = T("moveDown");
      btnDown.textContent = "↓";
      btnDown.disabled = index === list.length - 1;
      btnDown.addEventListener("click", function (e) {
        e.stopPropagation();
        if (index < list.length - 1) {
          var tmp = list[index + 1];
          list[index + 1] = list[index];
          list[index] = tmp;
          stav.poslednyVlozenyId = blok.id;
          poZmeneProgramu();
        }
      });

      var btnDel = document.createElement("button");
      btnDel.type = "button";
      btnDel.className = "blok-mini-btn";
      btnDel.title = T("removeBlock");
      btnDel.textContent = "×";
      btnDel.addEventListener("click", function (e) {
        e.stopPropagation();
        list.splice(index, 1);
        if (stav.targetRepeatId === blok.id) stav.targetRepeatId = parentRepeatId || null;
        hrajTon("delete");
        poZmeneProgramu();
      });

      [btnUp, btnDown, btnDel].forEach(function (b) {
        b.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
        akcie.appendChild(b);
      });
      hlava.appendChild(akcie);
      wrap.appendChild(hlava);

      if (blok.type === "repeat") {
        var telo = document.createElement("div");
        telo.className = "repeat-telo" + (stav.targetRepeatId === blok.id ? " aktivny-ciel" : "");
        telo.setAttribute("data-drop-list", blok.id);
        telo.addEventListener("click", function (e) {
          if (e.target && e.target.closest && e.target.closest("select, button, .kod-hlava")) return;
          e.stopPropagation();
          stav.targetRepeatId = (stav.targetRepeatId === blok.id) ? (parentRepeatId || null) : blok.id;
          vykresliProgram();
        });

        if (!blok.body || blok.body.length === 0) {
          var prazdne = document.createElement("div");
          prazdne.className = "repeat-prazdne";
          prazdne.textContent = stav.lang === "en" ? "Tap here or drag blocks inside" : "Ťukni sem alebo sem presuň bloky";
          telo.appendChild(prazdne);
        } else {
          vykresliZoznamBlokov(blok.body, telo, blok.id);
        }
        wrap.appendChild(telo);
      }

      container.appendChild(wrap);
    });
  }

  function vykresliProgram() {
    var lvl = getLevel();
    var plocha = document.getElementById("pracovna-plocha");
    var zoznam = document.getElementById("zoznam-blokov");
    zoznam.setAttribute("data-drop-list", "root");
    zoznam.innerHTML = "";

    if (stav.targetRepeatId && !najdiBlokPodlaId(stav.program, stav.targetRepeatId)) {
      stav.targetRepeatId = null;
    }

    plocha.classList.toggle("aktivny-ciel", !stav.targetRepeatId);
    document.getElementById("ciel-vkladania-text").textContent =
      stav.targetRepeatId ? "🔁 " + T("targetInsideHint") : "▶ " + T("targetRootHint");

    vykresliZoznamBlokov(stav.program, zoznam, null);

    var pocet = spocitajBloky(stav.program);
    var counter = document.getElementById("pocitadlo-blokov");
    counter.textContent = pocet + " / " + lvl.maxBloky + " " + T("blocksLabel");
    counter.classList.toggle("limit-prekroceny", pocet > lvl.maxBloky);
  }

  /* ================= UI, jazyk, úrovne a režim dieťaťa ================= */
  function vykresliUrovne() {
    var seg = document.getElementById("uroven-seg");
    var pasy = document.getElementById("level-pasy");
    seg.innerHTML = "";
    pasy.innerHTML = "";

    var tiers = TEXTY[stav.lang].tiers;
    tiers.forEach(function (pair, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = pair[0] + " " + pair[1];
      btn.setAttribute("aria-pressed", stav.uroven === idx ? "true" : "false");
      btn.addEventListener("click", function () {
        var prvy = LEVELY.find(function (l) { return l.uroven === idx; });
        if (prvy) vyberLevel(prvy.id);
      });
      seg.appendChild(btn);
    });

    LEVELY.filter(function (l) { return l.uroven === stav.uroven; }).forEach(function (lvl) {
      var btn = document.createElement("button");
      btn.type = "button";
      var spl = stav.splnene[lvl.id];
      btn.className = "lvl-btn" + (lvl.id === stav.levelId ? " aktivny" : "") + (spl ? " splneny" : "");
      var hv = document.createElement("span");
      hv.className = "lvl-hv";
      hv.textContent = spl ? "⭐" : "○";
      var txt = document.createElement("span");
      txt.textContent = L(lvl.nazov);
      btn.appendChild(hv);
      btn.appendChild(txt);
      btn.addEventListener("click", function () { vyberLevel(lvl.id); });
      pasy.appendChild(btn);
    });

    document.getElementById("nalepky-pocet").textContent = String(Object.keys(stav.splnene).length);
  }

  function vykresliPatu() {
    var lvl = getLevel();
    document.getElementById("pata-svp").textContent = lvl.kod + " · " + lvl.svp;
  }

  function aktualizujTextyJazyka() {
    document.documentElement.lang = stav.lang;
    document.title = T("title") + " – " + T("subject");
    document.getElementById("nadpis-hry").textContent = T("title");
    document.getElementById("detsky-nazov").textContent = T("title");
    document.getElementById("paleta-nadpis").textContent = T("toolboxTitle");
    document.getElementById("navod-nadpis").textContent = T("howTitle");
    document.getElementById("rychlost-text").textContent = stav.rychlo ? T("speedFast") : T("speedSlow");
    document.getElementById("btn-citaj").title = T("readAloud");
    document.getElementById("btn-zvuk").textContent = stav.zvuk ? "🔊" : "🔇";
    document.getElementById("btn-zvuk").setAttribute("aria-pressed", stav.zvuk ? "true" : "false");

    document.querySelectorAll("[data-t]").forEach(function (el) {
      el.textContent = T(el.getAttribute("data-t"));
    });
    aktualizujTlacidloVycistit();

    var navodBody = document.getElementById("navod-body");
    navodBody.innerHTML = "";
    TEXTY[stav.lang].howBody.forEach(function (p) {
      var pEl = document.createElement("p");
      pEl.textContent = p;
      navodBody.appendChild(pEl);
    });

    ["lang-sk", "lang-sk-d"].forEach(function (id) {
      document.getElementById(id).setAttribute("aria-pressed", stav.lang === "sk" ? "true" : "false");
    });
    ["lang-en", "lang-en-d"].forEach(function (id) {
      document.getElementById(id).setAttribute("aria-pressed", stav.lang === "en" ? "true" : "false");
    });

    document.getElementById("kos-text").textContent = T("dragHint");
  }

  function aktualizujTlacidla() {
    document.getElementById("btn-run").disabled = stav.bezi;
    document.getElementById("btn-step").disabled = stav.bezi;
  }

  function nastavJazyk(lang) {
    stav.lang = lang;
    ulozStav();
    aktualizujTextyJazyka();
    vykresliUrovne();
    vykresliProgram();
    nastavBublinu("neutral", L(getLevel().zadanie), "wave");
  }

  /* Podržanie tlačidla pre návrat z detského režimu (Pravidlo 15) */
  function pripojPodrzSpat() {
    var btn = document.getElementById("btn-podrz-spat");
    var bar = document.getElementById("podrz-plneni");
    var timer = null;
    var start = 0;
    var trvanie = 1100;

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      bar.style.width = "0%";
    }

    btn.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      start = Date.now();
      timer = setInterval(function () {
        var pct = Math.min(100, ((Date.now() - start) / trvanie) * 100);
        bar.style.width = pct + "%";
        if (pct >= 100) {
          stop();
          stav.detsky = false;
          document.body.classList.remove("detsky-rezim");
        }
      }, 30);
    });
    btn.addEventListener("pointerup", stop);
    btn.addEventListener("pointerleave", stop);
    btn.addEventListener("pointercancel", stop);
  }

  /* ================= Inicializácia ================= */
  function init() {
    nacitajUlozenie();
    pripojGlobalneTahanie();

    /* Bezpečný návrat pri samostatnom otvorení zo súboru */
    var btnSpat = document.getElementById("btn-spat");
    if (btnSpat) {
      btnSpat.addEventListener("click", function (e) {
        if (window.location.protocol === "file:") {
          e.preventDefault();
          if (window.history.length > 1) window.history.back();
        }
      });
    }

    var plocha = document.getElementById("pracovna-plocha");
    plocha.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest("select, button, .kod-hlava")) return;
      if (stav.targetRepeatId !== null) {
        stav.targetRepeatId = null;
        vykresliProgram();
      }
    });

    /* Tlačidlá */
    document.getElementById("btn-run").addEventListener("click", spustiRun);
    document.getElementById("btn-step").addEventListener("click", spustiStep);
    document.getElementById("btn-reset").addEventListener("click", function () { resetSvet(false); });
    document.getElementById("btn-vycistit").addEventListener("click", function (e) {
      e.stopPropagation();
      var lvl = getLevel();
      stav.program = lvl.predvyplnene ? klonujBloky(lvl.predvyplnene) : [];
      stav.targetRepeatId = null;
      poZmeneProgramu();
      resetSvet(false);
    });

    document.getElementById("btn-rychlost").addEventListener("click", function () {
      stav.rychlo = !stav.rychlo;
      document.getElementById("btn-rychlost").firstChild.textContent = stav.rychlo ? "🐇 " : "🐢 ";
      document.getElementById("rychlost-text").textContent = stav.rychlo ? T("speedFast") : T("speedSlow");
    });

    document.getElementById("btn-zvuk").addEventListener("click", function () {
      stav.zvuk = !stav.zvuk;
      if (!stav.zvuk) zastavHlas();
      ulozStav();
      aktualizujTextyJazyka();
    });

    document.getElementById("btn-citaj").addEventListener("click", function () {
      say(document.getElementById("level-zadanie").textContent);
    });

    document.getElementById("lang-sk").addEventListener("click", function () { nastavJazyk("sk"); });
    document.getElementById("lang-en").addEventListener("click", function () { nastavJazyk("en"); });
    document.getElementById("lang-sk-d").addEventListener("click", function () { nastavJazyk("sk"); });
    document.getElementById("lang-en-d").addEventListener("click", function () { nastavJazyk("en"); });

    document.getElementById("btn-dieta").addEventListener("click", function () {
      stav.detsky = true;
      document.body.classList.add("detsky-rezim");
    });
    pripojPodrzSpat();

    document.getElementById("btn-znova").addEventListener("click", function () {
      document.getElementById("vyhra-prekryv").classList.remove("otvorene");
      resetSvet(false);
    });
    document.getElementById("btn-dalsi").addEventListener("click", function () {
      var idx = LEVELY.findIndex(function (l) { return l.id === stav.levelId; });
      if (idx >= 0 && idx < LEVELY.length - 1) {
        vyberLevel(LEVELY[idx + 1].id);
      }
    });

    aktualizujTextyJazyka();
    vyberLevel(stav.levelId);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
