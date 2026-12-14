/* ==========================================================================
   Botov Kód — Levely, témy a texty (SK / EN)
   Pridanie nového levelu = pridať jeden objekt do poľa window.KODOVANIE_LEVELY.
   ========================================================================== */

(function () {
  "use strict";

  window.KODOVANIE_TEMY = {
    luka: {
      id: "luka",
      nazov: { sk: "Kocková lúka", en: "Blocky Meadow" },
      groundA: "#7BC950",
      groundB: "#6BB843",
      groundLip: "#4D8E2D",
      wallTop: "#8B95A1",
      wallFront: "#5E6873",
      treeTop: "#2E8B47",
      treeTrunk: "#7A4E2D",
      hazardName: { sk: "jazierko", en: "pond" },
      hazardType: "water",
      collectIcon: "diamond"
    },
    jaskyna: {
      id: "jaskyna",
      nazov: { sk: "Banícka jaskyňa", en: "Mine Cave" },
      groundA: "#6B7280",
      groundB: "#5E6573",
      groundLip: "#3D434E",
      wallTop: "#434957",
      wallFront: "#262B35",
      treeTop: "#9B6A41",
      treeTrunk: "#6D4627",
      hazardName: { sk: "láva", en: "lava" },
      hazardType: "lava",
      collectIcon: "diamond"
    },
    mlaky: {
      id: "mlaky",
      nazov: { sk: "Blatová záhrada", en: "Muddy Garden" },
      groundA: "#8FD158",
      groundB: "#7EC248",
      groundLip: "#5A9431",
      wallTop: "#D98A4E",
      wallFront: "#A8622E",
      treeTop: "#3BA158",
      treeTrunk: "#7A4E2D",
      hazardName: { sk: "blatová mláka", en: "muddy puddle" },
      hazardType: "mud",
      collectIcon: "gem"
    },
    dvor: {
      id: "dvor",
      nazov: { sk: "Kockový dvor", en: "Blocky Backyard" },
      groundA: "#A3DC66",
      groundB: "#93CE57",
      groundLip: "#689C34",
      wallTop: "#E8A85A",
      wallFront: "#B87C35",
      treeTop: "#E66C5A",
      treeTrunk: "#8E4B3A",
      hazardName: { sk: "bazénik", en: "pool" },
      hazardType: "water",
      collectIcon: "star"
    }
  };

  window.KODOVANIE_TEXTY = {
    sk: {
      back: "Späť",
      subject: "Informatika",
      title: "Botov Kód",
      howTitle: "Ako to funguje (pre rodiča a učiteľa)",
      howBody: [
        "Príkazy v blokoch sú vždy po anglicky (move forward/backward, turn left/right, collect, repeat), presne tak ako na krúžku v Code.org.",
        "Bloky môžeš ťahať myšou alebo prstom kamkoľvek medzi existujúce príkazy – bloky sa samy rozostúpia a ukážu miesto vloženia (pred blok, medzi bloky, dovnútra repeat slučky aj za ňu). Funguje aj rýchle pridávanie ťuknutím.",
        "Tlačidlo STEP vykoná vždy len jeden príkaz – skvelé na hľadanie chýb (debugovanie)."
      ],
      childBtn: "Podať dieťaťu",
      exitHold: "Podrž pre návrat",
      soundOn: "Zvuk zapnutý",
      soundOff: "Zvuk vypnutý",
      readAloud: "Prečítať",
      tiers: [
        ["●", "Ľahšie"],
        ["●●", "Bežné"],
        ["●●●", "Výzva"]
      ],
      toolboxTitle: "Príkazy (Blocks)",
      workspaceTitle: "Program",
      whenRun: "when run",
      blocksLabel: "blokov",
      clearBtn: "Vyčistiť",
      restoreBtn: "Obnoviť kód",
      dropDelete: "🗑️ Pusti sem pre zmazanie bloku",
      dragHint: "💡 Ťahaj bloky myšou kamkoľvek medzi príkazy, alebo na ne ťukni.",
      runBtn: "RUN",
      stepBtn: "STEP",
      resetBtn: "RESET",
      speedSlow: "Pomaly",
      speedFast: "Rýchlo",
      goalPrefix: "Cieľ",
      targetInsideHint: "Pridávam do slučky",
      targetRootHint: "Pridávam do hlavného programu",
      moveUp: "Posunúť hore",
      moveDown: "Posunúť dole",
      removeBlock: "Zmazať blok",
      winTitle: "Hotovo, výborne!",
      winHandBack: "Podaj tablet späť alebo skús ďalší level.",
      winPerfect: "Super úsporný kód!",
      winSolved: "Úloha splnená!",
      nextLevel: "Ďalší level",
      playAgain: "Skúsiť znova",
      emptyProgram: "Najprv poskladaj aspoň jeden blok do programu!",
      repeatMissingCount: "Vyber číslo v bloku repeat (namiesto ?), aby Bot vedel, koľkokrát to má zopakovať!",
      emptyRepeat: "Blok repeat je prázdny! Vlož do jeho vnútra príkazy, ktoré sa majú opakovať.",
      tooManySteps: "Jaj! Slučka bežala pridlho – skontroluj čísla v repeat.",
      bumpWall: "Au! Tento blok nepovolí. Skús inú cestu!",
      bumpTree: "Bum! Strom stojí v ceste. Otoč Bota inam!",
      splashWater: "Čľup! Bot nevie plávať, obíď vodu!",
      sizzleLava: "Syčí! Pozor na horúcu lávu!",
      mudSplash: "Čľup! Zablatil som si kolieska! Veverička sa smeje – obíď mláku!",
      collectEmpty: "Tu nič nie je! Bot krčí plecami.",
      wrongOrder: "Ups! Najprv potrebujeme písmeno „{need}“, nie „{got}“.",
      sumTooHigh: "Jaj! Súčet je už {sum}, potrebujeme presne {target}.",
      sumTooLow: "Máme {sum}, ale potrebujeme presne {target}!",
      notAllCollected: "Bot ešte nepozбираl všetko! Skús pridať alebo upraviť bloky.",
      readyPrompt: "Poskladaj bloky a stlač RUN alebo STEP!",
      stepReady: "Krok {n}: pripravený.",
      stepDone: "Krok {n}: {cmd}"
    },
    en: {
      back: "Back",
      subject: "Informatics",
      title: "Bot's Code",
      howTitle: "How it works (for parents & teachers)",
      howBody: [
        "Code blocks are always in English (move forward/backward, turn left/right, collect, repeat), just like in Code.org.",
        "Drag blocks with mouse or touch anywhere between existing commands — blocks part open to show the exact drop slot (before, between, inside a repeat loop, or after it). Quick tap-to-add also works.",
        "Use STEP to run one command at a time and debug mistakes."
      ],
      childBtn: "Child mode",
      exitHold: "Hold to exit",
      soundOn: "Sound on",
      soundOff: "Sound off",
      readAloud: "Read",
      tiers: [
        ["●", "Easy"],
        ["●●", "Normal"],
        ["●●●", "Challenge"]
      ],
      toolboxTitle: "Toolbox (Blocks)",
      workspaceTitle: "Workspace",
      whenRun: "when run",
      blocksLabel: "blocks",
      clearBtn: "Clear",
      restoreBtn: "Reset code",
      dropDelete: "🗑️ Release here to delete block",
      dragHint: "💡 Drag blocks anywhere between commands, or tap to add.",
      runBtn: "RUN",
      stepBtn: "STEP",
      resetBtn: "RESET",
      speedSlow: "Slow",
      speedFast: "Fast",
      goalPrefix: "Goal",
      targetInsideHint: "Adding inside loop",
      targetRootHint: "Adding to main program",
      moveUp: "Move up",
      moveDown: "Move down",
      removeBlock: "Delete block",
      winTitle: "Great job, well done!",
      winHandBack: "Hand the tablet back or try the next level.",
      winPerfect: "Super clean code!",
      winSolved: "Level complete!",
      nextLevel: "Next level",
      playAgain: "Play again",
      emptyProgram: "Place at least one block in the workspace first!",
      repeatMissingCount: "Pick a number in the repeat block (instead of ?) so Bot knows how many times to repeat!",
      emptyRepeat: "The repeat block is empty! Put commands inside it to repeat them.",
      tooManySteps: "Whoa! The loop ran too long — check your repeat numbers.",
      bumpWall: "Ouch! That block won't budge. Try another way!",
      bumpTree: "Bonk! There is an obstacle in the way. Turn Bot!",
      splashWater: "Splash! Bot cannot swim — go around the water!",
      sizzleLava: "Sizzle! Watch out for hot lava!",
      mudSplash: "Splat! Muddy wheels! Squirrel giggles — go around the puddle!",
      collectEmpty: "Nothing to collect here! Bot shrugs.",
      wrongOrder: "Oops! We need letter \"{need}\" next, not \"{got}\".",
      sumTooHigh: "Whoa! Total is {sum}, we need exactly {target}.",
      sumTooLow: "We have {sum}, but we need exactly {target}!",
      notAllCollected: "Bot hasn't collected everything yet! Add or fix blocks.",
      readyPrompt: "Snap blocks together and press RUN or STEP!",
      stepReady: "Step {n}: ready.",
      stepDone: "Step {n}: {cmd}"
    }
  };

  /* Fix minor typo in SK string above cleanly */
  window.KODOVANIE_TEXTY.sk.notAllCollected =
    "Bot ešte nepozberal všetko! Skús pridať alebo upraviť bloky.";

  window.KODOVANIE_LEVELY = [
    /* ================= ● Ľahšie (0) ================= */
    {
      id: "l1",
      uroven: 0,
      tema: "luka",
      predmet: "INF",
      kod: "INF-PG-2",
      svp: "Informatika, 1. cyklus – „ovládať vykonávateľa príkazmi choď, otoč sa, zastav“",
      nazov: { sk: "1. Prvý diamant", en: "1. First Diamond" },
      zadanie: {
        sk: "Prejdi tri políčka rovno a zober diamant!",
        en: "Move three steps forward and collect the diamond!"
      },
      rada: {
        sk: "Veverička radí: Poskladaj 3× move forward a na konci collect.",
        en: "Squirrel tip: Snap 3× move forward and finish with collect."
      },
      smer: "E",
      maxBloky: 4,
      povolene: ["move", "turn", "collect"],
      ciel: { typ: "vsetky" },
      mapa: [
        "######",
        "#....#",
        "#B..*#",
        "#TT..#",
        "######"
      ]
    },
    {
      id: "l2",
      uroven: 0,
      tema: "luka",
      predmet: "INF",
      kod: "INF-PG-2",
      svp: "Informatika, 1. cyklus – „navigovať postavičku v mriežke“",
      nazov: { sk: "2. Zákruta pri strome", en: "2. Tree Corner" },
      zadanie: {
        sk: "Obíď stromy a zober diamant v rohu!",
        en: "Go around the trees and collect the diamond!"
      },
      rada: {
        sk: "Choď 2× rovno, otoč sa doprava (turn right) a pokračuj.",
        en: "Go 2× forward, turn right, then go 2× forward and collect."
      },
      smer: "E",
      maxBloky: 6,
      povolene: ["move", "turn", "collect"],
      ciel: { typ: "vsetky" },
      mapa: [
        "######",
        "#B...#",
        "#TT..#",
        "#.T*.#",
        "#....#",
        "######"
      ]
    },
    {
      id: "l3",
      uroven: 0,
      tema: "mlaky",
      predmet: "INF",
      kod: "INF-PG-2",
      svp: "Informatika, 1. cyklus – „zostaviť postupnosť krokov s obchádzaním prekážky“",
      nazov: { sk: "3. Pozor na mláku!", en: "3. Watch the Puddle!" },
      zadanie: {
        sk: "Obíď blatové mláky a pozbieraj oba drahokamy!",
        en: "Avoid the muddy puddles and collect both gems!"
      },
      rada: {
        sk: "Ak Bot stúpi do mláky, zablatí sa! Odboč dolu po prvý drahokam.",
        en: "Stepping in a puddle makes Bot muddy! Turn down for the first gem."
      },
      smer: "E",
      maxBloky: 9,
      povolene: ["move", "turn", "collect"],
      ciel: { typ: "vsetky" },
      mapa: [
        "######",
        "#B.MM#",
        "#.*.*#",
        "#T..T#",
        "######"
      ]
    },
    {
      id: "l4",
      uroven: 0,
      tema: "dvor",
      predmet: "INF",
      kod: "INF-PG-2",
      svp: "Informatika, 1. cyklus – „použiť príkaz krok späť (move backward)“",
      nazov: { sk: "4. Cúvanie na dvore", en: "4. Backyard Reverse" },
      zadanie: {
        sk: "Vojdi do úzkeho kúta, zober hviezdu a vycúvaj pre druhú!",
        en: "Enter the tight nook, collect the star, then reverse for the second!"
      },
      rada: {
        sk: "V bloku move prepni forward na backward – Bot pôjde dozadu bez otočenia.",
        en: "Switch move forward to move backward — Bot reverses without turning."
      },
      smer: "E",
      maxBloky: 8,
      povolene: ["move", "turn", "collect"],
      ciel: { typ: "vsetky" },
      mapa: [
        "######",
        "#TT*T#",
        "#TB.*#",
        "#TTTT#",
        "######"
      ]
    },

    /* ================= ●● Bežné (1) ================= */
    {
      id: "l5",
      uroven: 1,
      tema: "jaskyna",
      predmet: "INF",
      kod: "INF-PG-2",
      svp: "Informatika, 1. cyklus – „zjednodušiť opakujúcu sa postupnosť cyklom repeat“",
      nazov: { sk: "5. Diamantová chodba", en: "5. Diamond Tunnel" },
      zadanie: {
        sk: "V tuneli je 5 diamantov! Použi blok repeat, nech máš najviac 3 bloky.",
        en: "There are 5 diamonds ahead! Use repeat to solve it in 3 blocks."
      },
      rada: {
        sk: "Vlož move forward a collect do repeat 5 times.",
        en: "Put move forward and collect inside repeat 5 times."
      },
      smer: "E",
      maxBloky: 3,
      povolene: ["move", "turn", "collect", "repeat"],
      ciel: { typ: "vsetky" },
      mapa: [
        "########",
        "#TTTTTT#",
        "#B*****#",
        "#TTTTTT#",
        "########"
      ]
    },
    {
      id: "l6",
      uroven: 1,
      tema: "jaskyna",
      predmet: "INF",
      kod: "INF-PG-2",
      svp: "Informatika, 1. cyklus – „rozpoznať opakujúci sa vzor v bludisku“",
      nazov: { sk: "6. Schody do jaskyne", en: "6. Cave Stairs" },
      zadanie: {
        sk: "Zostúp po 4 schodoch a na každom schode vezmi diamant.",
        en: "Go down 4 steps and collect a diamond on every step."
      },
      rada: {
        sk: "Jeden schod = rovno, doprava, rovno, doľava, zober. Zopakuj to 4×!",
        en: "One step = forward, turn right, forward, turn left, collect. Repeat 4×!"
      },
      smer: "E",
      maxBloky: 6,
      povolene: ["move", "turn", "collect", "repeat"],
      ciel: { typ: "vsetky" },
      mapa: [
        "#######",
        "#B.####",
        "##*.###",
        "###*.##",
        "####*.#",
        "#####*#",
        "#######"
      ]
    },
    {
      id: "l7",
      uroven: 1,
      tema: "luka",
      predmet: "INF",
      kod: "INF-PG-2",
      svp: "Informatika, 1. cyklus – „navigovať po štvorcovej dráhe pomocou slučky“",
      nazov: { sk: "7. Okolo jazierka", en: "7. Around the Pond" },
      zadanie: {
        sk: "Obíď jazierko dookola a pozbieraj všetky 4 diamanty!",
        en: "Walk around the pond and collect all 4 diamonds!"
      },
      rada: {
        sk: "Jedna strana je vždy: rovno, zober, rovno, otoč sa doprava.",
        en: "Each side is: forward, collect, forward, turn right. Repeat 4 times!"
      },
      smer: "E",
      maxBloky: 5,
      povolene: ["move", "turn", "collect", "repeat"],
      ciel: { typ: "vsetky" },
      mapa: [
        "#####",
        "#B*.#",
        "#*W*#",
        "#.*.#",
        "#####"
      ]
    },
    {
      id: "l8",
      uroven: 1,
      tema: "mlaky",
      predmet: "INF",
      kod: "INF-PG-3",
      svp: "Informatika, 1. cyklus – „nájsť chybu v postupe a opraviť ju“",
      nazov: { sk: "8. Veveričkin chaos (Debug)", en: "8. Squirrel's Mix-up (Debug)" },
      zadanie: {
        sk: "Veverička pomiešala hotový kód! Stlač STEP, nájdi 2 chyby a oprav ich.",
        en: "Squirrel messed up the code! Press STEP, find 2 bugs, and fix them."
      },
      rada: {
        sk: "Skontroluj smer otočenia a číslo v bloku repeat!",
        en: "Check the turn direction and the number inside repeat!"
      },
      smer: "E",
      maxBloky: 6,
      povolene: ["move", "turn", "collect", "repeat"],
      ciel: { typ: "vsetky" },
      predvyplnene: [
        { type: "move", param: "forward" },
        { type: "move", param: "forward" },
        { type: "turn", param: "left" },
        {
          type: "repeat",
          param: 2,
          body: [
            { type: "move", param: "forward" },
            { type: "collect" }
          ]
        }
      ],
      mapa: [
        "######",
        "#B..M#",
        "#MM*M#",
        "#T.*T#",
        "#TT*T#",
        "######"
      ]
    },

    /* ================= ●●● Výzva (2) ================= */
    {
      id: "l9",
      uroven: 2,
      tema: "jaskyna",
      predmet: "INF",
      kod: "INF-PG-2",
      svp: "Informatika, 1. cyklus – „použiť vnorenú slučku (repeat v repeat)“",
      nazov: { sk: "9. Dvojitá slučka", en: "9. Nested Loop Vault" },
      zadanie: {
        sk: "Pozbieraj 9 diamantov okolo lávy! Zmestíš sa do 5 blokov vďaka repeat v repeat.",
        en: "Collect all 9 diamonds around the lava in 5 blocks using a nested repeat!"
      },
      rada: {
        sk: "Vnútorný repeat 3× zoberie jednu stranu, vonkajší repeat 3× prejde všetky tri strany.",
        en: "Inner repeat 3× collects one side; outer repeat 3× turns and repeats 3 sides."
      },
      smer: "E",
      maxBloky: 5,
      povolene: ["move", "turn", "collect", "repeat"],
      ciel: { typ: "vsetky" },
      mapa: [
        "######",
        "#B***#",
        "#TWW*#",
        "#TWW*#",
        "#****#",
        "######"
      ]
    },
    {
      id: "l10",
      uroven: 2,
      tema: "jaskyna",
      predmet: "INF",
      kod: "INF-PG-2",
      svp: "Informatika, 1. cyklus – „kombinovať cykly a spätný pohyb v úzkom priestore“",
      nazov: { sk: "10. Úzka lávová ulička", en: "10. Lava Alley" },
      zadanie: {
        sk: "Zájdi do uličky medzi lávou, zober diamant, vycúvaj a vezmi druhý!",
        en: "Go down the lava alley, grab the diamond, reverse out, and get the second!"
      },
      rada: {
        sk: "Použi repeat 3 pre move forward do uličky a repeat 3 pre move backward von.",
        en: "Use repeat 3 with move forward to enter, and repeat 3 with move backward to back out."
      },
      smer: "E",
      maxBloky: 10,
      povolene: ["move", "turn", "collect", "repeat"],
      ciel: { typ: "vsetky" },
      mapa: [
        "#######",
        "#WW*WW#",
        "#WW.WW#",
        "#WW.WW#",
        "#TB.*.#",
        "#######"
      ]
    },
    {
      id: "l11",
      uroven: 2,
      tema: "luka",
      predmet: "SJL",
      kod: "SJL-PP-2",
      svp: "SJL + INF – „spájať hlásky do slova a dodržať presné poradie krokov“",
      nazov: { sk: "11. SJL: Poskladaj MAMA", en: "11. SJL: Spell MAMA" },
      zadanie: {
        sk: "Pozbieraj písmenká v presnom poradí M – A – M – A (pozor na O!).",
        en: "Collect the letters in exact order M – A – M – A (skip the O!)."
      },
      rada: {
        sk: "Vzor M, A sa opakuje dvakrát! Skús repeat 2 po schodíku.",
        en: "The M, A pattern repeats twice along the staircase!"
      },
      smer: "E",
      maxBloky: 8,
      povolene: ["move", "turn", "collect", "repeat"],
      polozky: {
        "1": { label: "M", typ: "pismeno" },
        "2": { label: "A", typ: "pismeno" },
        "3": { label: "M", typ: "pismeno" },
        "4": { label: "A", typ: "pismeno" },
        "5": { label: "O", typ: "pismeno" }
      },
      ciel: { typ: "poradie", poradie: ["M", "A", "M", "A"] },
      mapa: [
        "######",
        "#B15.#",
        "#T23.#",
        "#TT4.#",
        "######"
      ]
    },
    {
      id: "l12",
      uroven: 2,
      tema: "dvor",
      predmet: "MAT",
      kod: "MAT-CO-4",
      svp: "MAT + INF – „rozklad čísla 7: vybrať čísla s daným súčtom“",
      nazov: { sk: "12. MAT: Nazbieraj presne 7", en: "12. MAT: Make Exactly 7" },
      zadanie: {
        sk: "Pozbieraj také dve čísla, aby ich súčet bol presne 7!",
        en: "Collect number blocks whose sum is exactly 7!"
      },
      rada: {
        sk: "Na dvore sú čísla 2, 5, 3 a 4. Ktoré dve dajú spolu 7?",
        en: "You see 2, 5, 3 and 4 in the yard. Which two add up to 7?"
      },
      smer: "E",
      maxBloky: 9,
      povolene: ["move", "turn", "collect", "repeat"],
      polozky: {
        "1": { label: "2", value: 2, typ: "cislo" },
        "2": { label: "5", value: 5, typ: "cislo" },
        "3": { label: "3", value: 3, typ: "cislo" },
        "4": { label: "4", value: 4, typ: "cislo" }
      },
      ciel: { typ: "sucet", hodnota: 7 },
      mapa: [
        "#######",
        "#B1..2#",
        "#T...T#",
        "#.3.4.#",
        "#######"
      ]
    }
  ];
})();
