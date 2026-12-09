/* =====================================================================
   OBSAH KARIET – Prváčik doma
   Tu sa píše len obsah. Vzhľad a správanie sú v index.html.

   Nová karta = skopíruj jeden blok { ... }, zmeň texty a dátum.
   Poradie v súbore nie je dôležité, web zoradí karty podľa dátumu.
   Týždne („Tento týždeň“, „Minulý týždeň“) a štítok DNES sa počítajú samy.
   Karty na celý týždeň (po – ne) sa ukážu naraz, už v nedeľu o 18:00 pred ním. Neskoršie sú zásoba,
   náhľad: adresa s ?nahlad. Staršie týždne sú na webe zbalené do jedného riadku.
   Po úprave spusti kontrolu: node kontrola-kariet.js
   Každá sada má vždy kartu pre Slovenčinu, Matematiku aj Angličtinu.
   Angličtina zatiaľ bez pracovných listov na tlač, len aktivity so zvukom.
   Na tlač: {typ:"tlac", urovne:3, text:"…", subor:"id-karty.pdf"} = list v 3 úrovniach
   (●○○ Ľahšie, ●●○ Bežné, ●●● Výzva). Súbory tlac/pdf/id-karty-1.pdf … -3.pdf a .png vyrobí tlac/vyrob-pdf.js.
   Píšeme (list na písané písmo, 1 strana): {typ:"tlac", nadpis:"Píšeme", text:"…", poznamka:"…", subor:"sjl-pisanie-o.pdf"}

   predmet: SJL, MAT, ANJ, CAP
   obr:     obrázok karty, jeden znak (emoji), ktorý vystihuje tému. Ak chýba, web si vezme prvý z obsahu karty.
   kod:     značka témy (predmet-komponent-číslo)
   stdn:    štandard ŠVP (citát)
   bloky:   rozhovor, aktivita, pocuvanie, hadanka, spolu, tlac
   hry (aktivita): vyber, rozklad, slabiky, poradie, sucet, porovnaj, kocky
   kocky:   rezim "kolko" (Koľko je?, Výzva = postav číslo), "spoj" (+, Výzva = najprv odhad)
            alebo "uber" (−, kocky odskočia nabok, Výzva = najprv odhad);
            pri úrovni {max:6} = čísla najviac do 6 (podľa témy), {max:20} alebo {max:100} = väčšie čísla
   pocuvanie: jazyk:"sk-SK" pre slovenčinu (inak angličtina), citanie:true = veľké slová bez obrázkov;
              anglický podpis pod obrázkom sa ukáže až po vypočutí
   slovnik:  (ANJ, pri karte) lekcia obrázkového slovníka, napr. slovnik:"u1" = Lekcia 1 Beehive,
             "start" = Úvod, "u2+" = od začiatku po lekciu 2; karta dostane tlačidlo do slovníka
   pismenka: (SJL, pri karte) písmená, ktoré trieda už pozná, napr. pismenka:"AMELIJ" alebo "AMELIJ:obrazok"
             (režim spoj | postav | obrazok); karta dostane tlačidlo do hry Písmenkové kocky už nastavenej

   Pravidlo pre text čítaný nahlas: veta, ktorá končí číslom, nemá bodku.
   ===================================================================== */
window.KARTY = [

/* =========================================================
   ZÁSOBA – karty s budúcim dátumom sa zobrazia až v ten deň.
   Vopred ich uvidíš na adrese s ?nahlad na konci.
   ========================================================= */

/* =========================================================
   TÝŽDEŇ 14. – 20. 12. 2026
   Jan 9. 12.: SJL nové písmeno V, v; MAT upevňujeme 8 a 9 (10 ešte nezačali);
   ANJ dokončujeme lekciu 3 (čísla 7 – 9 a zvieratá dog, cat, rabbit, bird, goat).
   V piatok opakovanie ANJ (u3+), v sobotu zimná príroda (ihličnany a krátky deň).
   ========================================================= */

/* ---------- 19. 12. 2026 (sobota, víkendová rodinná karta) ---------- */
{ id:"cap-ihlicnany-a-kratky-den", datum:"2026-12-19", predmet:"CAP", obr:"🌲", kod:"CAP-OR-1",
  nazov:"Víkendová vychádzka: ktoré stromy v zime nespia a prečo je skoro tma?",
  uvod:"Posledný víkend pred Vianocami prináša najkratšie dni v roku. Na prechádzke spolu preskúmate, prečo sú jedličky a borovice stále zelené, kým iné stromy sú holé, a kedy sa dnes rozsvietia prvé lampy.",
  meta:["celá rodina","prechádzka","teplé oblečenie, lupa ak máte"],
  stdn:"ŠVP Človek a príroda, cieľ 1: „Pozorovať prírodniny a javy vo svojom okolí a opísať ich vlastnými slovami.“",
  bloky:[
    {typ:"rozhovor", zacni:"„Všimol si si, že keď ideme poobede domov, je už skoro tma? A pozri na stromy — niektoré sú holé, ale iné stále zelené.“",
     otazky:["Čo má na konárikoch smrek alebo borovica namiesto širokých listov? Aké je ihličie na dotyk a ako vonia?","Porovnaj holý listnatý strom a zelený ihličnatý strom: v čom sú rovnaké a v čom iné?","Prečo sa vianočný stromček zdobí práve z ihličnatého stromu, a nie napríklad z jablone?"],
     preteba:"Okolo 21. decembra máme najkratší deň a najdlhšiu noc v roku — od Vianoc sa dni začnú pomaličky predlžovať. Ihličie sú vlastne úzke pevné listy s voskovým povrchom, ktorým neprekáža mráz, preto ich strom na zimu nezhodí (okrem smrekovca opadavého)."},
    {typ:"spolu", text:"Zimní detektívi vonku: nájdite na prechádzke jeden listnatý strom a jeden ihličnatý strom. Opatrne sa dotknite kôry aj ihličia (netrhajte konáriky, pozrite aj šišky pod stromom — sú otvorené, alebo zatvorené?). Pozrite sa na hodinky, o koľkej sa rozsvietili pouličné lampy alebo svetielka v oknách. Ak nájdete spadnutú šišku, vezmite ju domov do tepla a pozorujte, čo urobia jej šupiny, keď vyschne."},
    {typ:"hadanka", text:"V lete aj v zime nosím zelený kabát z malých ihličiek a rastú na mne šišky. Čo som?", odpoved:"Ihličnatý strom (smrek, jedľa alebo borovica) 🌲"}
  ]},

/* ---------- 18. 12. 2026 (piatok, opakovanie) ---------- */
{ id:"anj-co-uz-viem-u3", datum:"2026-12-18", predmet:"ANJ", obr:"🌟", kod:"ANJ-RE-2", slovnik:"u3+",
  nazov:"Čo už viem z angličtiny: škola, farby a farma",
  uvod:"Piatkové opakovanie všetkého, čo už z angličtiny vieme: školská taška a farby spred mesiaca aj zvieratká a čísla do 9 z posledných týždňov. Krátke počúvanie, dve hádanky a spoločný rozhovor.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"pocuvanie", text:"Rozumieš všetkým vetám? Vypočuj si, zopakuj a povedz po slovensky, čo znamenajú.",
     slova:[["🎒","A green bag."],["✏️","Three red pencils."],["📕","Open your book."],["🐄","Seven cows."],["🐑","Eight white sheep."],["🐶","Nine brown dogs."]]},
    {typ:"hadanka", text:"It is in your school bag. You write and draw with it. What is it?", napoveda:"Je v tvojej školskej taške. Píšeš a kreslíš ňou. Čo je to?", odpoved:"A pencil (or a crayon) – ceruzka ✏️"},
    {typ:"hadanka", text:"Five red books and four blue books. How many books?", napoveda:"Päť červených kníh a štyri modré knihy. Koľko je spolu kníh?", odpoved:"Nine books – deväť kníh 📚"},
    {typ:"rozhovor", zacni:"„Pozri, koľko anglických slovíčok už poznáš: pozdravy, školské veci, farby, čísla do 9 aj celú farmu!“",
     otazky:["Ktoré anglické zvieratko alebo farbu máš najradšej? Povedz ho po anglicky.","Vieš napočítať po anglicky od one až po nine?","Otvor Obrázkový slovník od začiatku (tlačidlo nižšie) a vyber tri slovíčka, na ktorých vyskúšaš mňa."],
     preteba:"Tlačidlo nižšie otvorí Obrázkový slovník pre lekcie Úvod až 3 naraz. Nechajte dieťa byť učiteľom — deti milujú, keď môžu z angličtiny vyskúšať rodiča."}
  ]},

/* ---------- 17. 12. 2026 (štvrtok) ---------- */
{ id:"anj-animal-sounds-u3", datum:"2026-12-17", predmet:"ANJ", obr:"🐐", kod:"ANJ-IN-1", slovnik:"u3",
  nazov:"What is it? It's a brown dog!",
  uvod:"Krátky anglický rozhovor zo sveta zvieratiek: „What is it? It's a goat!“ Dieťa najprv počúva otázky a odpovede na tablete a potom háda zvieratká podľa pohybu alebo zvuku.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP ANJ, Ústny prejav: „Zrozumiteľne vysloviť jednotlivé hlásky a obmedzený počet naučených slov a slovných spojení.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si otázku a odpoveď, potom odpoveď zopakuj nahlas.",
     slova:[["🐐","What is it? It's a goat."],["🐶","What is it? It's a brown dog."],["🐱","What is it? It's a black cat."],["🐰","What is it? It's a white rabbit."],["🐦","What is it? It's a small bird."],["🐴","What is it? It's a big horse."]]},
    {typ:"spolu", text:"Hádaj, kým som: jeden z vás predvedie zvieratko z tretej lekcie pohybom alebo zvukom (psík, mačka, koza, zajko, vtáčik, kôň, kačka) a opýta sa: „What is it?“ Druhý odpovie celou krátkou vetou: „It's a dog!“ alebo aj s farbou: „It's a white rabbit!“ Striedajte sa."},
    {typ:"hadanka", text:"I am black. I like milk and I catch mice. What is it?", napoveda:"Som čierna. Mám rada mlieko a chytám myši. Čo je to?", odpoved:"It's a cat – mačka 🐱"}
  ]},

{ id:"mat-susedia-8-9", datum:"2026-12-17", predmet:"MAT", obr:"👣", kod:"MAT-CO-2",
  nazov:"Do vrecka: susedia čísel a rýchly vláčik do 9",
  uvod:"Dvojminútová hra bez pomôcok do auta alebo do čakárne. Kto býva hneď pred deviatkou? Ktoré číslo je medzi 6 a 8? A pre zvedavých krátky ústny vláčik počítania s tromi zastávkami.",
  meta:["spolu s rodičom","2 minúty","nič"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „aplikovanie metód porovnávania – väčší, menší, rovný, najväčší, najmenší“",
  bloky:[
    {typ:"rozhovor", zacni:"„Každé číslo má dvoch susedov — jedného menšieho a jedného väčšieho. Kto sú susedia čísla 7?“",
     otazky:["Ktoré číslo stojí hneď pred 9? A ktoré je medzi 7 a 9?","Povedz čísla od 9 po 0 pospiatky ako odpočítavanie rakety.","Sleduj vláčik v hlave: nastúpilo 5 detí, potom ešte 4, a 3 vystúpili. Koľko detí sa vezie?"],
     preteba:"Počítanie pospiatky (9, 8, 7…) veľmi pomáha pri odčítaní. Pri ústnom vláčiku hovorte pomaly, nech si dieťa stihne priebežný výsledok (9) podržať v hlave. Riešenie: susedia 7 sú 6 a 8 · pred 9 je 8, medzi 7 a 9 je 8 · vo vláčiku ostalo 6 detí."},
    {typ:"spolu", text:"Hra na výťah: predstavte si dom s poschodiami od 0 (prízemie) po 9. Rodič je výťahár: „Sme na 4. poschodí a ideme o 5 poschodí hore — kde vystúpime? (Na 9.) Teraz ideme o 2 poschodia dole — kde sme? (Na 7.)“ Potom hlási poschodia dieťa."},
    {typ:"hadanka", text:"Som číslo väčšie ako 7 a menšie ako deväť. Ktoré číslo som?", odpoved:"8"}
  ]},

/* ---------- 16. 12. 2026 (streda) ---------- */
{ id:"mat-rozklad-9", datum:"2026-12-16", predmet:"MAT", obr:"🧮", kod:"MAT-CO-4",
  nazov:"Deviatka na dva taniere: rozklad a trojičky do 9",
  uvod:"Ako sa dá rozdeliť 9 orieškov na dva taniere? Dieťa trénuje rozklad deviatky na tablete, doma skladá zo štyroch príkladov celú rodinku (3 + 6, 6 + 3, 9 − 3, 9 − 6) a porovnáva, kde je viac.",
  meta:["dieťa samo aj s rodičom","8 minút","tablet, 9 orieškov alebo gombíkov, 2 tanieriky"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „modelovanie a využívanie rôznych rozkladov čísel“",
  bloky:[
    {typ:"aktivita", text:"Rozlož číslo na dve časti. Koľko kociek chýba?",
     hra:{druh:"rozklad", urovne:[["●","Ľahšie",7],["●●","Bežné",9],["●●●","Výzva",10]], predvolena:1, kol:4}},
    {typ:"spolu", text:"Štyri príklady z jednej trojičky: rozdeľte 9 orieškov na dva tanieriky, napríklad 6 a 3. Dieťa z tých istých tanierikov povie dva príklady na plus (6 + 3 = 9, 3 + 6 = 9) a potom zakryje raz jeden, raz druhý tanierik a povie dva príklady na mínus (9 − 3 = 6, 9 − 6 = 3). Skúste to aj s rozdelením 7 a 2 alebo 5 a 4."},
    {typ:"rozhovor", zacni:"„Na jednom tanieri je 7 jahôd a spolu na oboch je 9. Koľko je na druhom tanieri?“",
     otazky:["Povedz tri rôzne spôsoby, ako rozdeliť 9 na dve kôpky.","Čo je viac: 5 + 3, alebo 9 − 2? Povedz, ako si na to prišiel.","Dá sa 9 rozdeliť na dve úplne rovnaké kôpky bez zvyšku? A číslo 8?"],
     preteba:"Dieťa si pri porovnávaní 8 a 9 prakticky všimne, že 8 ide rozdeliť napoly (4 a 4), kým pri 9 vždy 1 kúsok zvýši (4 a 5). Pojmy párne a nepárne ešte učiť netreba, stačí skúsenosť. Riešenie: napr. 1 a 8, 2 a 7, 3 a 6, 4 a 5 · viac je 5 + 3 (8 > 7) · 9 nie, 8 áno."},
    {typ:"hadanka", text:"Mám dve kôpky gombíkov, spolu ich je deväť. Na jednej kôpke je o 1 gombík viac ako na druhej. Koľko gombíkov je na každej kôpke?", odpoved:"5 a 4 (5 + 4 = 9)"}
  ]},

{ id:"sjl-citame-v", datum:"2026-12-16", predmet:"SJL", obr:"🦉", pismenka:"AMELIJOSUV:postav", kod:"SJL-RV-1",
  nazov:"Čítame slová a vety s V: V lese je sivá sova",
  uvod:"S písmenom V pribudli krásne nové slová: sova, lev, slovo, volá aj trojslabičné veselá. Dieťa samo číta slová a vety, kontroluje sa hlasom a zahrá si živé čítanie s pohybom. K tomu týždenný list.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom, papieriky a ceruzka"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Najprv prečítaj nahlas. Potom ťukni na kartičku a skontroluj sa.",
     slova:[["","lev"],["","slovo"],["","sivá"],["","veselá"],["","Lev má silu."],["","Eva volá mamu."],["","Mama je veselá."],["","V lese je sivá sova."]]},
    {typ:"hadanka", text:"Kde je sivá sova z dnešného čítania?", odpoved:"V lese 🌲🦉"},
    {typ:"spolu", text:"Prečítaj a predveď: napíšte na štyri papieriky veľkými tlačenými písmenami krátke vety: EVA MÁVA, SOVA LOVÍ, LEV MÁ SILU, MAMA VOLÁ EMU. Dieťa si vytiahne papierik, potichu si vetu prečíta a bez slov ju predvedie ako pantomímu. Rodič háda, čo bolo na papieriku. Potom môžete skladať slová v Písmenkových kockách (tlačidlo nižšie)."},
    {typ:"rozhovor", zacni:"„Všimol si si malé slovíčko V na začiatku vety V lese je sivá sova? Píšeme ho samo, ale čítame ho spolu s ďalším slovom.“",
     otazky:["Kto volal mamu v našom čítaní? A aká bola mama?","Koľko slabík má slovo veselá? Ktorá slabika je dlhá?","Vymysli vetu, v ktorej bude sova aj lev."],
     preteba:"Predložku v čítame plynulo so slovom za ňou, akoby tvorili jeden celok: [vlese], nie „vé… lese“. Slovo ve-se-lá má 3 slabiky a dlhá je posledná (lá)."},
    {typ:"tlac", urovne:3, text:"List na celý týždeň: kde počuješ V, rovnaké slabiky, slová k obrázkom a vety s V. Výzva: prehádzané písmená a vety, skladanie slov a chyták s hlúpou vetou.", subor:"sjl-citame-v.pdf"},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané e a E na opakovanie: obťahovanie podľa šípky, bodky, potom samo, na konci slabiky a slová. Hodí sa k slovám lev, lese a veselá z dnešného čítania.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-e.pdf"}
  ]},

/* ---------- 15. 12. 2026 (utorok) ---------- */
{ id:"anj-farm-7-8-9", datum:"2026-12-15", predmet:"ANJ", obr:"🐰", kod:"ANJ-RE-2", slovnik:"u3",
  nazov:"Seven, eight, nine: zajko, koza a psík",
  uvod:"Dokončujeme tretiu lekciu: k zvieratkám z farmy pribúdajú dog, cat, rabbit, bird, goat a čísla seven, eight, nine. Dieťa počúva, ukazuje na prstoch a ráta zvieratká po anglicky.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom, 9 drobných hračiek alebo gombíkov"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni, vypočuj si a zopakuj nahlas. Pri číslach ukáž počet na prstoch.",
     slova:[["🐶","a dog"],["🐱","a cat"],["🐰","a rabbit"],["🐦","a bird"],["🐐","a goat"],["7️⃣","seven birds"],["8️⃣","eight rabbits"],["9️⃣","nine dogs"]]},
    {typ:"hadanka", text:"I have long ears. I can jump. I like carrots. What am I?", napoveda:"Mám dlhé uši. Viem skákať. Mám rád mrkvu. Kto som?", odpoved:"A rabbit – zajac 🐰"},
    {typ:"spolu", text:"Rátanie do nine: položte na stôl kôpku 7, 8 alebo 9 gombíkov a povedzte, aké sú to zvieratká (napríklad rabbits). Dieťa ich po jednom presúva a ráta nahlas po anglicky: „one, two, three, four, five, six, seven, eight — eight rabbits!“ Potom chystá kôpku dieťa pre rodiča. Slovíčka si môžete precvičiť aj v Obrázkovom slovníku (tlačidlo nižšie)."}
  ]},

{ id:"sjl-v-tlieskame-hlasky", datum:"2026-12-15", predmet:"SJL", obr:"🌬️", kod:"SJL-PP-2",
  nazov:"Slabiky a hlásky s V: so-va, ve-ve-rič-ka",
  uvod:"Koľko slabík má sova a koľko veverička? Dnes trénujeme uši bez obrazovky: dieťa skladá slová zo slabík, počíta tlesknutia a hľadá malé v aj veľké V. K tomu list na písanie j, J.",
  meta:["spolu s rodičom","5 minút","nič, k listu ceruzka"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"hadanka", text:"Poviem ti slovo po slabikách: vá – za. Dávame do nej kvety s vodou. Čo je to?", odpoved:"Váza 🏺"},
    {typ:"hadanka", text:"Poviem ti dlhé slovo po slabikách: ve – ve – rič – ka. Koľko má slabík a kto to je?", odpoved:"Veverička – 4 slabiky 🐿️"},
    {typ:"rozhovor", zacni:"„Vytlieskajme spolu: so-va (dva tlesky), ve-ve-rič-ka (štyri tlesky). Ktoré slovo je dlhšie?“",
     otazky:["Koľko slabík má slovo vlak? A slovo vajce?","Zlož slovo z hlások, ktoré poviem pomaly: v – l – k. A teraz: l – e – v.","Vymeň prvú hlásku v slove sila za v. Aké slovo vznikne? A keď v slove káva vymeníš k za l?"],
     preteba:"Vlak aj vlk majú len jednu slabiku (v slove vlk tvorí slabiku hláska l). Skladanie po hláskach (v – l – k) robte len ústne, tablet jednotlivé spoluhlásky nevie čisto vysloviť. Riešenie: 1, 2 · vlk, lev · vila, láva."},
    {typ:"spolu", text:"Krokovanie slov po izbe: postavte sa na jeden koniec izby. Rodič povie slovo s V a dieťa urobí toľko krokov dopredu, koľko má slovo slabík: vlak (1), so-va (2), va-gón (2), ve-se-lá (3), ko-ryt-nač-ka (4), ve-ve-rič-ka (4). Kto príde k stene, vyberá ďalšie slová pre rodiča."},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané j a J na opakovanie: obťahovanie podľa šípky, bodky, potom samo, na konci slabiky a slová. Pripomenie dolnú slučku a bodku až po dopísaní slova.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-j.pdf"}
  ]},

/* ---------- 14. 12. 2026 (pondelok) ---------- */
{ id:"mat-pribehy-9", datum:"2026-12-14", predmet:"MAT", obr:"🎄", kod:"MAT-CO-5",
  nazov:"Vianočné ozdoby: príbehy na plus a mínus do 9",
  uvod:"Pred Vianocami upevňujeme čísla 8 a 9. Koľko gúľ visí na vetvičke a koľko medovníkov ostalo na tanieri? Na tablete spájame kocky do 9, doma hráme obchod s ozdobami a list zhrnie celý týždeň.",
  meta:["dieťa samo aj s rodičom","8 minút","tablet, 9 gombíkov alebo medovníkov"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „analyzovanie a navrhovanie metód riešenia jednoduchých slovných úloh na sčítanie a odčítanie – zväčšenie/zmenšenie čísla o niekoľko jednotiek“",
  bloky:[
    {typ:"hadanka", text:"Na jednej vetvičke visia 4 červené gule a na druhej 5 zlatých gúľ. Koľko gúľ visí na oboch vetvičkách spolu?", odpoved:"9 gúľ (4 + 5 = 9)"},
    {typ:"hadanka", text:"Na tanieri bolo 8 medovníkov. Ježko Bodliak zjedol 3 medovníky. Koľko medovníkov ostalo na tanieri?", odpoved:"5 medovníkov (8 − 3 = 5)"},
    {typ:"aktivita", text:"Koľko kociek je spolu? Dve kôpky kociek sa spoja do jednej. Pri Výzve dieťa najprv odhadne.",
     hra:{druh:"kocky", rezim:"spoj", urovne:[["●","Ľahšie",{max:7}],["●●","Bežné",{max:9}],["●●●","Výzva",{max:10}]], predvolena:1, kol:4}},
    {typ:"spolu", text:"Tanier s medovníkmi: dajte na tanier najviac 9 gombíkov, orieškov alebo naozajstných medovníkov. Raz vymýšľa príbeh rodič („Na tanieri bolo 6 medovníkov, upiekli sme ešte 3, koľko je spolu?“), druhýkrát dieťa. Rodič sa občas schválne pomýli o 1, aby ho dieťa opravilo a ukázalo na kúskoch, prečo."},
    {typ:"rozhovor", zacni:"„Keď mám 6 ozdôb a chcem ich mať 9, musím pridávať, alebo uberať?“",
     otazky:["Koľko je 5 a 4 spolu? A koľko je 9 bez 4?","Na stromčeku je 8 hviezdičiek: 5 je hore, zvyšok dole. Koľko je dole?","Vymysli vianočnú úlohu, ktorej výsledok bude presne 8."],
     preteba:"Keď dieťa vidí naraz 5 + 4 = 9 aj 9 − 4 = 5, začína chápať, že odčítanie je opačný krok k sčítaniu. Riešenie: 9, 5 · dole sú 3 hviezdičky."},
    {typ:"tlac", urovne:3, text:"List na celý týždeň: počítanie s 8 a 9 na vežiach, vrecúškach a v číselnom rade, rozklad deviatky, porovnávanie a slovná úloha. Výzva: pyramídy, trojičky čísel a vláčik počítania.", subor:"mat-pribehy-9.pdf"}
  ]},

{ id:"sjl-v-vlak-vevericka", datum:"2026-12-14", predmet:"SJL", obr:"🐿️", pismenka:"AMELIJOSUV:obrazok", kod:"SJL-PP-2",
  nazov:"Písmeno V: vlak, vlk, veverička",
  uvod:"Nové písmeno týždňa: malé v aj veľké V. Znie ako fúkanie vetra za oknom: vvv. Dieťa vyberá obrázky na V, prečíta prvé jednoduché slabiky a slová (sova, volá, vila), vyrieši hádanku a zahrá sa na vietor. K tomu nový list na písanie v, V.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom, k listu ceruzka"],
  stdn:"ŠVP SJL, Elementárne čítanie: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"aktivita", text:"Ťukni na obrázky, ktoré sa začínajú na V. Keď ťukneš, obrázok sa ozve.",
     hra:{druh:"vyber", spravne:"V", polozky:[["🚆","vlak"],["🐺","vlk"],["🦉","sova"],["🐿️","veverička"],["🦊","líška"],["🥚","vajce"],["👂","ucho"],["📷","fotoaparát"]]}},
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Prečítaj nahlas prvé slabiky a slová s písmenom V. Potom ťukni na kartičku a skontroluj sa.",
     slova:[["","va"],["","ve"],["","vi"],["","vo"],["","vu"],["","sova"],["","vila"],["","volá"]]},
    {typ:"hadanka", text:"Skáče po stromoch, má huňatý chvost a zbiera oriešky. Začína sa na V. Kto je to?", odpoved:"Veverička 🐿️"},
    {typ:"spolu", text:"Hra na zimný vietor: rodič hovorí slová. Keď sa slovo začína na hlásku V (vlak, voda, vlk, vajce, váza, vankúš), dieťa zafúka vvv a rozkýva ruky ako konáre vo vetre. Keď sa začína inak (sova, mama, líška, fotoaparát, ucho), stojí ticho ako strom. Pozor: slová vták a včela vynechajte, tam V na začiatku znie ako F. Na záver skladajte slová k obrázkom v Písmenkových kockách (tlačidlo nižšie)."},
    {typ:"tlac", nadpis:"Píšeme", text:"Nové písané v a V na jednej strane. Najprv obťahovanie sivých písmen podľa šípky, potom bodky, potom samo. Na konci slabiky va, ve, vi, Vo a slová lev, sova, volá, vila. Stačí kúsok denne.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-v.pdf"},
    {typ:"rozhovor", zacni:"„Prilož horné zuby jemne na spodnú peru a zafúkaj so zvukom: vvv. Cítiš, ako pera šteklí?“",
     otazky:["Začína sa na V slovo veverička? A slovo sova?","Povedz tri veci doma alebo vonku, ktoré sa začínajú na hlásku V.","Kde počuješ V v slove sova: na začiatku, alebo v strede? A v slove káva?"],
     preteba:"Hlásku V vyslovujte čisto „vvv“, nie „vé“. Pri slovách ako vták alebo včela počuť na začiatku [f], preto ich pri trénovaní prvej hlásky nepoužívame; podobne v slove lev na konci počuť [u]. V slovách sova a káva je V pekne počuť v strede."}
  ]},

/* =========================================================
   TÝŽDEŇ 7. – 13. 12. 2026
   Jan 4. 12.: SJL písmeno U (malé aj veľké, od 3. 12.), MAT číslo 8 a od 7. 12. číslo 9.
   ANJ upevňuje zvieratká z farmy a farby (u3). V piatok opakovanie MAT, v sobotu Kniha týždňa.
   ========================================================= */

/* ---------- 12. 12. 2026 (sobota, víkendová rodinná karta) ---------- */
{ id:"sjl-kniha-tyzdna-dec", datum:"2026-12-12", predmet:"SJL", obr:"📚", kod:"SJL-RU-1",
  nazov:"Kniha týždňa: čítame spolu a hádame, čo bude ďalej",
  uvod:"Víkendová rodinná karta: knihu z police alebo knižnice si dnes vyberá dieťa. Pred čítaním spolu hádate podľa obalu, počas čítania sa zastavíte len párkrát a necháte dieťa rozprávať.",
  meta:["celá rodina","10 – 15 minút","akákoľvek kniha, ktorú si vyberie dieťa"],
  stdn:"ŠVP SJL, Počúvanie a porozumenie: „vytváranie predstáv o obsahu textu podľa ilustrácie alebo nadpisu“",
  bloky:[
    {typ:"spolu", text:"Pred čítaním si spolu prezrite obal a nadpis — rodič háda prvý, o čom kniha asi bude, potom háda dieťa. Počas čítania sa zastavte najviac raz na dvojstranu, väčšinu strán len čítajte. Keď dieťa odpovedá, zopakujte jeho odpoveď a pridajte jeden detail. Pri známej knihe alebo rýmoch občas nedočítajte posledné slovo vety a nechajte dieťa doplniť ho. Po čítaní stačí jedna otázka: čo sa ti páčilo najviac?"},
    {typ:"rozhovor", zacni:"„Dnes vyberáš knihu ty. Ja podľa obalu hádam, že bude o… A čo myslíš ty?“",
     otazky:["Kto je na tomto obrázku a čo práve robí?","Čo sa stane, keď otočíme stranu? Prečo si to myslíš?","Keby si bol v tejto knihe ty, čo by si urobil inak?"],
     preteba:"Nie je to skúšanie: keď dieťa nevie alebo chce len počúvať, otázky vynechajte a čítajte ďalej. Tú istú knihu pokojne čítajte aj viackrát — pri opakovanom čítaní deti rozprávajú oveľa viac."}
  ]},

/* ---------- 11. 12. 2026 (piatok, opakovanie) ---------- */
{ id:"mat-co-uz-viem-0-7", datum:"2026-12-11", predmet:"MAT", obr:"⭐", kod:"MAT-CO-2",
  nazov:"Čo už viem: nula, porovnávanie a rozklad do 7",
  uvod:"Krátke opakovanie spred dvoch a štyroch týždňov: čo robí nula, kto je väčší a rozklad čísel 6 a 7. Dve rýchle hádanky, rozklad na tablete a krátky rozhovor o tom, čo už ide bez rozmýšľania.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „aplikovanie metód porovnávania – väčší, menší, rovný, najväčší, najmenší“",
  bloky:[
    {typ:"hadanka", text:"V košíku bolo 6 jabĺk a všetkých 6 sme zjedli. Koľko jabĺk ostalo v košíku?", odpoved:"0 jabĺk (6 − 6 = 0)"},
    {typ:"aktivita", text:"Rozlož číslo na dve časti. Koľko kociek chýba?",
     hra:{druh:"rozklad", urovne:[["●","Ľahšie",5],["●●","Bežné",6],["●●●","Výzva",7]], predvolena:1, kol:3}},
    {typ:"hadanka", text:"Zvieratká stoja v rade: prvý je ježko, druhá veverička, tretia sova. Kto stojí pred sovou?", odpoved:"Veverička 🐿️"},
    {typ:"rozhovor", zacni:"„Pozri, koľko čísel už vieš: 0, 1, 2, 3, 4, 5, 6, 7 a teraz už aj 8 a 9. Ktoré sa ti píše najľahšie?“",
     otazky:["Čo je viac: 7, alebo 5? A čo je menej: 0, alebo 2?","Koľko je 7 bez nuly? Prečo sa číslo nezmenilo?","Vymysli pre mňa jednu príbehovú úlohu na plus alebo mínus do 7."],
     preteba:"Opakovanie po dvoch až štyroch týždňoch upevňuje staršie učivo bez stresu. Nehodnoťte, len pochváľte, čo si dieťa pamätá. Riešenie: 7, 0 · 7 (nula nič neuberie)."}
  ]},

/* ---------- 10. 12. 2026 (štvrtok) ---------- */
{ id:"anj-yes-no-farm", datum:"2026-12-10", predmet:"ANJ", obr:"✅", kod:"ANJ-IN-1", slovnik:"u3",
  nazov:"Yes or no? Smiešna farma",
  uvod:"Rodič alebo tablet povie vetu o zvieratku z farmy — niekedy pravdu, niekedy nezmysel: „A pig is blue.“ Dieťa s úsmevom odpovie „Yes!“ alebo „No!“ a opraví ju.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP ANJ, Ústny prejav: „Zrozumiteľne vysloviť jednotlivé hlásky a obmedzený počet naučených slov a slovných spojení.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si vetu a povedz nahlas Yes alebo No.",
     slova:[["🐷","A pig is pink."],["🦆","A duck is purple."],["🐄","A cow is big."],["🐑","A sheep is white."],["🐴","A horse is green."],["🐔","A hen is small."]]},
    {typ:"spolu", text:"Smiešne vety: rodič hovorí krátke vety po anglicky a občas schválne vymyslí hlúposť, napríklad „A cow is yellow“ alebo „A duck can fly“. Dieťa kričí „Yes!“ alebo „No!“ a pri „No!“ môže ukázať správnu farbu. Potom vymýšľa smiešne vety dieťa."},
    {typ:"hadanka", text:"Is a horse blue? Yes or no?", napoveda:"Je kôň modrý? Áno alebo nie?", odpoved:"No! A horse is brown (or black or white). 🐴"}
  ]},

{ id:"mat-trojicka-8-9", datum:"2026-12-10", predmet:"MAT", obr:"🎯", kod:"MAT-CO-4",
  nazov:"Do vrecka: koľko chýba do 8 a do 9?",
  uvod:"Rýchla hra bez pomôcok na cestu zo školy alebo pred spaním. Rodič povie číslo, napríklad 5, a dieťa bleskovo doplní, koľko chýba do 8 (3) alebo do 9 (4).",
  meta:["spolu s rodičom","2 minúty","nič"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „modelovanie a využívanie rôznych rozkladov čísel“",
  bloky:[
    {typ:"rozhovor", zacni:"„Hráme hru na doplňovačku. Ja poviem číslo a ty povieš, koľko chýba do 8.“",
     otazky:["Mám 6, koľko chýba do 8? A keď mám 4?","Teraz dopĺňame do 9: mám 7, koľko chýba do 9? A keď mám 5?","Myslím si číslo: keď k nemu pridáš 3, dostaneš 9. Aké číslo si myslím?"],
     preteba:"Dopĺňanie do 8 a 9 pripravuje na počítanie cez desiatku. Ak dieťa potrebuje prsty, je to úplne v poriadku. Riešenie: 2, 4 · 2, 4 · myslím si číslo 6."},
    {typ:"spolu", text:"Blesková ping-pong hra: najprv dopĺňate do 8 (rodič: „7“, dieťa: „1“; „3“ → „5“; „8“ → „0“; „2“ → „6“). Potom prepnete na 9 („8“ → „1“; „6“ → „3“; „4“ → „5“; „9“ → „0“). Na záver sa vymeňte — čísla hovorí dieťa a kontroluje, či rodič odpovedá správne."},
    {typ:"hadanka", text:"Na strome sedí 9 vrabcov. Časť odletela a ostali 4 vrabce. Koľko vrabcov odletelo?", odpoved:"5 vrabcov (9 − 4 = 5)"}
  ]},

/* ---------- 9. 12. 2026 (streda) ---------- */
{ id:"mat-devat-9", datum:"2026-12-09", predmet:"MAT", obr:"🚂", kod:"MAT-CO-5",
  nazov:"Číslo 9: vláčik pridáva aj uberá do 9",
  uvod:"Nové číslo týždňa je 9 — o jedno viac ako 8. S veveričkou a robotom Bipom počítame príbehy do 9, na tablete uberáme kocky a doma hráme vláčik počítania.",
  meta:["dieťa samo aj s rodičom","8 minút","tablet, 9 kociek alebo fazúľ"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „analyzovanie a navrhovanie metód riešenia jednoduchých slovných úloh na sčítanie a odčítanie – zväčšenie/zmenšenie čísla o niekoľko jednotiek“",
  bloky:[
    {typ:"hadanka", text:"Veverička našla 5 orieškov pod stromom a 4 oriešky pri plote. Koľko orieškov má spolu?", odpoved:"9 orieškov (5 + 4 = 9)"},
    {typ:"hadanka", text:"Robot Bip niesol 9 kociek a 3 kocky položil na stôl. Koľko kociek mu ostalo v rukách?", odpoved:"6 kociek (9 − 3 = 6)"},
    {typ:"aktivita", text:"Koľko kociek ostane? Časť kociek odskočí nabok. Pri Výzve dieťa najprv odhadne.",
     hra:{druh:"kocky", rezim:"uber", urovne:[["●","Ľahšie",{max:7}],["●●","Bežné",{max:9}],["●●●","Výzva",{max:10}]], predvolena:1, kol:4}},
    {typ:"spolu", text:"Vláčik počítania: na stôl dajte 9 kociek ako cestujúcich. Rodič rozpráva krátky príbeh po staniciach: „Vláčik vezie 6 cestujúcich. Na prvej stanici nastúpia 3. Koľko ich je teraz? (9.) Na ďalšej stanici vystúpia 2. Koľko ostalo? (7.)“ Dieťa hýbe kockami a počíta. Potom vymýšľa stanice dieťa."},
    {typ:"rozhovor", zacni:"„Keď máš 8 prstov a pridáš ešte 1, koľko ich máš spolu?“",
     otazky:["Koľko chýba číslu 6 do 9?","Aké dva príklady na plus a dva na mínus vieš spraviť z trojičky čísel 4, 5 a 9?","Ktoré číslo je medzi 7 a 9? A ktoré je hneď po 9?"],
     preteba:"Trojička 4, 5, 9 ukazuje, že sčítanie a odčítanie spolu súvisia: 4 + 5 = 9, 5 + 4 = 9, 9 − 4 = 5, 9 − 5 = 4. Číslo 10 je tu len ako ochutnávka v otázke, počítať s ním ešte netreba."}
  ]},
{ id:"sjl-citame-u", datum:"2026-12-09", predmet:"SJL", obr:"📖", pismenka:"AMELIJOSU:postav", kod:"SJL-RV-1",
  nazov:"Čítame slová a vety s U: Ema má malú lamu",
  uvod:"S písmenom U už vieme prečítať prvé celé vety: Ema má malú lamu. Samo má misu. Dieťa číta slová aj dlhšie vety nahlas, tablet ho skontroluje a potom spolu zložíte tajný odkaz na papierik.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom, papierik a ceruzka"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Najprv prečítaj nahlas. Potom ťukni na kartičku a skontroluj sa.",
     slova:[["","silu"],["","malú"],["","moju"],["","usmeje"],["","Emil má silu."],["","Samo má misu."],["","Ema má malú lamu."],["","Mama a Ela sú milé."]]},
    {typ:"hadanka", text:"Kto má v dnešnom čítaní malú lamu: Ema, alebo Samo?", odpoved:"Ema 🦙"},
    {typ:"spolu", text:"Tajný odkaz na papierik: napíšte veľkými tlačenými písmenami krátku vetu, napríklad EMA MÁ MISU alebo SAMO SA USMEJE, a schovajte papierik na stôl alebo pod vankúš. Dieťa odkaz nájde a prečíta. Potom nech vymyslí krátku vetu ono a poskladá slová v Písmenkových kockách (tlačidlo nižšie)."},
    {typ:"rozhovor", zacni:"„Dnes si prečítal celé vety s písmenom U. Ktorá veta sa ti páčila najviac?“",
     otazky:["Čo mala Ema v našom čítaní? A čo mal Samo?","Všimol si si rozdiel medzi slovami malá a malú? Kedy povieme malá a kedy malú?","Vymysli vlastnú smiešnu vetu, v ktorej budú aspoň dve slová s písmenom U."],
     preteba:"Písmeno U otvorilo štvrtý pád (mamu, lamu, misu), takže dieťa už dokáže čítať skutočné vety. Pri čítaní dlhšieho slova usmeje pomôže rozdeliť si ho prstom po slabikách: u – sme – je."},
    {typ:"tlac", urovne:3, text:"List na celý týždeň: kde počuješ U, rovnaké slabiky, slová k obrázkom a vety s U. Výzva: čarovné U, prehádzané písmená a chyták s hlúpou vetou.", subor:"sjl-citame-u.pdf"},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané a a A na opakovanie: obťahovanie podľa šípky, bodky, potom samo, na konci slabiky a slová. Hodí sa k menám Ema, Ela a slovám z dnešného čítania.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-a.pdf"}
  ]},

/* ---------- 8. 12. 2026 (utorok) ---------- */
{ id:"anj-i-spy-farm", datum:"2026-12-08", predmet:"ANJ", obr:"👀", kod:"ANJ-RE-2", slovnik:"u3",
  nazov:"I spy on the farm: farby a zvieratká",
  uvod:"Hra I spy spája farby a zvieratká z farmy: „I spy something pink. A pig!“ Dieťa počúva krátke vety na tablete, opakuje a potom hádate farby a zvieratká okolo seba.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si vetu, zopakuj ju a ukáž na správny obrázok.",
     slova:[["🐷","A pink pig."],["🐑","A white sheep."],["🐴","A brown horse."],["🦆","A yellow duck."],["🐄","A black and white cow."],["🐔","A red hen."]]},
    {typ:"spolu", text:"Hra I spy: rodič vyberie v izbe (alebo na obrázku) vec známej farby a povie: „I spy something green.“ Dieťa hľadá očami a ukáže vec. Keď vie po anglicky aj názov (book, bag, pencil, duck), povie ho. Potom háda rodič a dieťa hovorí: „I spy something red.“"},
    {typ:"hadanka", text:"I spy something white. It lives on a farm and says baa. What is it?", napoveda:"Vidím niečo biele. Býva na farme a robí béé. Čo je to?", odpoved:"A sheep – ovečka 🐑"}
  ]},
{ id:"sjl-u-kratke-dlhe", datum:"2026-12-08", predmet:"SJL", obr:"🦉", kod:"SJL-PP-2",
  nazov:"Krátke u a dlhé ú: kedy tlieskame a kedy ťaháme?",
  uvod:"Malé u a veľké U, krátke u a dlhé ú. Dnes bez tabletu: dieťa počúva rozdiel medzi krátkym u (ruka) a dlhým ú (dúha), lúšti hádanky po slabikách a hľadá u aj U na nadpisoch doma.",
  meta:["spolu s rodičom","5 minút","kniha alebo leták, k listu ceruzka"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"rozhovor", zacni:"„Počúvaj rozdiel: ucho a ústa. V ktorom slove držíme u dlhšie?“",
     otazky:["Ktoré slovo má dlhé ú: ruka, alebo dúha?","Povedz, či počuješ krátke u alebo dlhé ú v slovách: bubon, múka, sukňa, kľúč.","Čo sa stane so slovom sud, keď namiesto krátkeho u povieš dlhé ú? A poznáš slovo, ktoré má na začiatku veľké U?"],
     preteba:"Dĺžeň nad ú znamená, že samohlásku vyslovíme dlhšie. Riešenie: dlhé ú má dúha · krátke: bubon, sukňa; dlhé: múka, kľúč · zo sudu vznikne súd. Na veľké U sa začínajú napríklad mená Uršuľa, Urban alebo názov ulice na tabuli."},
    {typ:"hadanka", text:"Poviem ti slovo po slabikách: u – hor – ka. Je zelená, chrumkavá a dávame ju do šalátu. Čo je to?", odpoved:"Uhorka 🥒"},
    {typ:"hadanka", text:"Poviem ti slovo po slabikách: dú – ha. Objaví sa na oblohe, keď naraz prší aj svieti slnko. Čo je to?", odpoved:"Dúha 🌈"},
    {typ:"spolu", text:"Krátke tlesknutie, dlhý had: rodič hovorí slová s u alebo ú. Pri krátkom u dieťa raz tleskne (ucho, ruka, bubon, guľa, sukňa). Pri dlhom ú natiahne ruky doširoka ako dlhého hada (dúha, múka, ústa, kľúč, lúka). Potom otvorte ľubovoľnú rozprávkovú knihu a za jednu minútu nájdite prstom tri malé u a jedno veľké U."},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané m a M na opakovanie: obťahovanie podľa šípky, bodky, potom samo, na konci slabiky a slová. Hodí sa k slovu mamu, ktoré už dieťa vie prečítať.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-m.pdf"}
  ]},

/* ---------- 7. 12. 2026 (pondelok) ---------- */
{ id:"mat-osem-8", datum:"2026-12-07", predmet:"MAT", obr:"🐙", kod:"MAT-CO-4",
  nazov:"Číslo 8: koľko je spolu a rozklad osmičky",
  uvod:"Chobotnica má 8 chápadiel, pavúk 8 nôh. Dnes upevňujeme číslo 8: rozklad osmičky na dve kôpky (napr. 5 a 3) na tablete aj domáca hra s dvoma tanierikmi.",
  meta:["dieťa samo aj s rodičom","8 minút","tablet, 8 gombíkov alebo kociek, 2 tanieriky"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „modelovanie a využívanie rôznych rozkladov čísel“",
  bloky:[
    {typ:"aktivita", text:"Rozlož číslo na dve časti. Koľko kociek chýba?",
     hra:{druh:"rozklad", urovne:[["●","Ľahšie",7],["●●","Bežné",8],["●●●","Výzva",9]], predvolena:1, kol:3}},
    {typ:"spolu", text:"Dva tanieriky pre osmičku: položte pred dieťa 8 gombíkov alebo kociek a dva malé tanieriky. Dieťa rozdelí všetkých 8 kúskov na dva tanieriky a povie príklad, napríklad 5 + 3 = 8. Potom nájdite iné rozdelenie: koľko spôsobov nájdete? Na záver skúste hru so zakrytým tanierikom: rodič zakryje jeden tanierik rukou a dieťa podľa druhého uhádne, koľko je pod rukou."},
    {typ:"rozhovor", zacni:"„Chobotnica má 8 chápadiel. Keby jej 2 schovala za kameň, koľko by sme videli?“",
     otazky:["Koľko je 4 a 4 spolu? A koľko je 5 a 3?","Ktoré číslo je o 1 menšie ako 8 a ktoré je o 1 väčšie ako 8?","Ježko Bodliak má 8 jabĺk a chce ich rozdeliť dvom veveričkám rovnako. Koľko dostane každá?"],
     preteba:"Osmička je prvé väčšie číslo, ktoré sa dá pekne rozdeliť napoly (4 a 4). Pomáha aj rozklad cez päťku (5 a 3). Riešenie: 8, 8 · 7 a 9 · každá veverička dostane 4 jablká."},
    {typ:"hadanka", text:"Mám 8 nôh a tkám jemnú sieť v rohu izby. Kto som?", odpoved:"Pavúk 🕷️"},
    {typ:"tlac", urovne:3, text:"List na celý týždeň: osmička a deviatka na dominách, vežiach a vo vrecúšku, tabuľka rozkladov 8, porovnávanie a príklady do 9. Výzva: trojička čísel, rovnováha a chyták s deviatimi jablkami.", subor:"mat-osem-8.pdf"}
  ]},
{ id:"sjl-u-ucho-uhorka", datum:"2026-12-07", predmet:"SJL", obr:"👂", pismenka:"AMELIJOSU:spoj", kod:"SJL-PP-2",
  nazov:"Písmeno U: ucho, uhorka, húka sova",
  uvod:"Nové písmeno týždňa: malé u aj veľké U. Znie ako húkanie sovy alebo vietor za oknom: uuu. Dieťa si precvičí uši na hlásku U, prečíta prvé slabiky a jednoduché slová s u a zahrá sa na sovu Hu.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom, k listu ceruzka"],
  stdn:"ŠVP SJL, Elementárne čítanie: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"rozhovor", zacni:"„Skús zahúkať ako sova Hu: húúú. A teraz len uuu. Aký tvar majú tvoje pery? Ako malý krúžok.“",
     otazky:["Počuješ U na začiatku slova ucho? A v slove uhorka? A v slove auto?","Povedz dve veci, v ktorých počuješ U. Nemusí byť na začiatku, môže byť aj vnútri.","Kde počuješ U v slove ulica: na začiatku, v strede, alebo na konci? A v slove múka? A v slove mamu?"],
     preteba:"Hláska U sa vyslovuje s okrúhlymi perami, podobne ako O, len užšie. V slove ulica je U na začiatku, v slove múka v strede (dlhé ú) a v slove mamu na konci. Malé tlačené u a veľké U vyzerajú takmer rovnako, líšia sa najmä veľkosťou."},
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Prečítaj nahlas prvé slabiky a slová s písmenom U. Potom ťukni na kartičku a skontroluj sa.",
     slova:[["","mu"],["","lu"],["","su"],["","sú"],["","au"],["","mamu"],["","lamu"],["","misu"]]},
    {typ:"hadanka", text:"Mám ho na hlave zľava aj sprava a počúvam ním rozprávky. Začína sa na U. Čo je to?", odpoved:"Ucho 👂"},
    {typ:"spolu", text:"Hra na sovu Hu: rodič hovorí slová. Keď dieťa počuje U (krátke aj dlhé ú), zamáva krídlami a zahúka uuu. Keď U nepočuje, sedí ticho na konári. Slová: ucho, mama, uhorka, sova, bubon, les, ruka, oko, dúha, slnko. Potom sa vymeňte. Na koniec si môžete pospájať slabiky v Písmenkových kockách (tlačidlo nižšie)."},
    {typ:"tlac", nadpis:"Píšeme", text:"Nové písané u a U na jednej strane. Najprv obťahovanie sivých písmen podľa šípky, potom bodky, potom samo. Na konci slabiky mu, lu, su, Su a slová osu, mamu, lamu, silu. Stačí kúsok denne.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-u.pdf"}
  ]},

/* =========================================================
   TÝŽDEŇ 30. 11. – 6. 12. 2026
   Nové písmeno ani číslo nie je potvrdené (stav.js 19. 11.), preto sada upevňuje
   O (hláska na začiatku a na konci, rýmy, čítanie slov s O) a číslo 7 (rozklad,
   príbehové úlohy, porovnávanie). ANJ: zvieratá na farme s číslami a pokynmi, 3 karty.
   Mikuláš v stredu (čižmičky), v sobotu pokus s tieňmi. mat-skaceme-6 presunutá na 9. 12.
   ========================================================= */

/* ---------- 5. 12. 2026 (sobota, víkendová rodinná karta) ---------- */
{ id:"cap-tiene-pokus", datum:"2026-12-05", predmet:"CAP", obr:"🔦", kod:"CAP-IN-2",
  nazov:"Tieňové divadlo: kedy je tieň veľký a kedy malý?",
  uvod:"Večery sú teraz dlhé, a tak je čas na tieňové divadlo. Dieťa najprv tipne: bude tieň väčší, keď je hračka blízko pri baterke, alebo ďaleko od nej? Potom to spolu skúsite na stene.",
  meta:["celá rodina","10 minút","baterka alebo lampa, svetlá stena, hračka"],
  stdn:"ŠVP Človek a príroda, cieľ 1: „Formulovať predpoklad a zdôvodniť ho skúsenosťou.“",
  bloky:[
    {typ:"rozhovor", zacni:"„Keď dám hračku blízko k baterke, bude tieň na stene veľký, alebo malý? Tipni si a povedz prečo.“",
     otazky:["Čo vidíš na stene? Aký tvar má tieň?","Čo sa stalo s tieňom, keď sme hračku posunuli bližšie k baterke? Mal si pravdu?","Ako by si urobil tieň veľký ako obor? A malý ako myška?"],
     preteba:"Čím je vec bližšie pri svetle, tým je tieň väčší, lebo zakryje viac svetla. Netreba to vysvetľovať, stačí, keď to dieťa uvidí a povie po svojom. Na vychádzke za tmy si všimnite aj tiene od pouličných lámp."},
    {typ:"spolu", text:"Zhasnite a baterkou svieťte na svetlú stenu. Najprv tieň hračky: dieťa ju drží blízko pri baterke, potom blízko pri stene. Kedy je tieň veľký? Potom tieňové zvieratká z rúk: zajac, pes, vtáčik. Na koniec krátke divadlo: tieňový zajac a tieňový pes sa stretnú a niečo si povedia. Baterku drží dospelý a nikto nesvieti nikomu do očí."},
    {typ:"hadanka", text:"Chodím stále s tebou, keď svieti slnko. Keď zhasneš svetlo, zmiznem. Kto som?", odpoved:"Tieň"}
  ]},

/* ---------- 4. 12. 2026 (piatok, opakovanie) ---------- */
{ id:"sjl-co-uz-viem-mij", datum:"2026-12-04", predmet:"SJL", obr:"🌟", kod:"SJL-RV-1",
  nazov:"Čo už viem: M, I a J",
  uvod:"Krátke opakovanie spred mesiaca a spred dvoch týždňov: slabiky s I, slová s M a vety s J. Dieťa číta samo, rodič prečíta dve hádanky a na konci sa porozprávate, čo išlo najľahšie.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom, k listu ceruzka"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"hadanka", text:"Svieti v noci na oblohe a začína sa na M. Čo je to?", odpoved:"Mesiac 🌙"},
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Prečítaj nahlas. Potom ťukni na kartičku a skontroluj sa.",
     slova:[["","mi"],["","lí"],["","Ema"],["","lama"],["","jama"],["","Ja jem."],["","Mama je milá."],["","Emil má malé jojo."]]},
    {typ:"hadanka", text:"Je malá a ostrá a šije sa ňou. Začína sa na I. Čo je to?", odpoved:"Ihla 🪡"},
    {typ:"rozhovor", zacni:"„Pozri, koľko písmen už poznáš: A, M, E, L, I, J, O. Pamätáš si, ktoré bolo prvé?“",
     otazky:["Čo z toho ti dnes išlo najľahšie?","Ktoré slovo si čítal dvakrát? Čo ti pomohlo?","Čo by si chcel ešte trénovať? Vymysli pre mňa úlohu s písmenom J."],
     preteba:"Opakovanie po čase pomáha, aby sa staršie písmená nestratili. Nehodnoťte, nechajte dieťa povedať samo, čo mu ide. Keď niečo nešlo, vráťte sa k tomu o pár dní hravo, nie hneď. Prvé písmeno bolo A."},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané i a I na opakovanie: obťahovanie podľa šípky, bodky, potom samo, na konci slabiky a slová. Bodku nad i dávame až po dopísaní slova.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-i.pdf"}
  ]},

/* ---------- 3. 12. 2026 (štvrtok) ---------- */
{ id:"anj-teacher-says-farm", datum:"2026-12-03", predmet:"ANJ", obr:"👏", kod:"ANJ-RE-1", slovnik:"u3",
  nazov:"Teacher says: show me a duck!",
  uvod:"Známe pokyny stand up, sit down a clap your hands dostali zvieratká: „Show me a duck!“ Dieťa ukáže kačku pohybom. Platí len pokyn, pred ktorým zaznie „Teacher says“. Potom je učiteľom dieťa.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom, miesto na pohyb"],
  stdn:"ŠVP ANJ, cieľ pre 1. cyklus: „Rozumieť krátkym inštrukciám.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si pokyn a urob ho.",
     slova:[["🧍","Stand up."],["👏","Clap your hands."],["🦆","Show me a duck."],["🐴","Show me a horse."],["🔄","Turn around."],["🪑","Sit down."]]},
    {typ:"spolu", text:"Hra Teacher says: rodič je učiteľ a dáva pokyny. Keď povie „Teacher says: show me a cow“, dieťa ukáže kravu. Keď povie len „Show me a cow“, dieťa sa nehýbe. Kto sa pomýli, nevypadáva, ale stáva sa učiteľom. Nápady na pohyby: kačka kolíše krídlami, kôň cvála, sliepka zobe, ovečka poskakuje, prasiatko sa váľa."},
    {typ:"hadanka", text:"I am small. I can swim. I live on a farm. What am I?", napoveda:"Som malá. Viem plávať. Bývam na farme.", odpoved:"Duck – kačka 🦆"}
  ]},

{ id:"mat-pravda-7", datum:"2026-12-03", predmet:"MAT", obr:"🤔", kod:"MAT-CO-2",
  nazov:"Do vrecka: pravda, či nepravda?",
  uvod:"Rodič povie vetu s číslami a dieťa rozhodne: pravda, či nepravda? Napríklad „Sedem je viac ako päť.“ Hrá sa kdekoľvek, v aute aj v rade v obchode, bez pomôcok a bez obrazovky.",
  meta:["spolu s rodičom","2 minúty","nič"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „aplikovanie metód porovnávania – väčší, menší, rovný, najväčší, najmenší“",
  bloky:[
    {typ:"rozhovor", zacni:"„Teraz ťa budem chcieť nachytať. Poviem vetu a ty povieš: pravda, alebo nepravda.“",
     otazky:["Sedem je viac ako päť. Pravda, či nepravda? A šesť je menej ako štyri?","Tri a štyri je spolu šesť. Pravda, či nepravda? Ako to opravíš?","Keď od siedmich uberiem sedem, ostane jeden. Pravda, či nepravda? Vymysli chyták pre mňa."],
     preteba:"Nepravdivé vety sú schválne „skoro pravda“, o jedna vedľa. Keď dieťa povie nepravda, nech vetu aj opraví. Riešenie: pravda, nepravda · nepravda, je to 7 · nepravda, ostane 0."},
    {typ:"spolu", text:"Ďalšie vety na cestu: Päť je menej ako sedem (pravda). Dva a dva sú štyri (pravda). Sedem bez jedného je päť (nepravda, je to 6). Nula je viac ako jeden (nepravda). Šesť a jeden je sedem (pravda). Striedajte sa: raz hovorí vetu rodič, raz dieťa. Za každý odhalený chyták si tlesknite."},
    {typ:"hadanka", text:"Ježko Bodliak hovorí: „Mám 4 jablká a 3 hrušky, takže mám 7 jabĺk.“ Je to pravda?", odpoved:"Nie. Má spolu 7 kúskov ovocia, ale jabĺk má len 4."}
  ]},

/* ---------- 2. 12. 2026 (streda) ---------- */
{ id:"anj-whats-missing-farm", datum:"2026-12-02", predmet:"ANJ", obr:"🐴", kod:"ANJ-PR-1", slovnik:"u3",
  nazov:"What's missing? Ktoré zvieratko zmizlo?",
  uvod:"Pamäťová hra so zvieratkami z farmy. Na stole stoja štyri hračky, dieťa zavrie oči a jedna zmizne. Ktorá? Dieťa odpovie po anglicky: „The pig!“ Slovíčka si najprv zopakuje s tabletom.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom, 4 – 6 hračiek alebo obrázkov zvieratiek"],
  stdn:"ŠVP ANJ, Ústny prejav: „Zrozumiteľne vysloviť jednotlivé hlásky a obmedzený počet naučených slov a slovných spojení.“",
  bloky:[
    {typ:"spolu", text:"Rodič položí na stôl 4 zvieratká alebo obrázky a dieťa ich pomenuje po anglicky. Rodič povie: „Close your eyes.“ Dieťa zavrie oči a rodič jedno zvieratko schová. „Open your eyes. What's missing?“ Dieťa odpovie: „The duck!“ Keď sa darí, pridajte piate a šieste zvieratko alebo schovajte dve naraz. Potom schováva dieťa a háda rodič."},
    {typ:"pocuvanie", text:"Zopakuj si slovíčka. Ťukni, vypočuj si a povedz nahlas.",
     slova:[["🐄","a cow"],["🐷","a pig"],["🐑","a sheep"],["🦆","a duck"],["🐴","a horse"],["🐔","a hen"],["🙈","Close your eyes."],["❓","What's missing?"]]},
    {typ:"hadanka", text:"Cow, pig, duck, hen. And now: cow, pig, hen. What's missing?", napoveda:"Najprv krava, prasiatko, kačka, sliepka. Teraz krava, prasiatko, sliepka. Čo chýba?", odpoved:"Duck – kačka 🦆"}
  ]},

{ id:"mat-mikulas-7", datum:"2026-12-02", predmet:"MAT", obr:"🥾", kod:"MAT-CO-5",
  nazov:"Mikulášske čižmičky: koľko je spolu?",
  uvod:"V sobotu večer sa čistia čižmičky pre Mikuláša. Dnes si na to zahráme: do dvoch čižmičiek dávame oriešky a mandarínky a rátame, koľko je spolu a koľko ostane. Na tablete sa kocky spájajú, doma dieťa samo vymýšľa úlohy.",
  meta:["dieťa samo aj s rodičom","8 minút","tablet, 2 papuče alebo topánky, 7 orieškov"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „analyzovanie a navrhovanie metód riešenia jednoduchých slovných úloh na sčítanie a odčítanie – zväčšenie/zmenšenie čísla o niekoľko jednotiek“",
  bloky:[
    {typ:"hadanka", text:"Mikuláš dal do jednej čižmičky 3 mandarínky a do druhej 4 mandarínky. Koľko mandarínok je v oboch čižmičkách spolu?", odpoved:"7 mandarínok (3 + 4 = 7)"},
    {typ:"hadanka", text:"V čižmičke bolo 7 orieškov. Veverička si 2 oriešky zobrala. Koľko orieškov ostalo v čižmičke?", odpoved:"5 orieškov (7 − 2 = 5)"},
    {typ:"aktivita", text:"Koľko kociek je spolu? Dve kôpky kociek sa spoja do jednej. Pri Výzve dieťa najprv odhadne.",
     hra:{druh:"kocky", rezim:"spoj", urovne:[["●","Ľahšie",{max:6}],["●●","Bežné",{max:7}],["●●●","Výzva",{max:8}]], predvolena:1, kol:4}},
    {typ:"spolu", text:"Čižmičková hra: postavte vedľa seba dve papuče. Rodič do nich rozdelí oriešky a vymyslí príbeh: „Do jednej dal Mikuláš 2 oriešky, do druhej 5.“ Dieťa zráta, koľko je spolu, a povie príklad 2 + 5 = 7. Potom príbeh vymýšľa dieťa a ráta rodič. Spolu najviac 7 orieškov. Na koniec spolu vyčistite naozajstné čižmičky na sobotu."}
  ]},

{ id:"sjl-citame-s", datum:"2026-12-02", predmet:"SJL", obr:"🧈", pismenka:"AMELIJOS:postav", kod:"SJL-RV-1",
  nazov:"Čítame slová a vety s S: osa, maslo, salám",
  uvod:"S písmenom S pribudli slová osa, maslo, salám aj dlhšie solíme. Dieťa ich číta samo nahlas, na konci celé vety, a tablet ho skontroluje. Potom minútové hľadanie S na obaloch v kuchyni. K tomu list na celý týždeň.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom, 3 obaly z kuchyne"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Najprv prečítaj nahlas. Potom ťukni na kartičku a skontroluj sa.",
     slova:[["","som"],["","osem"],["","maslo"],["","salám"],["","solíme"],["","Samo je sám."],["","Mila sa smeje."],["","Mama má maslo a salám."]]},
    {typ:"hadanka", text:"Poviem ti slovo po slabikách: mas – lo. Je žlté a mäkké a natierame ho na chlieb. Čo je to?", odpoved:"Maslo 🧈"},
    {typ:"spolu", text:"Naháňačka za S v kuchyni: dajte dieťaťu tri obaly, napríklad od soli, syra a cestovín. Za jednu minútu ukáže každé písmeno S, malé aj veľké. Potom spolu hľadajte slovo, ktoré dieťa vie prečítať celé, napríklad maslo alebo salám. Kto chce, môže skladať slová aj v Písmenkových kockách (tlačidlo nižšie)."},
    {typ:"tlac", urovne:3, text:"List na celý týždeň: kde počuješ S, rovnaké slabiky, slová k obrázkom a vety s S. Výzva: čarovné S, prehádzané písmená a chyták s hlúpou vetou.", subor:"sjl-citame-s.pdf"},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané o a O ešte raz: obťahovanie podľa šípky, bodky, potom samo, na konci slabiky a slová. Hodí sa k slovám osa a osem z dnešného čítania. Kto list už má, nech skúsi spodnú polovicu bez pomoci.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-o.pdf"}
  ]},

/* ---------- 1. 12. 2026 (utorok) ---------- */
{ id:"anj-how-many-farm", datum:"2026-12-01", predmet:"ANJ", obr:"🦆", kod:"ANJ-RE-2", slovnik:"u3",
  nazov:"How many ducks? Rátame zvieratká z farmy",
  uvod:"Čísla one až six a zvieratká z farmy spolu: „Three ducks.“ Dieťa počúva, opakuje a ráta po anglicky. Zaujímavosť: ovečka sa povie sheep, jedna aj päť.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom, hračky alebo obrázky zvieratiek"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si, zopakuj a ukáž na prstoch, koľko je zvieratiek.",
     slova:[["🐄","One cow."],["🐷","Two pigs."],["🦆","Three ducks."],["🐔","Four hens."],["🐑","Five sheep."],["🐴","Six horses."]]},
    {typ:"hadanka", text:"I can see two pink pigs and one white sheep. How many animals?", napoveda:"Vidím dve ružové prasiatka a jednu bielu ovečku. Koľko je zvieratiek?", odpoved:"Three – tri 🐷🐷🐑"},
    {typ:"spolu", text:"Farma na stole: rozložte hračky alebo papieriky so zvieratkami, z každého druhu iný počet. Rodič sa pýta: „How many ducks?“ Dieťa ráta po anglicky a odpovie: „Three ducks.“ Potom sa pýta dieťa a rodič odpovedá, niekedy schválne zle, aby ho dieťa opravilo. Ak rodič anglicky nevie, stačí pustiť vety z tabletu."}
  ]},

{ id:"sjl-rymy-lama", datum:"2026-12-01", predmet:"SJL", obr:"🦙", kod:"SJL-PP-2",
  nazov:"Rýmovačky: mama, lama, jama",
  uvod:"Mama, lama, jama znejú na konci rovnako, rýmujú sa. Dieťa najprv počúva, či sa dve slová rýmujú, potom samo hľadá rým. Stačia uši, tablet netreba. K tomu list na písanie písmena L.",
  meta:["spolu s rodičom","5 minút","lopta alebo plyšák, k listu ceruzka"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"rozhovor", zacni:"„Počúvaj: mama, lama. Znie to na konci rovnako? Tak to sa rýmuje.“",
     otazky:["Rýmuje sa mama a lama? A mama a auto?","Čo sa rýmuje so slovom jama: lama, oko, alebo myš?","Vymeň prvú hlásku: z mama urob lama. Čo vznikne zo slova molo, keď namiesto m povieš s?"],
     preteba:"Rýmy deti najprv počujú, až potom vymýšľajú. Nevadí, keď dieťa vymyslí slovo, ktoré neexistuje, napríklad pama: ak sa rýmuje, je to dobre. Riešenie: áno, nie · lama · solo."},
    {typ:"hadanka", text:"Mám dlhý krk a hustú vlnu. Rýmujem sa so slovom mama. Kto som?", odpoved:"Lama 🦙"},
    {typ:"spolu", text:"Rýmovačka s loptou: rodič hodí loptu alebo plyšáka a povie slovo. Dieťa chytí a povie slovo, ktoré sa rýmuje. Začnite ľahko: mama (lama, jama), mak (rak, vlak, drak), nos (kos), les (pes), myška (šiška). Keď dieťa rým nenájde, povie ho rodič a dieťa zopakuje. Na koniec hádže dieťa a slová vymýšľa ono."},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané l a L na jednej strane. Najprv obťahovanie sivých písmen podľa šípky, potom bodky, potom samo. Na konci slabiky a krátke slová. Stačí kúsok denne.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-l.pdf"}
  ]},

/* ---------- 30. 11. 2026 (pondelok) ---------- */
{ id:"mat-rozklad-7", datum:"2026-11-30", predmet:"MAT", obr:"👝", kod:"MAT-CO-4",
  nazov:"Sedem do vrecúška: rozklad čísla 7",
  uvod:"Sedem gombíkov, časť je vo vrecúšku a časť vonku. Koľko sa skrýva vnútri? Dieťa rozkladá čísla na tablete, doma hrá vrecúškovú hru a list na celý týždeň precvičí sedmičku zo všetkých strán.",
  meta:["dieťa samo aj s rodičom","8 minút","tablet, 7 gombíkov alebo fazúľ, vrecúško alebo ponožka"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „modelovanie a využívanie rôznych rozkladov čísel“",
  bloky:[
    {typ:"aktivita", text:"Rozlož číslo na dve časti. Koľko kociek chýba?",
     hra:{druh:"rozklad", urovne:[["●","Ľahšie",6],["●●","Bežné",7],["●●●","Výzva",8]], predvolena:1, kol:3}},
    {typ:"spolu", text:"Vrecúšková hra: rodič má 7 gombíkov. Dieťa zavrie oči a rodič niekoľko gombíkov skryje do vrecúška alebo ponožky, ostatné nechá na stole. Dieťa spočíta gombíky na stole a háda, koľko je vo vrecúšku. Potom ich vysypete a skontrolujete. Povedzte to aj ako príklad: 4 a 3 je spolu 7. Potom skrýva dieťa a háda rodič."},
    {typ:"rozhovor", zacni:"„Mám v dlaniach 7 fazúľ. V tejto ruke sú 2. Koľko je v druhej?“",
     otazky:["Na stole je 5 gombíkov a spolu ich je 7. Koľko je vo vrecúšku?","Ako ešte sa dá rozložiť 7 na dve kôpky? Povedz aspoň tri spôsoby.","Spolu je 7 gombíkov a vo vrecúšku je o 1 viac ako na stole. Koľko je vo vrecúšku?"],
     preteba:"Kto vie, že 7 je 4 a 3, ľahko vypočíta 4 + 3 aj 7 − 4. Spôsoby rozkladu 7: 0 a 7, 1 a 6, 2 a 5, 3 a 4 a aj naopak. Riešenie tretej otázky: 4 vo vrecúšku a 3 na stole, dieťa môže skúšať s gombíkmi."},
    {typ:"tlac", urovne:3, text:"List na celý týždeň: rozklad čísla 7 na dominách, vežiach a vo vrecúšku, tabuľka rozkladov a príklady s okienkom. Výzva: všetky spôsoby, myslím si číslo a rovnováha na oboch stranách.", subor:"mat-rozklad-7.pdf"}
  ]},

{ id:"sjl-s-slnko-sova", datum:"2026-11-30", predmet:"SJL", obr:"☀️", pismenka:"AMELIJOS:obrazok", kod:"SJL-PP-2",
  nazov:"Písmeno S: slnko, sova, syr",
  uvod:"Nové písmeno týždňa. S znie ako syčanie hada: sss. Najprv hra pre uši, čo sa začína na S, potom prvé slabiky a slová s S na čítanie, hádanka a hadia hra v izbe. K tomu nový list na písanie s, S.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom, k listu ceruzka"],
  stdn:"ŠVP SJL, Elementárne čítanie: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"aktivita", text:"Ťukni na obrázky, ktoré sa začínajú na S. Keď ťukneš, obrázok sa ozve.",
     hra:{druh:"vyber", spravne:"S", polozky:[["☀️","slnko"],["🦉","sova"],["🍎","jablko"],["🧀","syr"],["🐝","osa"],["🐌","slimák"],["🐱","mačka"],["❤️","srdce"]]}},
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Prečítaj nahlas. Potom ťukni na kartičku a skontroluj sa.",
     slova:[["","sa"],["","so"],["","se"],["","si"],["","osa"],["","misa"],["","sama"],["","Samo"]]},
    {typ:"hadanka", text:"Ráno vychádza, večer zapadá. Svieti a hreje. Začína sa na S. Čo je to?", odpoved:"Slnko ☀️"},
    {typ:"spolu", text:"Hadia hra: rodič hovorí slová. Keď sa slovo začína na S, dieťa zasyčí sss a plazí sa po zemi ako had. Keď nie, sedí ticho ako myška. Slová: sneh, mama, sane, lopta, sukňa, stôl, auto, sliepka. Potom sa vymeňte. Napokon otvorte Písmenkové kocky (tlačidlo nižšie) a skladajte slabiky k obrázkom."},
    {typ:"tlac", nadpis:"Píšeme", text:"Nové písané s a S na jednej strane. Najprv obťahovanie sivých písmen podľa šípky, potom bodky, potom samo. Na konci slabiky sa, se, so, Sa a slová osa, misa, Samo, sila. Stačí kúsok denne.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-s.pdf"},
    {typ:"rozhovor", zacni:"„Počúvaj, ako syčí had: sss. Takto znie písmeno S. Počuješ ho v slove slnko?“",
     otazky:["Začína sa na S slovo sova? A slovo mama?","Povedz tri veci, ktoré sa začínajú na S. Pomôže ti, keď sa pozrieš do kuchyne.","Kde počuješ S v slove osa: na začiatku, v strede, alebo na konci? A v slove ananás?"],
     preteba:"S vyslovujte krátko a ostro ako syčanie, nie „es“. V kuchyni sú napríklad soľ, syr, stôl, sitko. V slove osa je S v strede, v slove ananás na konci. Malé písané s sa píše bez zdvihnutia ceruzky, veľké S sa začína hore slučkou."}
  ]},

/* =========================================================
   TÝŽDEŇ 23. – 29. 11. 2026
   Jan 19. 11.: SJL je ešte na J, O príde teraz, preto sme karty s O z 16. – 18. 11.
   posunuli sem (pondelok až streda). MAT: 0 a číselný rad, potom 7 a plus a mínus do 7,
   ●●● smie ísť vyššie. ANJ: farby, potom zvieratá na farme; ANJ má v škole len 1 hodinu
   týždenne, preto tento týždeň 3 karty ANJ a piatkové opakovanie ANJ (11 kariet).
   ========================================================= */

/* ---------- 28. 11. 2026 (sobota, víkendová rodinná karta) ---------- */
{ id:"cap-zvierata-v-zime", datum:"2026-11-28", predmet:"CAP", obr:"🦔", kod:"CAP-EK-1",
  nazov:"Víkendová prechádzka: kam sa schovali zvieratá pred zimou?",
  uvod:"Pred prechádzkou dieťa povie odhad: ktoré zvieratá vonku ešte stretneme a ktoré sa už schovali? Potom spolu hľadáte vtáky, stopy, hniezda a kôpky lístia. Doma porovnáte odhad s tým, čo ste naozaj videli.",
  meta:["celá rodina","prechádzka","teplé oblečenie, papier a farbičky"],
  stdn:"ŠVP Človek a príroda, cieľ 1: „Formulovať predpoklad a zdôvodniť ho skúsenosťou.“",
  bloky:[
    {typ:"hadanka", text:"Mám pichliače a v zime spím pod kôpkou lístia. Zobudím sa až na jar. Kto som?", odpoved:"Ježko 🦔"},
    {typ:"spolu", text:"Pred odchodom si zapíšte odhad dieťaťa: koho stretneme a koho už nie. Na prechádzke hľadajte vtáky na stromoch a pri kŕmidle, stopy v blate alebo v snehu, hniezda na holých stromoch a kôpky lístia, pod ktorými by mohol spať ježko. Kôpky lístia nerozhrabávajte, niekto v nich môže spať. Doma dieťa nakreslí jedno zvieratko, ktoré ste videli, a jedno, ktoré sa už schovalo."},
    {typ:"rozhovor", zacni:"„Myslíš, že dnes uvidíme veveričku? Prečo áno alebo prečo nie?“",
     otazky:["Ktoré zvieratko si dnes videl? Kde bolo?","Prečo niektoré zvieratá v zime spia a iné nie?","Ako môžeme pomôcť zvieratkám, ktoré v zime nespia?"],
     preteba:"Ježko, medveď a netopier zimu prespia. Veverička nespí stále, veľa odpočíva a chodí si k zásobám. Vtáky, ktoré u nás ostávajú, hľadajú jedlo, preto im pomáha kŕmidlo. Hniezda je vidieť až teraz, keď stromy zhodili lístie. Ak ste minulý víkend skúšali mištičky za oknom, pozrite, či vtáčiky chodia stále."}
  ]},

/* ---------- 27. 11. 2026 (piatok, opakovanie) ---------- */
{ id:"anj-co-uz-viem", datum:"2026-11-27", predmet:"ANJ", obr:"🎒", kod:"ANJ-RE-2", slovnik:"u2+",
  nazov:"Čo už viem po anglicky? Školské veci, farby a pokyny",
  uvod:"Piatkové opakovanie bez listu: tri krátke úlohy z toho, čo sa dieťa učilo pred dvoma a pred štyrmi týždňami. Školské veci, farby, čísla a pokyny s pohybom. Na konci dieťa povie, čo mu išlo najľahšie.",
  meta:["spolu s rodičom","4 minúty","tablet so zvukom"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"pocuvanie", text:"Najprv povedz po anglicky, čo vidíš. Potom ťukni na obrázok a skontroluj sa.",
     slova:[["✏️","pencil"],["📕","book"],["🎒","bag"],["🔴","red"],["🔵","blue"],["🟡","yellow"],["3️⃣","three"],["5️⃣","five"]]},
    {typ:"hadanka", text:"I am in your bag. You draw and write with me. What am I?", napoveda:"Som v tvojej taške. Kreslíš a píšeš mnou.", odpoved:"Pencil – ceruzka ✏️"},
    {typ:"spolu", text:"Krátke Teacher says: rodič dáva pokyny, ale platia len vtedy, keď sa začínajú slovami „Teacher says“. „Teacher says: stand up.“ „Teacher says: touch your nose.“ „Jump!“ Pri poslednom sa neskáče, lebo chýba Teacher says. Kto sa pomýli, stáva sa učiteľom. Na koniec skúste pokyn s farbou: „Teacher says: touch something red.“"},
    {typ:"rozhovor", zacni:"„Poďme si zopakovať angličtinu. Uvidíme, čo si ešte pamätáš.“",
     otazky:["Čo z toho ti išlo najľahšie?","Na ktoré slovo si si nevedel hneď spomenúť? Čo ti pomohlo?","Ktoré anglické slovo by si chcel naučiť mňa? Vyskúšaj ma."],
     preteba:"Opakovanie po niekoľkých týždňoch pomáha, aby sa slová nestratili. Ak si dieťa slovo nespomenie, nechajte ho pár sekúnd rozmýšľať a až potom pustite slovo z tabletu. Zabudnúť a znova si spomenúť patrí k učeniu."}
  ]},

/* ---------- 26. 11. 2026 (štvrtok) ---------- */
{ id:"mat-schody-7", datum:"2026-11-26", predmet:"MAT", obr:"🪜", kod:"MAT-CO-3",
  nazov:"Do vrecka: schody hore a dole",
  uvod:"Hra na schodoch alebo na dlaždiciach, bez pomôcok a bez tabletu. Krok hore je plus, krok dole je mínus. Dieťa zistí výsledok tak, že naozaj kráča, a potom ho povie ako príklad.",
  meta:["dieťa s rodičom","2 minúty","schody alebo dlaždice"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „znalosť a používanie statických a dynamických modelov sčítania a odčítania“",
  bloky:[
    {typ:"spolu", text:"Spodný schod je nula. Rodič povie: „Vyjdi o 3 schody hore.“ Dieťa ide, nahlas počíta a povie, kde stojí. Potom: „O 2 hore.“ „O 1 dole.“ Po každom pokyne dieťa povie celý príklad, napríklad „3 a 2 je 5“. Najvyššie sa ide na schod 7. Bez schodov stačia dlaždice alebo kroky po chodbe."},
    {typ:"hadanka", text:"Stojím na piatom schode. Zídem o dva schody dole. Na ktorom schode stojím teraz?", odpoved:"Na treťom (5 − 2 = 3)"},
    {typ:"rozhovor", zacni:"„Ja stojím na nule. Keď vyjdem 4 schody, kde budem?“",
     otazky:["Stojíš na schode 2 a vyjdeš o jeden vyššie. Kde si?","Stojíš na schode 7 a zídeš o tri dole. Kde si? Ako si to vedel?","Ako sa dostaneš zo schodu 3 na schod 7? Koľko schodov musíš vyjsť?"],
     preteba:"Schody sú ten istý číselný rad ako v pondelok, len sa po ňom naozaj chodí. Tretia otázka je skrytý príklad 3 + ? = 7, dieťa môže schody prejsť a spočítať. Vonku sa dá hrať s krokmi po dlaždiciach."}
  ]},

{ id:"anj-what-is-it-farm", datum:"2026-11-26", predmet:"ANJ", obr:"🐔", kod:"ANJ-IN-1", slovnik:"u3",
  nazov:"What is it? It's a hen!",
  uvod:"Mini rozhovor so zvieratkami z farmy: rodič sa pýta „What is it?“ a dieťa odpovedá „It's a hen.“ Vzorové vety si najprv vypočujete na tablete. Potom hra Kto je za chrbtom.",
  meta:["spolu s rodičom","4 minúty","tablet so zvukom, hračky alebo obrázky zvieratiek"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Porozumieť krátkym, veľmi jednoduchým otázkam a vetám za predpokladu, že sú povedané pomaly a zreteľne a sú sprevádzané vizuálnymi prostriedkami alebo gestami.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si otázku a odpovede. Opakuj po tablete.",
     slova:[["❓","What is it?"],["🐔","It's a hen."],["🦆","It's a duck."],["🐴","It's a horse."],["🐄","Is it a cow? Yes, it is."]]},
    {typ:"rozhovor", zacni:"„Look! What is it?“ Ukážte na hračku alebo obrázok zvieratka.",
     otazky:["What is it? Dieťa odpovie jedným slovom, napríklad „Cow.“","What is it? Dieťa odpovie celou vetou, napríklad „It's a pig.“","Is it a sheep? Dieťa odpovie „Yes“ alebo „No, it's a duck.“"],
     preteba:"Stačí, keď dieťa odpovie jedným slovom, celá veta je bonus. Rodič nemusí vedieť anglicky: vety si vypočujte na tablete a opakujte ich. Chyby neopravujte, len správne slovo zopakujte sami: „Yes, a duck.“"},
    {typ:"spolu", text:"Hra Kto je za chrbtom: rodič schová za chrbát hračku alebo obrázok zvieratka a ukáže len kúsok, napríklad nohu alebo chvost. Pýta sa: „What is it?“ Dieťa háda po anglicky. Potom schováva dieťa a pýta sa ono."}
  ]},

/* ---------- 25. 11. 2026 (streda) ---------- */
{ id:"mat-autobus-7", datum:"2026-11-25", predmet:"MAT", obr:"🚌", kod:"MAT-CO-3",
  nazov:"Autobus do siedmich: kto pristúpi a kto vystúpi",
  uvod:"V autobuse je 7 miest. Na zastávke niekto pristúpi, niekto vystúpi a dieťa ráta, koľko cestujúcich je vnútri. Na tablete kocky odskakujú nabok, doma sa hráte na autobus s plyšákmi.",
  meta:["dieťa samo aj s rodičom","8 minút","tablet, 7 plyšákov alebo figúrok, krabica"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „znalosť a používanie statických a dynamických modelov sčítania a odčítania“",
  bloky:[
    {typ:"aktivita", text:"Koľko kociek ostane? Časť kociek odskočí nabok. Pri Výzve dieťa najprv odhadne a kocky to potom ukážu.",
     hra:{druh:"kocky", rezim:"uber", urovne:[["●","Ľahšie",{max:6}],["●●","Bežné",{max:7}],["●●●","Výzva",{max:8}]], predvolena:1, kol:4}},
    {typ:"spolu", text:"Hra na autobus: krabica je autobus so 7 miestami. Rodič je šofér a hlási zastávky: „Pristúpili traja cestujúci.“ „Vystúpili dvaja.“ Dieťa presúva plyšáky a po každej zastávke povie, koľko ich je v autobuse, a príklad, napríklad 3 + 2 = 5. Viac ako 7 sa do autobusu nezmestí. Potom je šoférom dieťa."},
    {typ:"hadanka", text:"V autobuse sedelo sedem detí. Na zastávke tri deti vystúpili a nikto nepristúpil. Koľko detí ostalo v autobuse?", odpoved:"4 deti (7 − 3 = 4)"},
    {typ:"rozhovor", zacni:"„Hádaj, koľko ľudí sa zmestí do nášho auta. A koľko do autobusu?“",
     otazky:["V autobuse sú 4 ľudia a pristúpia 3. Koľko ich je teraz?","V autobuse je 7 ľudí a vystúpi 5. Koľko ich ostane? Ako si na to prišiel?","Vymysli zastávku, po ktorej bude autobus prázdny. Koľko ľudí musí vystúpiť?"],
     preteba:"Pristúpiť znamená plus, vystúpiť znamená mínus. Keď dieťa zaváha, nech si cestujúcich ukáže na prstoch alebo ich naozaj presúva. Tretia otázka vedie k nule: ak vystúpia všetci, ostane 0, napríklad 7 − 7 = 0."}
  ]},

{ id:"sjl-vety-j", datum:"2026-11-25", predmet:"SJL", obr:"🙋", pismenka:"AMELIJO", kod:"SJL-RV-1",
  nazov:"Čítame vety s J a O: Moja mama je milá",
  uvod:"S písmenami J a O prišli malé, ale užitočné slová: ja, je, moja. Z nich sa už dajú čítať vety, ktoré niečo hovoria: Moja mama je milá. Ema má jojo. Dieťa číta samo nahlas a tablet ho skontroluje. K tomu list na celý týždeň.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Najprv prečítaj nahlas. Potom ťukni na kartičku a skontroluj sa.",
     slova:[["","je"],["","moja"],["","jojo"],["","Ola"],["","Ja jem."],["","Ema má jojo."],["","Ola je malá."],["","Moja mama je milá."]]},
    {typ:"tlac", urovne:3, text:"List na celý týždeň: písmená J a O, slabiky a slová, vety so slovom je, sedí veta k obrázku. Výzva: škriatok mení písmená, tajné slová a skladanie viet.", subor:"sjl-vety-j.pdf"},
    {typ:"spolu", text:"Hra „Kto je to?“: napíšte veľkými tlačenými písmenami na papieriky slová Ema, Ola, moja, mama, je, malá, milá, a. Dieťa z nich skladá vety a číta ich nahlas, napríklad „Ema je milá.“ Potom ukážte na niekoho z rodiny alebo na plyšáka a dieťa o ňom povie vetu so slovom je."}
  ]},

{ id:"anj-farm-chant", datum:"2026-11-25", predmet:"ANJ", obr:"🐑", kod:"ANJ-RE-3", slovnik:"u3",
  nazov:"Farm chant: Cow, cow, brown cow",
  uvod:"Krátka riekanka o zvieratkách z farmy a ich farbách. Dieťa ju počúva po riadkoch, opakuje a pri každom zvieratku ho napodobní pohybom. Na konci vymení farbu a vznikne nová sloha.",
  meta:["spolu s rodičom","4 minúty","tablet so zvukom"],
  stdn:"ŠVP ANJ, Ústny prejav: „Reprodukovať krátku riekanku/pieseň.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si riekanku po riadkoch a opakuj. Pri každom zvieratku sprav pohyb.",
     slova:[["🐄","Cow, cow, brown cow."],["🐷","Pig, pig, pink pig."],["🐑","Sheep, sheep, white sheep."],["🚜","On the farm, on the farm."]]},
    {typ:"hadanka", text:"Which animal is white? Cow, pig or sheep?", napoveda:"Ktoré zvieratko z riekanky je biele?", odpoved:"Sheep – ovca 🐑"},
    {typ:"spolu", text:"Najprv riekanku spolu vytlieskajte: jeden tlesk na každé slovo. Potom ku každému zvieratku vymyslite pohyb: krava pomaly kráča, prasiatko sa kolíše, ovečka poskakuje. Rodič povie len zvieratko po anglicky a dieťa ukáže pohyb. Na koniec dieťa vymení farbu, napríklad „Cow, cow, black cow“, a zarecituje celú riekanku samo."}
  ]},

/* ---------- 24. 11. 2026 (utorok) ---------- */
{ id:"anj-farm-colours", datum:"2026-11-24", predmet:"ANJ", obr:"🐄", kod:"ANJ-RE-2", slovnik:"u3",
  nazov:"On the farm: a pink pig, a white sheep",
  uvod:"Farby už dieťa pozná, teraz k nim pribudnú zvieratká z farmy: cow, pig, sheep, duck, horse, hen. Najprv počúvanie na tablete, potom dve hádanky a hra s hračkami. Tlačidlo Slovník otvorí lekciu Zvieratá na farme.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom, hračky alebo obrázky zvieratiek"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si slovíčka. Opakuj po tablete a ukáž na obrázok.",
     slova:[["🐄","cow"],["🐷","pig"],["🐑","sheep"],["🦆","duck"],["🐴","horse"],["🐔","hen"],["🐷","A pink pig."],["🐑","A white sheep."]]},
    {typ:"hadanka", text:"I am pink. I live on a farm. What am I?", napoveda:"Som ružové. Bývam na farme.", odpoved:"Pig – prasiatko 🐷"},
    {typ:"hadanka", text:"I am big and brown. I live on a farm. Children ride on me. What am I?", napoveda:"Som veľký a hnedý. Bývam na farme. Deti na mne jazdia.", odpoved:"Horse – kôň 🐴"},
    {typ:"spolu", text:"Postavte farmu z hračiek alebo nakreslite zvieratká na papieriky. Rodič povie: „Show me the pig.“ Dieťa ukáže. Potom rodič ukáže na zvieratko a spýta sa: „What is it?“ Dieťa odpovie jedným slovom. Na koniec dieťa pridá farbu: „A pink pig.“ „A brown horse.“ Ak rodič anglicky nevie, stačí pustiť slovíčko z tabletu."}
  ]},

{ id:"sjl-pismenka-o", datum:"2026-11-24", predmet:"SJL", obr:"🧩", pismenka:"AMELIJO:spoj", kod:"SJL-RV-1",
  nazov:"Písmenkové kocky: skladáme slová s O",
  uvod:"Dnes hlavne hra. Tlačidlo v karte otvorí Písmenkové kocky nastavené na písmená A, M, E, L, I, J a nové O. Dieťa spája kocky so slabikami do slov a tri slová si potom zapíše na papier.",
  meta:["dieťa samo","5 minút","tablet so zvukom, papier"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Na rozcvičku prečítaj slabiky a slová nahlas. Potom ťukni a skontroluj sa.",
     slova:[["","mo"],["","lo"],["","jo"],["","moja"],["","molo"],["","jojo"]]},
    {typ:"spolu", text:"Po hre dieťa napíše veľkými tlačenými písmenami na papier tri slová, ktoré v hre zložilo, a prečíta vám ich. Pri každom slove spolu vytlieskajte slabiky. Ak je spájanie slabík ešte pomalé, nevadí: stačí päť minút denne a ide to samo."},
    {typ:"tlac", nadpis:"Píšeme", text:"Opakovanie z minulého týždňa: písané j a J na jednej strane. Najprv obťahovanie sivých písmen podľa šípky, potom bodky, potom samo, na konci slabiky a slová.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-j.pdf"}
  ]},

/* ---------- 23. 11. 2026 (pondelok) ---------- */
{ id:"mat-ciselny-rad-7", datum:"2026-11-23", predmet:"MAT", obr:"🐸", kod:"MAT-CO-2",
  nazov:"Číselný rad od 0 do 7: žabka skáče po kameňoch",
  uvod:"Čísla stoja v rade ako kamene cez potok: 0, 1, 2 a ďalej až po 7. Žabka skáče dopredu a dozadu a dieťa hľadá, kto stojí pred číslom a kto za ním. Na zemi si spravíte vlastný rad z papierov. K tomu list na celý týždeň.",
  meta:["dieťa s rodičom","8 minút","8 papierov, fixka"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"spolu", text:"Skákacia os: napíšte na 8 papierov čísla 0 až 7 a položte ich na zem do radu ako kamene cez potok. Dieťa je žabka a stojí na nule. Dávajte pokyny: „Skoč na tri.“ „Skoč o dva dopredu.“ „Skoč o jeden dozadu.“ Po každom skoku dieťa nahlas povie, kde stojí. Potom sa vymeňte a žabkou ste vy."},
    {typ:"hadanka", text:"V rade stojím hneď za šestkou. Kto som?", odpoved:"Sedmička 7"},
    {typ:"hadanka", text:"Stojím v rade úplne na začiatku, ešte pred jednotkou. Keď ma máš, nemáš nič. Kto som?", odpoved:"Nula 0"},
    {typ:"tlac", urovne:3, text:"List na celý týždeň: číselný rad od 0 do 7, susedia čísel, sčítanie a odčítanie do 7, štyri príklady k jednému obrázku. Výzva: pyramída, tajné znamienko, chyba v rade a pravda alebo nie.", subor:"mat-ciselny-rad-7.pdf"},
    {typ:"rozhovor", zacni:"„Ja poviem číslo a ty povieš, kto stojí hneď za ním. Tri!“",
     otazky:["Ktoré číslo ide hneď za trojkou? A za päťkou?","Ktoré číslo stojí pred sedmičkou? A pred jednotkou?","Je nula v rade pred jednotkou, alebo za ňou? Prečo tam patrí?"],
     preteba:"V škole sa hovorí číselný rad, čísla pred a za sú susedia. Číslo za je vždy o jeden väčšie, číslo pred o jeden menšie. Ak dieťa váha, nech si rad povie od nuly nahlas a ukazuje na prstoch. Odpočítavanie dozadu od 7 je dobrá rozcvička pred odčítaním."}
  ]},

{ id:"sjl-o-zaciatok", datum:"2026-11-23", predmet:"SJL", obr:"☁️", kod:"SJL-PP-2",
  nazov:"Písmeno O: oko, oblak, opica",
  uvod:"Nové písmeno týždňa. Najprv hra pre uši: ktoré slová sa začínajú na O? Potom prvé slabiky s O na čítanie, dve hádanky a hľadanie O doma.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP SJL, Elementárne čítanie: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"aktivita", text:"Ťukni na obrázky, ktoré sa začínajú na O. Keď ťukneš, obrázok sa ozve.",
     hra:{druh:"vyber", spravne:"O", polozky:[["👁️","oko"],["☁️","oblak"],["🚗","auto"],["🐒","opica"],["🦙","lama"],["🔥","oheň"],["🦔","ježko"],["🐑","ovca"]]}},
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Prečítaj slabiku nahlas. Potom na ňu ťukni a skontroluj sa.",
     slova:[["","o"],["","mo"],["","lo"],["","jo"],["","om"],["","ol"]]},
    {typ:"hadanka", text:"Je zo skla a je v každej izbe. Cez deň ním ide dnu svetlo. Začína sa na O. Čo je to?", odpoved:"Okno"},
    {typ:"hadanka", text:"Je biely a mäkký ako vata a pláva po oblohe. Začína sa na O. Čo je to?", odpoved:"Oblak ☁️"},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané o a O na jednej strane. Najprv obťahovanie sivých písmen podľa šípky, potom bodky, potom samo. Na konci slabiky mo, lo a slová molo, malo, lom, olej. Stačí kúsok denne.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-o.pdf"},
    {typ:"rozhovor", zacni:"„Poviem slovo a ty mi povieš, či sa začína na O. Pozor, budem ťa chcieť nachytať.“",
     otazky:["Začína sa na O slovo oko? A slovo mama?","Povedz tri veci, ktoré sa začínajú na O. Môžeš sa poobzerať po izbe.","Kde počuješ O v slove lano: na začiatku, alebo na konci? A v slove oko?"],
     preteba:"V škole sa tomu hovorí prvá hláska slova. Hlásku vyslovujte krátko a čisto „o“, nie „ó“. V slove oko je O na začiatku aj na konci, to je pekný objav pre šikovné uši. Písmeno O sa píše ako krúžok, veľké aj malé vyzerá rovnako."}
  ]},


/* =========================================================
   TÝŽDEŇ 16. – 22. 11. 2026 (prvá sada podľa nového rytmu: 10 kariet,
   jeden list na predmet, opakovanie v piatok, rodinná karta na víkend).
   17. 11. je štátny sviatok, karty na utorok sú bez listu.
   Jan 9. 11. potvrdil: číslo 7, písmeno O, odčítanie do 6 (neskôr do 7).
   Jan 19. 11.: trieda bola ešte na J, karty s O (sjl-o-zaciatok, sjl-pismenka-o, sjl-vety-j) sú posunuté na 23. – 25. 11.
   ========================================================= */

/* ---------- 21. 11. 2026 (sobota, víkendová rodinná karta) ---------- */
{ id:"cap-co-chuti-vtacikom", datum:"2026-11-21", predmet:"CAP", obr:"🐦", kod:"CAP-EK-1",
  nazov:"Víkendový pokus: čo chutí vtáčikom?",
  uvod:"Tri mištičky za oknom: slnečnicové semienka, ovsené vločky a kúsky jablka. Dieťa najprv povie, čo podľa neho zmizne prvé a prečo. Cez víkend to spolu pozorujete a zapisujete čiarkami.",
  meta:["celá rodina","10 minút a potom pozorovanie","3 mištičky, semienka, vločky, jablko"],
  stdn:"ŠVP Človek a príroda, cieľ 1: „Formulovať predpoklad a zdôvodniť ho skúsenosťou.“",
  bloky:[
    {typ:"hadanka", text:"Som malý vtáčik so žltým bruškom a s čiernou čiapočkou. V zime rada prídem ku kŕmidlu. Kto som?", odpoved:"Sýkorka 🐦"},
    {typ:"spolu", text:"Dajte na parapet, balkón alebo na dvor tri mištičky: do prvej slnečnicové semienka, do druhej ovsené vločky, do tretej nakrájané jablko. Skôr než ich vyložíte, dieťa povie svoj odhad: z ktorej mištičky bude ubúdať najrýchlejšie a prečo. Odhad si zapíšte. V sobotu aj v nedeľu ráno sa päť minút potichu dívajte spoza okna. Za každého vtáčika urobte čiarku k mištičke, ku ktorej priletel. V nedeľu večer porovnajte čiarky s odhadom."},
    {typ:"rozhovor", zacni:"„Ja tipujem, že vtáčikom bude najviac chutiť jablko. Čo tipuješ ty?“",
     otazky:["Ktoré vtáčiky poznáš? Ako vyzerajú?","Prečo vtáčiky v zime hľadajú jedlo ťažšie ako v lete?","Vyšiel tvoj odhad? Čo by si nabudúce skúsil inak?"],
     preteba:"Nejde o to, kto mal pravdu, ale o postup: najprv odhad, potom pozorovanie. Vtáčikom nedávajte chlieb, slané ani korenené jedlo. Kým si mištičky nájdu, môže to trvať aj pár dní. Aj „neprišiel nikto“ je výsledok, mištičky pokojne nechajte von dlhšie."}
  ]},

/* ---------- 20. 11. 2026 (piatok, opakovanie spred 2 a 4 týždňov) ---------- */
{ id:"mat-co-uz-viem", datum:"2026-11-20", predmet:"MAT", obr:"⭐", kod:"MAT-CO-2",
  nazov:"Čo už viem? Poradie, susedia a uberanie",
  uvod:"Piatkové opakovanie bez listu: štyri krátke úlohy z toho, čo sa dieťa učilo pred dvoma a pred štyrmi týždňami. Poradie v rade, susedia čísla, uberanie a porovnávanie. Na konci dieťa samo povie, čo mu išlo najľahšie.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"aktivita", text:"Zvieratká čakajú na zmrzlinu. Prvé stojí pri stánku.",
     hra:{druh:"poradie", urovne:[["●","Ľahšie"],["●●","Bežné"],["●●●","Výzva"]], predvolena:1, kol:3}},
    {typ:"hadanka", text:"Ktoré číslo býva medzi číslami 4 a 6?", odpoved:"Číslo 5"},
    {typ:"hadanka", text:"Na tanieri boli 4 sušienky. Dve som zjedol. Koľko sušienok ostalo na tanieri?", odpoved:"2 sušienky 🍪 (4 mínus 2 sú 2)"},
    {typ:"hadanka", text:"Ema má 3 jablká a Emil má 5 jabĺk. Kto má viac? A o koľko?", odpoved:"Emil, o 2 jablká viac 🍎"},
    {typ:"rozhovor", zacni:"„Tieto úlohy si robil už pred pár týždňami. Som zvedavý, čo si z nich pamätáš.“",
     otazky:["Čo z toho ti išlo najľahšie?","Pri čom si musel najviac rozmýšľať? Čo ti pomohlo?","Vymysli pre mňa jednu úlohu na uberanie. Ja ju vypočítam a ty ma skontroluješ."],
     preteba:"Opakovanie s odstupom pár týždňov pomáha pamäti viac ako opakovanie hneď na druhý deň. Ak si dieťa niečo nepamätá, vráťte sa k tomu spolu na prstoch alebo s gombíkmi, bez hodnotenia."}
  ]},

/* ---------- 19. 11. 2026 (štvrtok, dve karty do vrecka) ---------- */
{ id:"mat-pribehy-7", datum:"2026-11-19", predmet:"MAT", obr:"🚌", kod:"MAT-CO-5",
  nazov:"Do vrecka: príbehy s číslom 7",
  uvod:"Karta na cestu zo školy alebo do obchodu, bez tabletu a bez papiera. Tri krátke príbehy s číslami do 7, ktoré dieťa vypočíta spamäti alebo na prstoch. Potom vymyslí jeden príbeh pre vás.",
  meta:["spolu s rodičom","2 minúty","bez pomôcok"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „analyzovanie a navrhovanie metód riešenia jednoduchých slovných úloh na sčítanie a odčítanie – zväčšenie/zmenšenie čísla o niekoľko jednotiek“",
  bloky:[
    {typ:"hadanka", text:"V autobuse sedelo 5 detí. Na zastávke pristúpili ešte dve. Koľko detí sedí v autobuse?", odpoved:"7 detí 🚌 (5 a 2 je 7)"},
    {typ:"hadanka", text:"Na plote sedelo 7 vrabcov. Tri odleteli. Koľko vrabcov ostalo na plote?", odpoved:"4 vrabce 🐦 (7 mínus 3 sú 4)"},
    {typ:"hadanka", text:"Pred domom je 7 schodov. Ježko Bodliak už vyšiel 6 schodov. Koľko schodov mu ešte chýba?", odpoved:"1 schod (6 a 1 je 7)"},
    {typ:"rozhovor", zacni:"„Poviem ti krátky príbeh s číslami a ty ho vyriešiš. Potom vymyslíš jeden ty pre mňa.“",
     otazky:["Mal som 6 orieškov a jeden som našiel. Koľko ich mám?","Mám 7 cukríkov a chcem ti dať 2. Koľko mi ostane?","Vymysli príbeh, v ktorom vyjde číslo 7. Ja ho vypočítam."],
     preteba:"Čítajte hádanky z telefónu alebo si príbehy vymýšľajte sami podľa toho, čo vidíte cestou (autá, schody, vtáky). Dieťa môže počítať na prstoch. Občas sa schválne pomýľte a nechajte sa opraviť."}
  ]},

{ id:"anj-i-spy-colours", datum:"2026-11-19", predmet:"ANJ", obr:"🔎", kod:"ANJ-RE-2", slovnik:"u2",
  nazov:"Do vrecka: I spy something red",
  uvod:"Hra na dve minúty kdekoľvek: v aute, v čakárni, cestou zo školy. Jeden povie po anglicky farbu veci, ktorú vidí, druhý háda, ktorá vec to je. Stačia názvy farieb, hádať sa dá aj po slovensky.",
  meta:["spolu s rodičom","2 minúty","bez pomôcok"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"spolu", text:"Rozhliadnite sa a jeden z vás povie: „I spy something red.“ (Vidím niečo červené.) Druhý ukazuje na červené veci a háda: „Auto? Bunda?“ Odpovedajte „Yes!“ alebo „No.“ Kto uhádne, vyberá ďalšiu farbu. Začnite s farbami red, blue, green a yellow, potom pridajte orange, purple, black, white, pink a brown. Keď si dieťa na farbu nespomenie, povie ju po slovensky a vy mu pomôžete."},
    {typ:"pocuvanie", text:"Ak si nie ste istí výslovnosťou, vypočujte si vety vopred doma.",
     slova:[["🔎","I spy something red."],["🔴","Is it red?"],["👍","Yes!"],["👎","No."]]}
  ]},

/* ---------- 18. 11. 2026 (streda) ---------- */
{ id:"mat-odcitame-6", datum:"2026-11-18", predmet:"MAT", obr:"🍓", kod:"MAT-CO-3",
  nazov:"Ježko zjedol jahody: odčítame do 6",
  uvod:"Odčítanie je uberanie: niečo bolo, časť zmizla, koľko ostalo? Na tablete ježko Bodliak zje pár jahôd z taniera a dieťa dopočíta zvyšok. Potom to isté s gombíkmi a s príkladom na papieri.",
  meta:["dieťa samo aj s rodičom","7 minút","tablet, 6 gombíkov, papier"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „znalosť a používanie statických a dynamických modelov sčítania a odčítania“",
  bloky:[
    {typ:"aktivita", text:"Koľko jahôd zostalo na tanieri? Hra je nastavená na odčítanie do 6, sčítanie je pri nižších úrovniach.",
     hra:{druh:"sucet", urovne:[["●","Plus do 4"],["●●","Plus do 6"],["●●●","Mínus do 6"]], predvolena:2, kol:4}},
    {typ:"spolu", text:"Hra „Zober a schovaj“: položte na stôl 6 gombíkov. Dieťa zavrie oči a vy zoberiete niekoľko gombíkov do dlane. Dieťa povie, koľko ste zobrali a koľko ostalo, a zapíše to ako príklad, napríklad 6 − 2 = 4. Potom sa vymeňte. Kto chce, skúsi to isté so siedmimi gombíkmi."},
    {typ:"rozhovor", zacni:"„Mal som 6 keksov a 2 som zjedol. Ako zistíš, koľko mi ostalo?“",
     otazky:["Mám 5 hrozienok a jedno zjem. Koľko mi ostane?","Mám 6 ceruziek a 4 požičiam. Koľko mi ostane? Ako si to zistil?","Vymysli príbeh k príkladu 6 − 3. Čo sa v ňom stane?"],
     preteba:"V škole sa tomu hovorí odčítanie a znak mínus. Pomáha ukázať to naozaj: zobrať, zakryť, odjesť. Kto už vie, môže počítať od väčšieho čísla dozadu: šesť, päť, štyri. Počítanie na prstoch je v poriadku."}
  ]},
/* ---------- 17. 11. 2026 (utorok, štátny sviatok) ---------- */
{ id:"anj-favourite-colour", datum:"2026-11-17", predmet:"ANJ", obr:"🌈", kod:"ANJ-IN-2", slovnik:"u2",
  nazov:"What's your favourite colour?",
  uvod:"Plyšák sa pýta po anglicky na obľúbenú farbu a dieťa odpovedá jedným slovom: „Blue!“ Vzorové vety si najprv vypočujete na tablete, potom sa plyšák pýta celej rodiny.",
  meta:["spolu s rodičom","4 minúty","tablet so zvukom, plyšák"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Porozumieť krátkym, veľmi jednoduchým otázkam a vetám za predpokladu, že sú povedané pomaly a zreteľne a sú sprevádzané vizuálnymi prostriedkami alebo gestami.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si otázku a odpovede. Opakuj po tablete.",
     slova:[["🌈","What's your favourite colour?"],["🔵","Blue!"],["🔴","My favourite colour is red."],["🎨","What colour is it?"],["🟢","It's green."]]},
    {typ:"spolu", text:"Vezmite plyšáka. Plyšák sa vaším hlasom pýta dieťaťa: „What's your favourite colour?“ Dieťa odpovie jedným slovom a ukáže doma jednu vec tej farby. Potom sa úlohy vymenia: dieťa s plyšákom obíde rodinu a každého sa spýta. Na konci plyšák ukazuje na veci a pýta sa: „What colour is it?“"},
    {typ:"hadanka", text:"I am a colour. The sun is this colour. A banana is this colour. What colour am I?", napoveda:"Som farba. Takú farbu má slnko aj banán.", odpoved:"Yellow – žltá 🟡"}
  ]},

/* ---------- 16. 11. 2026 (pondelok) ---------- */
{ id:"mat-7", datum:"2026-11-16", predmet:"MAT", obr:"🌈", kod:"MAT-CO-1",
  nazov:"Sedem: číslo, ktoré má každý týždeň",
  uvod:"Týždeň má 7 dní a dúha 7 farieb. Dieťa počíta kocky do sedem na tablete, potom doma loví sedmičky a zisťuje, ktoré čísla bývajú hneď vedľa. K tomu list na celý týždeň.",
  meta:["dieťa samo aj s rodičom","8 minút","tablet, drobnosti z domu"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"aktivita", text:"Koľko kociek je v rámiku? Dieťa napíše číslo, žltý otáznik ukáže možnosti. Pri Výzve dieťa vidí číslo a kocky postaví samo.",
     hra:{druh:"kocky", rezim:"kolko", urovne:[["●","Ľahšie",{max:6}],["●●","Bežné",{max:7}],["●●●","Výzva",{max:7}]], predvolena:1, kol:4}},
    {typ:"spolu", text:"Lov na sedmičku: nájdite doma sedem rovnakých vecí (lyžičky, kocky, ponožky) a uložte ich do radu. Dieťa ich spočíta a potom ich rozdelí na dve kôpky. Povedzte spolu dni v týždni a pri každom vystrite jeden prst. Na konci má byť vystretých sedem prstov."},
    {typ:"tlac", urovne:3, text:"List na celý týždeň: písanie sedmičky, koľko je, číselný rad, odčítanie do 6 a do 7, rozklad sedmičky. Výzva: všetky rozklady, myslené číslo a tri sčítance.", subor:"mat-7.pdf"},
    {typ:"rozhovor", zacni:"„Vieš, že týždeň má presne 7 dní? Skúsme ich spolu spočítať na prstoch.“",
     otazky:["Ukáž mi 7 prstov. Koľko ich je na jednej ruke a koľko na druhej?","Ktoré číslo je hneď pred sedmičkou a ktoré hneď za ňou?","Dnes je pondelok. Koľko dní ešte príde do konca týždňa?"],
     preteba:"Pri čísle 7 pomáha predstava „päť a dva“: celá ruka a dva prsty. Tretia otázka má odpoveď 6, lebo pondelok už beží. Nechajte dieťa, nech si dni vymenuje a počíta na prstoch."}
  ]},

/* ---------- 13. 11. 2026 (piatok) ---------- */
{ id:"sjl-co-uz-viem", datum:"2026-11-13", predmet:"SJL", obr:"⭐", pismenka:"AMELIJ", kod:"SJL-RV-1",
  nazov:"Čo už viem? Slová, slabiky a hádanky",
  uvod:"Týždenné opakovanie: dieťa si prečíta pár starších slov a slabík, potom hádá, čo je to, podľa písmena, na ktoré sa slovo začína. Na konci samo povie, čo mu išlo najlepšie.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Najprv prečítaj slabiku alebo slovo nahlas. Potom naň ťukni a skontroluj sa.",
     slova:[["","mi"],["","lá"],["","mama"],["","Ela"],["","lama"],["","malé"],["","Emil"],["","ale"]]},
    {typ:"hadanka", text:"Je to zviera s dlhým chvostom. Rada sa schováva v diere a rada jedáva syr. Začína sa na M. Čo je to?", odpoved:"Myš 🐭"},
    {typ:"hadanka", text:"Je to chlpaté zviera s dlhým krkom. Žije vysoko v horách. Začína sa na L. Čo je to?", odpoved:"Lama 🦙"},
    {typ:"hadanka", text:"Má štyri kolesá a vozí ľudí. Začína sa na A. Čo je to?", odpoved:"Auto 🚗"},
    {typ:"tlac", urovne:3, text:"Zhrnutie všetkých písmen: zmiešané úlohy, tajné slová a obrázok bez písmena A. Dole sa dieťa samo ohodnotí. Výzva: ťažšie tajné slová a nájdenie chyby.", subor:"sjl-co-uz-viem.pdf"},
    {typ:"rozhovor", zacni:"„Tento týždeň sme sa naučili veľa nových vecí. Povedz mi, čo ti išlo najlepšie.“",
     otazky:["Čo z toho ti išlo najľahšie?","Čo si musel ešte skúsiť viackrát? Čo ti pomohlo?","Čo by si chcel ešte trénovať? Vymysli si na to vlastnú úlohu."],
     preteba:"Nejde o známku. Dieťa samo povie, čo mu ide. Ak povie „neviem“, pripomeňte jednu vec, ktorá sa mu tento týždeň podarila."}
  ]},

{ id:"mat-rozklad-6", datum:"2026-11-13", predmet:"MAT", obr:"🌰", kod:"MAT-CO-4",
  nazov:"Šesť orieškov pod hrnčekom: rozklad čísla 6",
  uvod:"Šestka sa dá rozložiť na dve časti rôznymi spôsobmi: 1 a 5, 2 a 4, 3 a 3. Veverička schová časť orieškov do vrecúška a dieťa háda, koľko ich tam je. Potom si to skúsite s hrnčekom.",
  meta:["dieťa samo aj s rodičom","8 minút","tablet, hrnček, 6 gombíkov"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „modelovanie a využívanie rôznych rozkladov čísel“",
  bloky:[
    {typ:"aktivita", text:"Veverička si schovala oriešky do vrecúška.",
     hra:{druh:"rozklad", urovne:[["●","Ľahšie",5],["●●","Bežné",6],["●●●","Výzva",10]], predvolena:1, kol:3}},
    {typ:"spolu", text:"Hra „Pod hrnčekom“: vezmite 6 gombíkov. Dieťa zavrie oči a vy časť gombíkov skryjete pod hrnček. Dieťa otvorí oči, spočíta tie, ktoré vidí, a povie, koľko je ich pod hrnčekom. Potom hrnček zodvihnite a skontrolujte spolu. Vymeňte sa."},
    {typ:"tlac", urovne:3, text:"Číslo 6 na dve časti: domino, jablká na tanieroch, domčeky a spájanie dvojíc. Výzva: tri časti, všetky rozklady a chyták.", subor:"mat-rozklad-6.pdf"},
    {typ:"rozhovor", zacni:"„Mám 6 jahôd a chcem ich rozdeliť na dva taniere. Ako to môžem urobiť?“",
     otazky:["Na prvý tanier dáme 2 jahody. Koľko dáme na druhý?","Nájdeš aj iný spôsob, ako rozdeliť 6 jahôd na dva taniere? A ešte iný?","Je 4 a 2 to isté ako 2 a 4? Ako by si to vysvetlil plyšákovi?"],
     preteba:"V škole sa tomu hovorí rozklad čísla. Obe časti spolu dajú vždy celé číslo a poradie častí nevadí."}
  ]},

{ id:"anj-chant-colours", datum:"2026-11-13", predmet:"ANJ", obr:"🎨", kod:"ANJ-RE-3", slovnik:"u2",
  nazov:"Red, red, red: riekanka o farbách",
  uvod:"Krátka riekanka o farbách, ktorú sa dá tlieskať ako rytmus. Dieťa opakuje po tablete riadok po riadku a potom vymení jednu farbu za inú.",
  meta:["dieťa samo aj s rodičom","3 minúty","tablet so zvukom"],
  stdn:"ŠVP ANJ, Ústny prejav: „Reprodukovať krátku riekanku/pieseň.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si riekanku riadok po riadku a opakuj po tablete.",
     slova:[["🔴","Red, red, red."],["🎒","My bag is red."],["🟢","Green, green, green."],["✏️","My pencil is green."]]},
    {typ:"spolu", text:"Zatlieskajte rytmus riekanky: pri „Red, red, red“ trikrát tlesknite. Rodič tlieska rytmus a dieťa ho zopakuje (ozvena rytmu). Potom vymeňte jednu farbu: „Blue, blue, blue. My bag is blue.“ Dieťa povie, ktorú vec z izby chce do riekanky pridať."}
  ]},

/* ---------- 12. 11. 2026 (štvrtok) ---------- */
{ id:"sjl-vety-mama", datum:"2026-11-12", predmet:"SJL", obr:"👩", kod:"SJL-RV-1",
  nazov:"Čítame spojenia a vety: malá lama, Mama má Emila",
  uvod:"Z písmen M, A, E, L, I sa dajú čítať už aj spojenia a prvé krátke vety. Dieťa ich najprv prečíta samo nahlas, potom ťukne a tablet mu ich prečíta, aby sa skontrolovalo.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Najprv prečítaj nahlas. Potom ťukni na kartičku a skontroluj sa.",
     slova:[["","malá lama"],["","milá mama"],["","Ema a mama"],["","Emil a Ela"],["","Mama má Emila."],["","Mama mala Emila."]]},
    {typ:"tlac", urovne:3, text:"Spojenia a vety z písmen M, A, E, L, I: čítaj, nájdi slovo, ktoré nepatrí, zmeň písmeno, pravda alebo nepravda podľa obrázka. Výzva: obrátené slová a skladanie viet.", subor:"sjl-vety-mama.pdf"},
    {typ:"spolu", text:"Lov slov: nájdite doma 5 vecí, ktoré sa začínajú na M alebo na L (napríklad mačka, lyžica, mydlo), a zapíšte ich čiarkami. Potom napíšte spolu veľkými tlačenými písmenami na papierik jedno spojenie, napríklad „malá lama“. Dieťa ho prečíta a nakreslí k nemu obrázok."}
  ]},

{ id:"mat-ciarky", datum:"2026-11-12", predmet:"MAT", obr:"📊", kod:"MAT-ZV-2",
  nazov:"Čiarky a tabuľka: čoho je najviac?",
  uvod:"Čiarky sú najstarší spôsob počítania: za každú vec jedna čiarka a piata sa napíše naprieč cez štyri. Dieťa zapisuje čiarkami, čo vidí z okna alebo doma, a potom zisťuje, čoho je najviac.",
  meta:["spolu s rodičom","10 minút","papier, ceruzka, okno"],
  stdn:"ŠVP MAT, Závislosti, vzťahy a práca s údajmi: „zber, triedenie, usporiadanie a zaznamenávanie údajov graficky – tabuľka, graf, diagram, piktogram, početnosti vyjadrené sčítacími čiarkami a numericky“",
  bloky:[
    {typ:"spolu", text:"Tri minúty sa dívajte z okna alebo z auta a čiarkami zapisujte autá podľa farby (biele, červené, iné). Dieťa zapisuje, vy ukazujete. Piatu čiarku napíšte naprieč cez štyri. Na konci sa spýtajte: Akých áut bolo najviac?"},
    {typ:"spolu", text:"Lov doma: nájdite vo všetkých izbách okná, dvere a stoličky. Každú nájdenú vec zapíšte čiarkou do tabuľky na papieri. Na konci: čoho je najviac a čoho najmenej?"},
    {typ:"tlac", urovne:3, text:"Spočítaj obrázky, zapíš ich čiarkami a vyfarbi stĺpce. Výzva: obrázky, ktoré znamenajú dva kusy, hod kockou a chyták s chybou v zápise.", subor:"mat-ciarky.pdf"}
  ]},

{ id:"anj-hello-this", datum:"2026-11-12", predmet:"ANJ", obr:"✏️", kod:"ANJ-IN-2", slovnik:"u1",
  nazov:"What's this? It's a pencil",
  uvod:"Rodič s plyšákom ukazuje na vec a pýta sa po anglicky: „What's this?“ Dieťa odpovedá aspoň jedným slovom. Vzorové vety si najprv vypočujete na tablete.",
  meta:["spolu s rodičom","5 minút","plyšák, školské veci"],
  stdn:"ŠVP ANJ, Ústny prejav: „Na niečo ukázať a opýtať sa, čo to je.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni a vypočuj si otázku a odpoveď.",
     slova:[["👋","Hello"],["❓","What's this?"],["✏️","It's a pencil"],["📏","It's a ruler"]]},
    {typ:"rozhovor", zacni:"„Hello! (plyšák pozdraví) Pozri, čo mám v tašičke. What's this?“",
     otazky:["Hello! Pozdrav plyšáka po anglicky.","What's this? Ukáž na ceruzku. Povieš po anglicky, čo to je?","What colour is it? Povedz farbu a ukáž na vec."],
     preteba:"Stačí jedno slovo, nemusí to byť celá veta. Chyby neopravuj, len zopakuj správne."}
  ]},

/* ---------- 11. 11. 2026 (streda) ---------- */
{ id:"sjl-slabiky-dlhe", datum:"2026-11-11", predmet:"SJL", obr:"🦙", kod:"SJL-PP-2",
  nazov:"Krátke a dlhé slabiky: ma – má, li – lí",
  uvod:"Hlas povie slabiku, napríklad „ma“ alebo „má“, a dieťa ťukne na tú správnu. Dlhá slabika trvá dlhšie a má dĺžeň. Slabiky môžete čítať aj vy sami (prepínač „Kto číta: Rodič“).",
  meta:["dieťa samo","2 minúty","tablet so zvukom"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"aktivita", text:"Počúvaj a ťukni na slabiku, ktorú počuješ.",
     hra:{druh:"slabiky", urovne:[["●","Ľahšie"],["●●","Bežné"],["●●●","Výzva"]], predvolena:1, kol:5, rodic:true}},
    {typ:"tlac", urovne:3, text:"Krátke a dlhé slabiky: spájanie slabík, slová z dvoch slabík a prvá krížovka z lama, mama a Ema. Výzva: rýchle čítanie a vzory.", subor:"sjl-slabiky-dlhe.pdf"},
    {typ:"rozhovor", zacni:"„Povedz po slabikách slovo ma-ma. Počuješ, ktorá slabika je dlhšia?“",
     otazky:["Počuješ rozdiel medzi ma a má? Zahraj ho tleskaním: krátky a dlhý tlesk.","V slove lama sú dve slabiky. Ktorá je kratšia a ktorá dlhšia?","Vymysli slovo s dlhou slabikou. Ja uhádnem, kde je dlhá."],
     preteba:"Dĺžeň je čiarka nad samohláskou (á). Dlhú slabiku vyslovte natiahnuto („máá“). V šlabikári sú krátke a dlhé slabiky zvlášť."}
  ]},

{ id:"mat-skaceme-6", datum:"2027-01-11", predmet:"MAT", obr:"🐰", kod:"MAT-CO-3",
  nazov:"Zajko skáče po číselnej osi do 6",
  uvod:"Sčítanie je skok doprava, odčítanie skok doľava. Dieťa najprv sčíta jahody na tablete a potom skáče po číslach 0 až 6 na zemi ako zajko po číselnej osi.",
  meta:["dieťa samo aj s rodičom","10 minút","tablet, papiere s číslami"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „znalosť a používanie statických a dynamických modelov sčítania a odčítania“",
  bloky:[
    {typ:"aktivita", text:"Koľko jahôd je spolu?",
     hra:{druh:"sucet", urovne:[["●","Ľahšie"],["●●","Bežné"],["●●●","Výzva"]], predvolena:1, kol:4}},
    {typ:"spolu", text:"Skákacia os: na zem položte papiere s číslami 0 až 6 v rade. Dieťa stojí na dvojke a skočí o tri dopredu. Na ktorom čísle pristane? Potom skočí o dva dozadu. Spolu povedzte, ako sa to zapíše: dva plus tri je päť. Potom vymeňte úlohy: dieťa zadáva, kam skáčete vy."},
    {typ:"tlac", urovne:3, text:"Zajko skáče po číselnej osi: oblúky, nakresli skok a koľko skokov chýba. Výzva: dva skoky za sebou, všetky cesty z 0 na 6 a chyták o skoku dozadu.", subor:"mat-skaceme-6.pdf"}
  ]},

{ id:"anj-teacher-says", datum:"2026-11-11", predmet:"ANJ", obr:"🤸", kod:"ANJ-RE-1",
  nazov:"Teacher says: jump, turn around, touch your nose",
  uvod:"Nové anglické pokyny s pohybom. Dieťa ich najprv počuje na tablete a potom ich robí. Hra „Teacher says“ platí len vtedy, keď pred pokynom zaznie „Teacher says“.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP ANJ, cieľ pre 1. cyklus: „Rozumieť krátkym inštrukciám.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni na obrázok, vypočuj si pokyn a urob ho!",
     slova:[["🦘","jump"],["🔄","turn around"],["👃","touch your nose"],["🚪","point to the door"],["🙋","hands up"],["👋","wave"]]},
    {typ:"spolu", text:"Hra „Teacher says“: rodič dáva pokyny po anglicky a dieťa ich robí len vtedy, keď pred pokynom povie „Teacher says“. Kto sa pomýli, nevypadáva, ale stáva sa učiteľom. Keď to ide ľahko, dávajte dva pokyny naraz („Teacher says: stand up and clap“) alebo nech je učiteľom dieťa."}
  ]},

/* ---------- 10. 11. 2026 (utorok) ---------- */
{ id:"sjl-j-zaciatok", datum:"2026-11-10", predmet:"SJL", obr:"🍎", kod:"SJL-PP-2",
  nazov:"Čo sa začína na J? Jablko, jahoda, ježko",
  uvod:"Dieťa ťuká na obrázky, ktorých názov sa začína hláskou J. Každý obrázok sa po ťuknutí ozve, takže dieťa počuje, či má pravdu. Písmeno J zatiaľ len počúvame a rozoznávame, nečítame.",
  meta:["dieťa samo","2 minúty","tablet so zvukom"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"aktivita", text:"Ťukni na obrázky, ktoré sa začínajú na J. Keď ťukneš, obrázok sa ozve.",
     hra:{druh:"vyber", spravne:"J", polozky:[["🍎","jablko"],["🍓","jahoda"],["🦔","ježko"],["🦌","jeleň"],["🦙","lama"],["🐭","myš"],["🚗","auto"],["🍉","melón"]]}},
    {typ:"tlac", urovne:3, text:"Písmeno J: obtiahni, nájdi J medzi podobnými písmenami, zakrúžkuj obrázky na J a odhaľ skrytý obrázok. Výzva: slovný vláčik, hádanka s nápovedami a vzory.", subor:"sjl-j-zaciatok.pdf"},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané j a J na jednej strane. Najprv obťahovanie sivých písmen podľa šípky, potom bodky, potom samo. Na konci slabiky ja, je, ji a slová jeme, jama, máj, jej. Stačí kúsok denne.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-j.pdf"},
    {typ:"rozhovor", zacni:"„Jjj… ako jablko. Uhádneš, čo ešte začína na jjj?“",
     otazky:["Čo v kuchyni sa začína na J?","Čím sa začína jablko a čím jahoda? Čo majú rovnaké na začiatku?","Vymysli zvieratko, ktoré sa začína na J. Koľko slabík má jeho meno?"],
     preteba:"J vyslovuj krátko, ako „j“ (jjj), nie „dže“. Tablet povie písmeno ako názov (jé), hlásku vyslovte vy. Čítať s J budete až podľa šlabikára."}
  ]},

{ id:"mat-vzory", datum:"2026-11-10", predmet:"MAT", obr:"🔶", kod:"MAT-ZV-1",
  nazov:"Vzory: čo príde ďalej?",
  uvod:"Vzor je rad, ktorý sa stále opakuje: červený, modrý, červený, modrý… Dieťa z gombíkov skladá vzor, hľadá, čo príde ďalej, a nájde chybu, ktorú rodič schválne urobí.",
  meta:["spolu s rodičom","5 minút","gombíky alebo kocky"],
  stdn:"ŠVP MAT, Závislosti, vzťahy a práca s údajmi: „identifikovanie prvkov a pravidla opakujúceho sa vzoru tvoreného znakmi, symbolmi, obrázkami, číslami, napr. typu “ab”, “abb”, “aabb”, “abc”, “abbb”“",
  bloky:[
    {typ:"spolu", text:"Vezmite gombíky alebo kocky dvoch farieb. Poukladajte vzor: červený, modrý, červený, modrý. Dieťa ho predĺži o tri. Potom skúste ťažší vzor: dva červené, jeden modrý, dva červené, jeden modrý. Nech dieťa vzor povie nahlas ako riekanku."},
    {typ:"spolu", text:"Ozvena rytmu: rodič zatlieska krátky rytmus (tlesk, tlesk, dupot) a dieťa ho zopakuje. Potom ho predĺži a vymyslí vlastný rytmus pre vás."},
    {typ:"tlac", urovne:3, text:"Vzory z obrázkov a čísel: pokračuj v rade a doplň, čo chýba. Výzva: nájdi chybu vo vzore, vzor, ktorý rastie, a čísla v rade.", subor:"mat-vzory.pdf"},
    {typ:"rozhovor", zacni:"„Poukladal som gombíky: červený, modrý, červený, modrý, červený. Čo príde ďalej?“",
     otazky:["Aký gombík príde ďalej? Ako to vieš?","Aké pravidlo má tento vzor? Povedz ho nahlas ako riekanku.","Ja urobím vzor a schválne v ňom spravím chybu. Nájdeš ju a povieš, čo tam má byť?"],
     preteba:"V škole sa tomu hovorí vzor a jeho pravidlo. Rytmom (tlesk, dupot) sa to deti učia ľahšie ako z obrázkov."}
  ]},

{ id:"anj-riddles-colours", datum:"2026-11-10", predmet:"ANJ", obr:"🍓", kod:"ANJ-RE-2", slovnik:"u2",
  nazov:"What am I? Hádanky a I spy",
  uvod:"Tri krátke anglické hádanky o jahode, čísle a žabke. Potom si zahrajte „I spy“: rodič povie „I spy something blue“ a dieťa hľadá v izbe niečo modré.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"hadanka", text:"I am small and red. I am a fruit. What am I?", napoveda:"Som malá a červená. Som ovocie.", odpoved:"A strawberry – jahoda 🍓"},
    {typ:"hadanka", text:"I am a number. I am after five. What am I?", napoveda:"Som číslo. Idem po päťke.", odpoved:"Six – šesť 6️⃣"},
    {typ:"hadanka", text:"I am green. I can jump. What am I?", napoveda:"Som zelená. Viem skákať.", odpoved:"A frog – žaba 🐸"},
    {typ:"spolu", text:"Hra „I spy“: rodič povie „I spy something blue“ a dieťa hľadá v izbe niečo modré a ukáže. Potom sa vymeňte: dieťa povie „I spy something red“ a vy hľadáte. Keď to ide ľahko, povedzte „I spy a book“."}
  ]},

/* ---------- 9. 11. 2026 (pondelok) ---------- */
{ id:"sjl-kniha-tyzdna-1", datum:"2026-11-09", predmet:"SJL", obr:"📚", kod:"SJL-RU-1",
  nazov:"Kniha týždňa: o čom asi bude?",
  uvod:"Dieťa si samo vyberie akúkoľvek knihu z domu alebo z knižnice. Najprv podľa obalu spolu hádate, o čom bude. Potom čítate vy a občas sa zastavíte pri obrázku alebo pri otázke, čo bude ďalej. Rozprávať má hlavne dieťa.",
  meta:["spolu s rodičom","10 – 15 minút","akákoľvek kniha"],
  stdn:"ŠVP SJL, Čítanie s porozumením: „predvídanie z počutého a prečítaného umeleckého textu a z ilustrácie“",
  bloky:[
    {typ:"spolu", text:"Pred čítaním si spolu prezrite obal. Najprv hádate vy, o čom kniha bude, potom dieťa. Pri čítaní sa zastavte len na niektorých dvojstranách, najviac raz na dvojstranu, a položte jednu otázku z rozhovoru nižšie. Odpoveď dieťaťa zopakujte a pridajte k nej jedno slovo („Aha, pes. Veľký chlpatý pes.“). Ak dieťa knihu pozná, občas nedočítajte vetu do konca a nechajte ho ju dopovedať. Po čítaní stačí jedna otázka: Čo sa ti páčilo najviac? Alebo: Bolo tam slovo, ktorému si nerozumel?"},
    {typ:"rozhovor", zacni:"„Dnes vyberáš knihu ty. Ja podľa obalu hádam, že bude o… A čo myslíš ty?“",
     otazky:["Kto je na tomto obrázku? Čo práve robí?","Čo sa stane, keď otočíme stranu? Prečo si to myslíš?","Keby si bol v tejto knihe ty, čo by si urobil? Čo podobné si už zažil?"],
     preteba:"Nie je to skúšanie: keď dieťa nevie, povedzte odpoveď sami a čítajte ďalej. Tú istú knihu pokojne čítajte znova, vtedy nechajte rozprávať viac dieťa."}
  ]},

{ id:"mat-pribehy-6", datum:"2026-11-09", predmet:"MAT", obr:"🐦", kod:"MAT-CO-5",
  nazov:"Príbehy s číslami do 6",
  uvod:"„Na strome sedeli 4 vtáčiky. Priletel ešte jeden. Koľko vtáčikov je na strome?“ Tri krátke príbehy na počítanie spamäti alebo na prstoch.",
  meta:["spolu s rodičom","5 minút","bez pomôcok"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „analyzovanie a navrhovanie metód riešenia jednoduchých slovných úloh na sčítanie a odčítanie – zväčšenie/zmenšenie čísla o niekoľko jednotiek“",
  bloky:[
    {typ:"aktivita", text:"Príbeh na kockách: k jednej skupine kociek pribudnú ďalšie. Koľko ich je spolu? Pri Výzve dieťa najprv odhadne a až potom sa kocky spoja.",
     hra:{druh:"kocky", rezim:"spoj", urovne:[["●","Ľahšie",{max:5}],["●●","Bežné",{max:6}],["●●●","Výzva",{max:6}]], predvolena:1, kol:4}},
    {typ:"hadanka", text:"Na strome sedeli 4 vtáčiky. Priletel ešte jeden. Koľko vtáčikov je na strome?", odpoved:"5 vtáčikov 🐦 (4 a 1 je 5)"},
    {typ:"hadanka", text:"Na tanieri bolo 5 jahôd. Ježko Bodliak zjedol dve. Koľko jahôd zostalo?", odpoved:"3 jahody 🍓 (5 mínus 2 sú 3)"},
    {typ:"hadanka", text:"Veverička mala v jednej labke 3 oriešky a v druhej labke tiež tri. Koľko orieškov mala spolu?", odpoved:"6 orieškov 🌰 (3 a 3 je 6)"},
    {typ:"tlac", urovne:3, text:"Príbehy s obrázkami a príkladmi: dopíš výsledok, spoj príbeh s príkladom, nakresli vlastný príbeh. Výzva: nájdi všetky spôsoby, ako rozdeliť 6 jabĺk, a chytáky.", subor:"mat-pribehy-6.pdf"},
    {typ:"spolu", text:"Teraz vymyslí príbeh dieťa a vy počítate. Raz sa schválne pomýľte o jeden. Dieťa vás opraví a ukáže na prstoch, ako to má byť."}
  ]},

{ id:"anj-co-zmizlo", datum:"2026-11-09", predmet:"ANJ", obr:"🎒", kod:"ANJ-PR-1", slovnik:"u1",
  nazov:"What's missing? Čo zmizlo z tašky?",
  uvod:"Na stole sú štyri školské veci. Dieťa zavrie oči, vy jednu schováte a dieťa háda po anglicky, čo zmizlo: pencil, book, ruler alebo crayon?",
  meta:["spolu s rodičom","5 minút","školské veci"],
  stdn:"ŠVP ANJ, Ústny prejav: „Zrozumiteľne vysloviť jednotlivé hlásky a obmedzený počet naučených slov a slovných spojení.“",
  bloky:[
    {typ:"pocuvanie", text:"Najprv si slovíčka vypočujte. Ťukni na vec a zopakuj po tablete.",
     slova:[["✏️","pencil"],["📕","book"],["📏","ruler"],["🖍️","crayon"],["🎒","bag"]]},
    {typ:"spolu", text:"Položte na stôl ceruzku, knihu, pravítko a voskovku. Dieťa ich pomenuje po anglicky. Potom zavrie oči, vy jednu vec schováte do tašky a dieťa háda: „Pencil?“ Keď uhádne, vymeňte sa. Keď to ide ľahko, pridajte piatu vec alebo schovajte dve."}
  ]},

/* ---------- 6. 11. 2026 (piatok) ---------- */
{ id:"sjl-citame-slova", datum:"2026-11-06", predmet:"SJL", obr:"📖", kod:"SJL-RV-1",
  nazov:"Čítame prvé slová: mama, lama, Ema",
  uvod:"Slová sú len z písmen, ktoré už dieťa pozná (M, A, E, L, I). Dieťa najprv prečíta slovo samo nahlas a potom naň ťukne, aby si vypočulo, či ho prečítalo rovnako.",
  meta:["dieťa samo","3 minúty","tablet so zvukom"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Najprv prečítaj slovo nahlas. Potom naň ťukni a skontroluj sa.",
     slova:[["","mama"],["","lama"],["","Ema"],["","Ela"],["","Emil"],["","malá"],["","milá"],["","mám"]]},
    {typ:"tlac", urovne:3, text:"Prvé slová a vety z písmen M, A, E, L, I: spoj s obrázkom, nájdi rovnaké slovo, prečítaj a nakresli. Výzva: prvá krížovka a zlepené slová.", subor:"sjl-citame-slova.pdf"},
    {typ:"spolu", text:"Napíšte spolu jedno z týchto slov veľkými tlačenými písmenami na papierik. Dieťa ho večer prečíta niekomu z rodiny ako prekvapenie."}
  ]},

{ id:"mat-susedia", datum:"2026-11-06", predmet:"MAT", obr:"🏠", kod:"MAT-CO-2",
  nazov:"Kto býva vedľa? Číslo pred a za",
  uvod:"Čísla 0 až 6 bývajú na ulici v rade. Dieťa hľadá susedov: ktoré číslo býva hneď pred štyrkou a ktoré hneď za ňou? V škole sa im hovorí predchodca a nasledovník.",
  meta:["spolu s rodičom","5 minút","papier, fixka"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"spolu", text:"Nakreslite ulicu so siedmimi domčekmi a napíšte na ne čísla 0 až 6. Jeden domček prikryte papierikom. Dieťa háda, ktoré číslo je schované, a povie, kto sú jeho susedia. Potom skrýva dieťa a hádate vy."},
    {typ:"tlac", urovne:3, text:"Čísla pred a za: ulica s domčekmi, žabka na číselnej osi, raketa odpočítava. Výzva: hádanky, skoky po dvoch až po 30, párne a nepárne domy.", subor:"mat-susedia.pdf"},
    {typ:"rozhovor", zacni:"„Na schodoch stojím na treťom schode. Na ktorý stúpim, keď pôjdem o jeden vyššie?“",
     otazky:["Ktoré číslo príde hneď po 5?","Ktoré číslo je hneď pred 3?","Ja poviem číslo a ty mi povieš oboch susedov. Potom sa vymeníme."],
     preteba:"Číslo hneď pred sa v škole volá predchodca, číslo hneď za nasledovník. Doma stačí „sused pred“ a „sused za“."}
  ]},

{ id:"anj-bag", datum:"2026-11-06", predmet:"ANJ", obr:"📏", kod:"ANJ-RE-2", slovnik:"u1",
  nazov:"What's in my bag? Hádanky o školských veciach",
  uvod:"„I am long and I have numbers. I help you draw straight lines. What am I?“",
  meta:["spolu s rodičom","3 minúty","školská taška"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Porozumieť krátkym, veľmi jednoduchým otázkam a vetám za predpokladu, že sú povedané pomaly a zreteľne a sú sprevádzané vizuálnymi prostriedkami alebo gestami.“",
  bloky:[
    {typ:"hadanka", text:"I am long and I have numbers. I help you draw straight lines. What am I?", napoveda:"Som dlhé, mám čísla a pomáham kresliť rovné čiary.", odpoved:"A ruler – pravítko 📏"},
    {typ:"hadanka", text:"I have pages and pictures. You can read me. What am I?", napoveda:"Mám strany a obrázky, môžeš si ma prečítať.", odpoved:"A book – kniha 📕"},
    {typ:"hadanka", text:"I am colourful. Children draw with me. What am I?", napoveda:"Som farebná, deti so mnou kreslia.", odpoved:"A crayon – voskovka 🖍️"},
    {typ:"spolu", text:"Zbaľte spolu tašku po anglicky. Rodič povie napríklad „Put the book in the bag“ a dieťa vec vloží. Potom dieťa vybaľuje: „Take out the ruler.“"}
  ]},

/* ---------- 5. 11. 2026 (štvrtok) ---------- */
{ id:"sjl-a-zaciatok", datum:"2026-11-05", predmet:"SJL", obr:"🚗", kod:"SJL-PP-2",
  nazov:"Čo sa začína na A? Auto, ananás, autobus",
  uvod:"Dieťa ťuká na obrázky, ktorých názov sa začína hláskou A. Každý obrázok sa po ťuknutí ozve, takže dieťa počuje, či má pravdu.",
  meta:["dieťa samo","2 minúty","tablet so zvukom"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"aktivita", text:"Ťukni na obrázky, ktoré sa začínajú na A. Keď ťukneš, obrázok sa ozve.",
     hra:{druh:"vyber", spravne:"A", polozky:[["🚗","auto"],["🍍","ananás"],["🍎","jablko"],["🚌","autobus"],["🐒","opica"],["🥑","avokádo"],["⚓","kotva"],["✈️","lietadlo"]]}},
    {typ:"tlac", urovne:3, text:"Čo patrí do aktovky, tajné auto z písmen, kde počuješ A, krátke a a dlhé á, čítanie po schodoch. Výzva: tajné zvieratká a objav pravidlo.", subor:"sjl-a-zaciatok.pdf"},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané a a A na jednej strane. Najprv obťahovanie sivých písmen podľa šípky, potom bodky, potom samo. Na konci aj dlhé á a spojenia Aa, Aá. Stačí kúsok denne.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-a.pdf"},
    {typ:"rozhovor", zacni:"„Ááá, zívam. Ááá… a na A sa začína aj auto! Čo ešte?“",
     otazky:["Čo okolo nás sa začína na A?","Je v slove mama tiež A? Koľkokrát?","Nájdeš slovo, ktoré sa na A končí?"],
     preteba:"Krátke a a dlhé á sú v šlabikári zvlášť. Pri hre nevadí, ak dieťa povie aj slovo s á."}
  ]},

{ id:"mat-kocka", datum:"2026-11-05", predmet:"MAT", obr:"🎲", kod:"MAT-CO-3",
  nazov:"Kocka a súčet do 6",
  uvod:"Každý hodí kockou dvakrát a dieťa spočíta bodky z oboch hodov. Ak je súčet viac ako 6, hádže sa znova, takže zostávate pri číslach, ktoré sa práve preberajú.",
  meta:["spolu s rodičom","5 minút","hracia kocka, fazuľky"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie pojmov sčítanec, súčet, menšenec, menšiteľ, rozdiel“",
  bloky:[
    {typ:"aktivita", text:"Na tablete sú dve skupiny kociek. Dieťa ich spojí a spočíta, koľko je spolu. Pri Výzve najprv odhadne výsledok a až potom sa kocky spoja.",
     hra:{druh:"kocky", rezim:"spoj", urovne:[["●","Ľahšie",{max:4}],["●●","Bežné",{max:6}],["●●●","Výzva",{max:6}]], predvolena:1, kol:4}},
    {typ:"spolu", text:"Striedajte sa. Kto má v kole väčší súčet, dostane fazuľku. Ak je súčet rovnaký, fazuľku dostanú obaja. Vyhráva ten, kto má prvý päť fazuliek."},
    {typ:"tlac", urovne:3, text:"Bodky na kocke, súčet dvoch kociek, hra pre dvoch a kockové bingo. Výzva: tajomstvo protiľahlých stien a všetky spôsoby, ako hodiť 6.", subor:"mat-kocka.pdf"},
    {typ:"rozhovor", zacni:"„Padla mi trojka a potom dvojka. Koľko to je spolu?“",
     otazky:["Ako si to spočítal? Ukážeš mi to na prstoch?","Prvá padla štvorka. Čo musí padnúť, aby bol súčet 6?","Ktoré dva hody dajú spolu 6? Nájdeš všetky?"],
     preteba:"Výsledok sčítania sa v škole volá súčet. Bodky je dobré najprv spočítať; časom ich dieťa začne poznávať naraz."}
  ]},

{ id:"anj-commands", datum:"2026-11-05", predmet:"ANJ", obr:"🙋", kod:"ANJ-RE-1",
  nazov:"Stand up, sit down! Pokyny po anglicky",
  uvod:"Krátke anglické pokyny, ktoré deti počujú v triede: stand up, sit down, clap your hands. Najprv si ich vypočujte na tablete, potom sa zahrajte na učiteľa.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP ANJ, cieľ pre 1. cyklus: „Rozumieť krátkym inštrukciám.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni na obrázok a vypočuj si pokyn. Potom ho urob!",
     slova:[["🧍","stand up"],["🪑","sit down"],["👏","clap your hands"],["👋","wave"],["🙋","hands up"],["🤫","be quiet"]]},
    {typ:"spolu", text:"Hra „Teacher says“: rodič dáva pokyny po anglicky a dieťa ich robí. Platí to len vtedy, keď pred pokynom poviete „Teacher says“. Kto sa pomýli, stáva sa učiteľom."}
  ]},

/* ---------- 4. 11. 2026 (streda) ---------- */
{ id:"sjl-spoj-slabiky", datum:"2026-11-04", predmet:"SJL", obr:"🍉", kod:"SJL-PP-2",
  nazov:"Spoj slabiky a uhádni slovo",
  uvod:"„Ma – li – na. Čo vznikne, keď slabiky spojíš?“ Rodič hovorí slovo po slabikách s krátkymi pauzami a dieťa ho skladá dokopy.",
  meta:["spolu s rodičom","3 minúty","bez pomôcok"],
  stdn:"ŠVP SJL, Elementárne čítanie: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"hadanka", text:"Ma – li – na. Čo je to?", odpoved:"Malina"},
    {typ:"hadanka", text:"Me – lón. Čo je to?", odpoved:"Melón 🍉"},
    {typ:"hadanka", text:"Lí – zan – ka. Čo je to?", odpoved:"Lízanka 🍭"},
    {typ:"hadanka", text:"La – vi – ca. Čo je to?", odpoved:"Lavica"},
    {typ:"tlac", urovne:3, text:"Tlieskanie slabík, vláčiky so slabikami, chýbajúca slabika. Výzva: slová z prvých slabík, slabikový reťaz a chyták, ktoré slovo je dlhšie.", subor:"sjl-spoj-slabiky.pdf"},
    {typ:"spolu", text:"Vymeňte si úlohy: dieťa povie slovo po slabikách a vy hádate. Na každú slabiku môžete tlesknúť alebo poskočiť."}
  ]},

{ id:"mat-porovnaj", datum:"2026-11-04", predmet:"MAT", obr:"⚖️", kod:"MAT-CO-2",
  nazov:"Viac, menej, alebo rovnako? Znaky <, >, =",
  uvod:"Na dvoch tanieroch sú sušienky. Dieťa porovná, kde je viac, a vyberie správny znak. Na úrovni Výzva porovnáva už len čísla bez obrázkov.",
  meta:["dieťa samo","2 minúty","tablet so zvukom"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „aplikovanie metód porovnávania – väčší, menší, rovný, najväčší, najmenší“",
  bloky:[
    {typ:"aktivita", text:"Porovnaj sušienky na tanieroch.",
     hra:{druh:"porovnaj", urovne:[["●","Ľahšie"],["●●","Bežné"],["●●●","Výzva"]], predvolena:1, kol:4}},
    {typ:"tlac", urovne:3, text:"Viac, menej, rovnako: taniere, myšky a syry, znaky <, >, =. Výzva: najprv vypočítaj, potom porovnaj, váhy a oprava zlých znakov.", subor:"mat-porovnaj.pdf"},
    {typ:"rozhovor", zacni:"„Ty máš na tanieri 4 kúsky jablka a ja 3. Kto má viac?“",
     otazky:["Kto má viac? Ako si to zistil?","Čo urobíme, aby sme mali rovnako?","Nakresli mi znak „menší ako“. Ako si pamätáš, na ktorú stranu sa otvára?"],
     preteba:"Pomôcka, ktorú deti poznajú: znak sa otvára ako hladné ústa k väčšiemu číslu. V škole hovoria „je väčší ako“, „je menší ako“, „rovná sa“."}
  ]},

{ id:"anj-colours", datum:"2026-11-04", predmet:"ANJ", obr:"🌈", kod:"ANJ-RE-2", slovnik:"u2",
  nazov:"Colours: red, blue, yellow, green",
  uvod:"Štyri farby po anglicky. Dieťa ťukne na farbu a vypočuje si ju, potom uhádne vec z krátkej anglickej hádanky. Na záver sa môžete zahrať „I spy“.",
  meta:["dieťa samo aj s rodičom","3 minúty","tablet so zvukom"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni na farbu a vypočuj si, ako sa povie po anglicky.",
     slova:[["🔴","red"],["🔵","blue"],["🟡","yellow"],["🟢","green"]]},
    {typ:"hadanka", text:"I am yellow and I am in the sky. What am I?", napoveda:"Som žlté a som na oblohe.", odpoved:"The sun – slnko ☀️"},
    {typ:"spolu", text:"Hra „I spy“: povedzte „I spy something red“ a dieťa hľadá v izbe niečo červené. Potom sa vymeňte."}
  ]},

/* ---------- 3. 11. 2026 (utorok) ---------- */
{ id:"sjl-m-zaciatok", datum:"2026-11-03", predmet:"SJL", obr:"🐭", kod:"SJL-PP-2",
  nazov:"Čo sa začína na M? Myš, melón, mesiac",
  uvod:"Dieťa ťuká na obrázky, ktorých názov sa začína hláskou M. Každý obrázok sa po ťuknutí ozve, takže dieťa počuje, či má pravdu.",
  meta:["dieťa samo","2 minúty","tablet so zvukom"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"aktivita", text:"Ťukni na obrázky, ktoré sa začínajú na M. Keď ťukneš, obrázok sa ozve.",
     hra:{druh:"vyber", spravne:"M", polozky:[["🐭","myš"],["🍉","melón"],["🚲","bicykel"],["🌙","mesiac"],["🐝","včela"],["🥛","mlieko"],["🍋","citrón"],["🐻","medveď"]]}},
    {typ:"tlac", urovne:3, text:"Balóny s obrázkami na M, bludisko z písmen, kde počuješ M (začiatok, stred, koniec). Výzva: tajné slová, počítanie hlások a čarovanie mama – lama.", subor:"sjl-m-zaciatok.pdf"},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané m a M na jednej strane. Najprv obťahovanie sivých písmen podľa šípky, potom bodky, potom samo. Na konci slabiky ma, am a slová mama, mám. Stačí kúsok denne.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-m.pdf"},
    {typ:"rozhovor", zacni:"„Mňam, mám chuť na niečo, čo sa začína na Mmm… Uhádneš, na čo?“",
     otazky:["Čo v kuchyni sa začína na M?","Počuješ M na začiatku alebo na konci slova dom?","Vymysli slovo, v ktorom je M dvakrát."],
     preteba:"M vyslovuj ako dlhé „mmm“, nie „em“. Keď dieťa nájde M v strede slova, spýtaj sa, kde presne ho počuje."}
  ]},

{ id:"mat-6-okolo", datum:"2026-11-03", predmet:"MAT", obr:"🔍", kod:"MAT-CO-1",
  nazov:"Kde sa skrýva číslo 6?",
  uvod:"Šesť vajíčok v krabičke, šesť nôh má mravec, šesť bodiek na kocke. Skúste spolu nájsť doma alebo vonku čo najviac vecí, ktorých je presne šesť.",
  meta:["spolu s rodičom","10 minút","doma alebo vonku"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"aktivita", text:"Koľko kociek je v rámiku? Dieťa napíše číslo, žltý otáznik ukáže možnosti. Pri Výzve dieťa vidí číslo a kocky postaví samo.",
     hra:{druh:"kocky", rezim:"kolko", urovne:[["●","Ľahšie",{max:5}],["●●","Bežné",{max:6}],["●●●","Výzva",{max:6}]], predvolena:1, kol:4}},
    {typ:"spolu", text:"Lov na šestky: každú nájdenú šestku (6 lyžičiek, 6 gombíkov, 6 bodiek) si zapíšte čiarkou alebo nakreslite. Keď sa vec nedá spočítať naraz, ukladajte ju po jednej do radu."},
    {typ:"tlac", urovne:3, text:"Šestka v krabičke vajec, na krídlach motýľa, na domine aj doma. Výzva: nohy zvieratiek, spravodlivé delenie orieškov a hádanky.", subor:"mat-6-okolo.pdf"},
    {typ:"rozhovor", zacni:"„V krabičke je 6 vajíčok. Myslíš, že by sa tam zmestilo aj siedme?“",
     otazky:["Koľko vajíčok zostane, keď 1 použijeme na palacinky?","Ako ukážeš 6 na prstoch? Dá sa to aj inak?","Mravec má 6 nôh. Koľko nôh majú 2 mravce? Skús to nakresliť."],
     preteba:"Nevadí, ak dieťa ráta po jednom. Pomáha, keď pri každom predmete ukáže prstom."}
  ]},

{ id:"anj-numbers", datum:"2026-11-03", predmet:"ANJ", obr:"🔢", kod:"ANJ-RE-2", slovnik:"u2+",
  nazov:"Numbers one to six",
  uvod:"Anglické čísla od one po six. Dieťa si ich vypočuje ťuknutím na kartičku a potom háda, ktoré číslo nasleduje po five. Hodí sa k matematike, kde sa práve preberá šestka.",
  meta:["dieťa samo","3 minúty","tablet so zvukom"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni na číslo a vypočuj si, ako sa povie po anglicky.",
     slova:[["1️⃣","one"],["2️⃣","two"],["3️⃣","three"],["4️⃣","four"],["5️⃣","five"],["6️⃣","six"]]},
    {typ:"hadanka", text:"One, two, three, four, five… What comes next?", napoveda:"Čo nasleduje po päť?", odpoved:"Six – šesť 6️⃣"}
  ]},


/* ---------- 2. 11. 2026 ---------- */
{ id:"sjl-slabiky-i", datum:"2026-11-02", predmet:"SJL", obr:"🍭", kod:"SJL-PP-2",
  nazov:"Slabiky s novým písmenom I: mi, li, mí, lí",
  uvod:"Hlas povie slabiku, napríklad „mi“ alebo „lá“, a dieťa ťukne na správnu kartičku. Slabiky môžete čítať aj vy sami (prepínač „Kto číta: Rodič“) a tablet ich len zopakuje.",
  meta:["dieťa samo","2 minúty","tablet so zvukom"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"aktivita", text:"Počúvaj a ťukni na slabiku, ktorú počuješ.",
     hra:{druh:"slabiky", urovne:[["●","Ľahšie"],["●●","Bežné"],["●●●","Výzva"]], predvolena:0, kol:5, rodic:true}},
    {typ:"tlac", urovne:3, text:"Slabiky mi, li, mí, lí: húsenica, bludisko zo slabík, krátke i a dlhé í. Výzva: tajný obrázok len z dlhých í a skladanie slov.", subor:"sjl-slabiky-i.pdf"},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané i a I na jednej strane. Najprv obťahovanie sivých písmen podľa šípky, potom bodky, potom samo. Na konci slabiky mi, mí, li a slová milá, mali, lial, milé. Stačí kúsok denne.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-i.pdf"},
    {typ:"rozhovor", zacni:"„Viem slovo, ktoré sa začína na mi: mi-mi-no. Vymyslíš iné?“",
     otazky:["Čo v kuchyni sa začína na ma alebo me?","Počuješ v slove lístok krátke i alebo dlhé í? A v slove list?","Povedz mi slovo po slabikách a ja budem hádať, čo to je."],
     preteba:"Slabiky čítaj ťahavo a spolu („mmmi“), nie po písmenách („em-í“). Dlhé í sa v škole volá í s dĺžňom."}
  ]},

{ id:"mat-poradie", datum:"2026-11-02", predmet:"MAT", obr:"🐻", kod:"MAT-CO-2",
  nazov:"Kto je v rade tretí? Poradie do 6",
  uvod:"Zvieratká stoja v rade na zmrzlinu. Dieťa počúva, ktoré je prvé, tretie alebo posledné, a ťukne naň. Precvičuje slová, ktorými sa v škole označuje poradie.",
  meta:["dieťa samo","2 minúty","tablet so zvukom"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"aktivita", text:"Zvieratká čakajú na zmrzlinu. Prvé stojí pri stánku.",
     hra:{druh:"poradie", urovne:[["●","Ľahšie"],["●●","Bežné"],["●●●","Výzva"]], predvolena:1, kol:4}},
    {typ:"tlac", urovne:3, text:"Rad na zmrzlinu, vláčik a preteky: kto je prvý, tretí, posledný. Výzva: detektívka, kto stojí kde, a vzor korálok až po 10.", subor:"mat-poradie.pdf"},
    {typ:"rozhovor", zacni:"„Pozri, pri pokladni sú pred nami traja ľudia. Koľkí v rade sme my?“",
     otazky:["Kto je v rade prvý a kto posledný?","Keď jeden človek zaplatí a odíde, koľkí budeme potom?","Postav hračky do radu a daj mi úlohu: ktorá je piata?"],
     preteba:"V škole sa tomu hovorí poradie. Zapisuje sa číslom s bodkou (3. = tretí). Ukážte si vždy, odkiaľ rad začína."}
  ]},

{ id:"mat-sucet-6", datum:"2026-11-02", predmet:"MAT", obr:"🍓", kod:"MAT-CO-3",
  nazov:"Koľko je spolu? Súčet do 6",
  uvod:"Na dvoch tanieroch sú jahody a dieťa zisťuje, koľko ich je spolu. Výsledok sčítania sa v škole volá súčet. Na úrovni Výzva ježko jahody zjedá a počíta sa, koľko zostalo.",
  meta:["dieťa samo","2 – 3 minúty","tablet alebo skutočné ovocie"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie pojmov sčítanec, súčet, menšenec, menšiteľ, rozdiel“",
  bloky:[
    {typ:"aktivita", text:"Koľko jahôd je spolu?",
     hra:{druh:"sucet", urovne:[["●","Ľahšie"],["●●","Bežné"],["●●●","Výzva"]], predvolena:1, kol:4}},
    {typ:"tlac", urovne:3, text:"Súčet do 6 s jahodami, korálkami a ježkom. Výzva: jahody pod obrúskom, číselné pyramídy a všetky spôsoby, ako rozdeliť 6 jabĺk.", subor:"mat-sucet-6.pdf"},
    {typ:"spolu", text:"Hra „Dve ruky“: dajte do jednej dlane 1 až 3 gombíky a do druhej tiež 1 až 3. Otvorte najprv jednu ruku, potom druhú. Dieťa povie, koľko je spolu, a potom si vymeníte úlohy."},
    {typ:"rozhovor", zacni:"„Kúpil som 3 rožky a ty si do košíka pridal ešte 2. Koľko ich nesieme domov?“",
     otazky:["Koľko rožkov je spolu? Ako si to zistil?","Keď 2 rožky zjeme cestou, koľko ich ostane?","Vymysli úlohu ty mne a ja ti ju zapíšem ako príklad."],
     preteba:"Výsledok sčítania sa v škole volá súčet. Nevadí, ak dieťa ešte ráta po jednom na prstoch."}
  ]},

/* ---------- 27. – 31. 10. 2026 ---------- */
{ id:"sjl-l", datum:"2026-10-31", predmet:"SJL", obr:"🦁", kod:"SJL-PP-2",
  nazov:"Písmeno L: lev, lopta, list",
  uvod:"Dieťa hľadá veci, ktorých názov sa začína na hlásku L, napríklad lev alebo lopta. Hodí sa na pár minút pri tablete aj na hru „vidím niečo na L“ cestou zo školy.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet aj papier"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"aktivita", text:"Ťukni na obrázky, ktoré sa začínajú na L. Keď ťukneš, obrázok sa ozve.",
     hra:{druh:"vyber", spravne:"L", polozky:[["🦁","lev"],["⚽","lopta"],["🐱","mačka"],["🍃","list"],["🥄","lyžica"],["🚗","auto"],["🐟","ryba"],["🦊","líška"]]}},
    {typ:"rozhovor", zacni:"„Vidím niečo, čo sa začína na Lll… Uhádneš?“",
     otazky:["Čo ešte okolo nás sa začína na L?","Počuješ L na začiatku alebo na konci slova stôl?","Vymysli ty slovo na L a ja budem hádať."],
     preteba:"Hovor „hláska“, keď ide o zvuk, a „písmeno“, keď ide o to, čo píšeme. L vyslovuj krátko: „lll“, nie „el“."},
    {typ:"tlac", urovne:3, text:"Obťahovanie L, čo sa začína na lll, malá a veľká lama, L alebo M. Výzva: otočené slabiky la – al, slová s viacerými riešeniami a rýchločítanie.", subor:"sjl-l.pdf"},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané l a L na jednej strane. Najprv obťahovanie sivých písmen podľa šípky, potom bodky, potom samo. Na konci slabiky la, le, al a slová lama, mala, mele, malé. Stačí kúsok denne.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-l.pdf"}
  ]},

{ id:"mat-6", datum:"2026-10-29", predmet:"MAT", obr:"🐿️", kod:"MAT-CO-4",
  nazov:"Koľko orieškov má veverička vo vrecúšku? Rozklad čísla 6",
  uvod:"Veverička schovala časť orieškov do vrecúška. Dieťa zisťuje, koľko chýba do celku, a tak si precvičuje rozklad čísla. Obťažnosť zvolíte podľa toho, ako sa darí.",
  meta:["dieťa samo","3 – 5 minút","tablet alebo skutočné oriešky"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „modelovanie a využívanie rôznych rozkladov čísel“",
  bloky:[
    {typ:"aktivita", text:"Veverička si schovala oriešky do vrecúška.",
     hra:{druh:"rozklad", urovne:[["●","Ľahšie",5],["●●","Bežné",6],["●●●","Výzva",10]], predvolena:1, kol:3}},
    {typ:"rozhovor", zacni:"„Na stole je 6 lyžičiek, ale budeme jesť štyria. Zostane nejaká navyše?“",
     otazky:["Koľko lyžičiek zostane? Ako si na to prišiel?","Mám v ruke 2 oriešky. Koľko ich treba, aby bolo 6?","Teraz zadaj úlohu ty mne. Možno sa schválne pomýlim."],
     preteba:"V škole sa tomu hovorí rozklad čísla. Prsty a predmety sú v poriadku, nemusí to byť spamäti."},
    {typ:"tlac", urovne:3, text:"Koľko chýba do šiestich: vrecúško s orieškami, veže zo 6 kociek, zajace a mrkvy a hra pre dvoch Schovávačka. Výzva: dve vrecúška, tajný kód so zvieratkami a úloha, ktorú zadá dieťa.", subor:"mat-6.pdf"}
  ]},

{ id:"anj-school", datum:"2026-10-27", predmet:"ANJ", obr:"🏫", kod:"ANJ-RE-2", slovnik:"u1",
  nazov:"School things: pencil, book, bag",
  uvod:"Päť anglických slov o školských veciach: pencil, book, bag, ruler, crayon. Dieťa si ich vypočuje a potom uhádne vec z krátkej anglickej hádanky.",
  meta:["dieťa samo","3 minúty","tablet so zvukom"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni na vec a vypočuj si, ako sa povie po anglicky.",
     slova:[["✏️","pencil"],["📕","book"],["🎒","bag"],["📏","ruler"],["🖍️","crayon"]]},
    {typ:"hadanka", text:"I am long and thin. I can write and draw. What am I?", napoveda:"Som dlhá a tenká, píšem a kreslím.", odpoved:"A pencil – ceruzka ✏️"}
  ]},

/* ---------- 20. – 26. 10. 2026 ---------- */
{ id:"cap-mlaka", datum:"2026-10-24", predmet:"CAP", obr:"💧", kod:"CAP-ZE-2",
  nazov:"Kam zmizne mláka?",
  uvod:"Po daždi sa mláky pomaly zmenšujú. Kam sa podela voda? Porozprávajte sa o tom a vyskúšajte spolu, ako rýchlo sa kocka ľadu zmení na vodu.",
  meta:["10 minút + čakanie","kocka ľadu, tanierik"],
  stdn:"ŠVP Človek a príroda, cieľ 1: „Formulovať predpoklad a zdôvodniť ho skúsenosťou.“",
  bloky:[
    {typ:"rozhovor", zacni:"„Pozri, včera tu bola veľká mláka a dnes je menšia. Kam sa podela?“",
     otazky:["Kde všade vidíš vodu, keď prší?","Čím sa líši dážď, sneh a ľad?","Môžeme piť vodu z mláky? Odkiaľ je voda z kohútika?"],
     preteba:"Nemusíš vysvetľovať vyparovanie. Stačí, keď dieťa háda a pozoruje."},
    {typ:"spolu", text:"Dajte kocku ľadu na tanierik. Najprv hádajte, za ako dlho sa roztopí, potom kontrolujte každých 10 minút. Kto bol bližšie?"}
  ]},

/* =========================================================
   OD ZAČIATKU ŠKOLSKÉHO ROKA (september – október 2026)
   Doplnené 3. 11. 2026 dodatočne. Poradie je odhad podľa postupu v učebniciach;
   karty SJL sú v týždňoch podľa poradia písmen a každá má pracovný list
   v 3 úrovniach (tlac/sjl-*.html).
   Jedna karta na predmet a týždeň, dátum = streda daného týždňa.
   ========================================================= */

/* ---------- 19. – 23. 10. 2026 ---------- */
{ id:"sjl-e", datum:"2026-10-21", predmet:"SJL", obr:"🚋", kod:"SJL-RV-1",
  nazov:"Písmeno E: Ema a mama",
  uvod:"S písmenami M, A a E sa už dajú čítať prvé slová a vety: Ema, mama, Ema má. Dieťa prečíta slabiku alebo slovo nahlas a ťuknutím si skontroluje, či ho prečítalo dobre.",
  meta:["dieťa samo","3 minúty","tablet so zvukom"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Najprv prečítaj nahlas. Potom ťukni a skontroluj sa.",
     slova:[["","me"],["","mé"],["","Ema"],["","mama"],["","Ema má"],["","mama a Ema"]]},
    {typ:"hadanka", text:"Jazdí po koľajniciach cez mesto a zvoní cink, cink. Čo je to?", odpoved:"Električka 🚋 (začína sa na E)"},
    {typ:"rozhovor", zacni:"„Eee… keď rozmýšľam, hovorím eee. Počuješ, ako znie hláska E?“",
     otazky:["Poznáš meno, ktoré sa začína na E?","Počuješ E v slove mesto? Kde?","Je E na konci slova Ema, alebo na začiatku?"],
     preteba:"Krátke e a dlhé é sú v šlabikári zvlášť. Dieťa číta slabiku naraz („me“), nie po písmenách („em-e“)."},
    {typ:"tlac", urovne:3, text:"Obťahovanie E, kde počuješ e, veľké a malé písmená, húsenica slabík a prvé vety o Eme a mame. Výzva: tajný kód a čítanie odzadu.", subor:"sjl-e.pdf"},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané e a E na jednej strane. Najprv obťahovanie sivých písmen podľa šípky, potom bodky, potom samo. Na konci slabiky me, em, mé a slová máme, mama, mám. Stačí kúsok denne.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-e.pdf"}
  ]},

{ id:"mat-nula", datum:"2026-11-11", predmet:"MAT", obr:"🍽️", kod:"MAT-CO-1",
  nazov:"Nula: keď nie je nič",
  uvod:"Na tanieri boli tri piškóty, zjedli sme ich a teraz je tam nula. Nula je číslo pre „nič“. Hľadajte spolu, čoho je doma práve nula.",
  meta:["spolu s rodičom","5 minút","tanier, drobnosti"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"hadanka", text:"Koľko slonov je v našej kuchyni?", odpoved:"Nula! Ani jeden 🐘"},
    {typ:"hadanka", text:"Mám v ruke dva gombíky. Jeden dám tebe a jeden schovám do vrecka. Koľko mi ostalo v ruke?", odpoved:"Nula"},
    {typ:"spolu", text:"Dajte na stôl tri taniere. Dieťa dá na prvý dve fazuľky, na druhý jednu a tretí nechá prázdny. Povedzte, koľko je na ktorom tanieri. Potom sa vymeňte."},
    {typ:"rozhovor", zacni:"„Koľko dinosaurov dnes chodí do tvojej triedy?“",
     otazky:["Čoho je u nás doma nula?","Je nula viac, alebo menej ako jedna?","Ako by si nakreslil nulu jabĺk?"],
     preteba:"Pri nule pomáha prázdny tanier alebo prázdna krabička. Na číselnom rade stojí nula pred jednotkou."},
    {typ:"tlac", urovne:3, text:"Písanie nuly, prázdny tanier a číselný rad od nuly. Počítanie s nulou, porovnávanie a odpočítavanie rakety. Výzva: pravda alebo nie, hádanky na myslené číslo a všetky príklady s výsledkom 0.", subor:"mat-nula.pdf"}
  ]},

{ id:"anj-autumn", datum:"2026-10-21", predmet:"ANJ", obr:"🍂", kod:"ANJ-RE-2",
  nazov:"Autumn: leaf, apple, tree, pumpkin",
  uvod:"Jesenné slová po anglicky: leaf, apple, tree, pumpkin, rain. Dieťa si ich vypočuje a na prechádzke ich potom hľadá a pomenúva.",
  meta:["dieťa samo aj s rodičom","3 minúty","tablet so zvukom"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni na obrázok a vypočuj si, ako sa povie po anglicky.",
     slova:[["🍂","leaf"],["🍎","apple"],["🌳","tree"],["🎃","pumpkin"],["🌧️","rain"]]},
    {typ:"hadanka", text:"I am big, round and orange. What am I?", napoveda:"Som veľká, okrúhla a oranžová.", odpoved:"A pumpkin – tekvica 🎃"},
    {typ:"spolu", text:"Na prechádzke ukazujte a pomenúvajte: „Look, a tree! A leaf!“ Doma môžete z lístkov poskladať obrázok a počítať ich po anglicky."}
  ]},

/* ---------- 12. – 16. 10. 2026 ---------- */
{ id:"sjl-m-hadanky", datum:"2026-10-14", predmet:"SJL", obr:"🌙", kod:"SJL-PP-2",
  nazov:"Hádanky na písmeno M",
  uvod:"„Svieti v noci na oblohe, raz je okrúhly a raz ako rožok. Čo je to?“",
  meta:["spolu s rodičom","2 minúty","bez pomôcok"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"hadanka", text:"Svieti v noci na oblohe, raz je okrúhly a raz ako rožok. Čo je to?", odpoved:"Mesiac 🌙"},
    {typ:"hadanka", text:"Je malá a sivá, má dlhý chvost a bojí sa mačky. Čo je to?", odpoved:"Myš 🐭"},
    {typ:"hadanka", text:"Je biele, pije sa a dávajú ho kravy. Čo je to?", odpoved:"Mlieko 🥛"},
    {typ:"rozhovor", zacni:"„Mmm, to je dobré! Keď niečo chutí, hovoríme mmm. Tak znie hláska M.“",
     otazky:["Kto v rodine má meno na M?","Počuješ M v slove dom? Na začiatku, alebo na konci?","Vymysli hádanku na M ty mne."],
     preteba:"M vyslovujte dlho „mmm“, nie „em“. Pri hádankách netreba ponáhľať, napovedať môžete prvou hláskou."},
    {typ:"tlac", urovne:3, text:"Hádanky na M, jedlo na mmm, hľadanie slova mama a obťahovanie M. Slabika ma v oblúčikoch a prvé vety. Výzva: detektívne hádanky a slovná pyramída.", subor:"sjl-m-hadanky.pdf"}
  ]},

{ id:"mat-rozklad-5", datum:"2026-10-28", predmet:"MAT", obr:"🖐️", kod:"MAT-CO-4",
  nazov:"Päť prstov, päť orieškov: rozklad čísla 5",
  uvod:"Päť sa dá rozdeliť rôzne: 4 a 1, 3 a 2, 5 a 0. Veverička schová časť orieškov do vrecúška a dieťa háda, koľko ich tam je. Stačí si pomôcť prstami jednej ruky.",
  meta:["dieťa samo","3 minúty","tablet alebo prsty"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „modelovanie a využívanie rôznych rozkladov čísel“",
  bloky:[
    {typ:"aktivita", text:"Veverička si schovala oriešky do vrecúška.",
     hra:{druh:"rozklad", urovne:[["●","Ľahšie",4],["●●","Bežné",5],["●●●","Výzva",6]], predvolena:1, kol:3}},
    {typ:"spolu", text:"Hra „Schovaj prsty“: rodič ukáže päť prstov a niekoľko z nich schová za chrbát druhej ruky. Dieťa povie, koľko je schovaných. Potom sa vymeňte."},
    {typ:"rozhovor", zacni:"„Mám päť ceruziek a dve ti požičiam. Koľko mi zostane?“",
     otazky:["Ako sa dá rozdeliť päť jabĺk medzi dvoch?","Ukáž päť na dvoch rukách inak ako 5 a 0.","Je to spravodlivé, keď má jeden 4 a druhý 1?"],
     preteba:"V škole sa tomu hovorí rozklad čísla. Obe časti spolu dajú vždy celé číslo."},
    {typ:"tlac", urovne:3, text:"Päť na dve časti: vrecúško s orieškami, veže z kociek, domček čísla 5 a pravda alebo nepravda. Výzva: všetky náramky po poradí, bludisko súčtov a prečo sa 5 nedá rozdeliť napoly.", subor:"mat-rozklad-5.pdf"}
  ]},

{ id:"anj-classroom", datum:"2026-10-14", predmet:"ANJ", obr:"🚪", kod:"ANJ-RE-1", slovnik:"u1",
  nazov:"Touch the door! Slová v triede",
  uvod:"Door, window, chair, table, board. Dieťa si slová vypočuje a potom ich hľadá doma: rodič povie „Touch the door!“ a dieťa beží a dotkne sa dverí.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP ANJ, cieľ pre 1. cyklus: „Rozumieť krátkym inštrukciám.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni na obrázok a vypočuj si, ako sa povie po anglicky.",
     slova:[["🚪","door"],["🪟","window"],["🪑","chair"],["🍽️","table"],["🖼️","board"]]},
    {typ:"spolu", text:"Hra „Touch the…“: rodič povie po anglicky, čoho sa má dieťa dotknúť (door, window, chair, table). Potom dieťa dáva pokyny rodičovi. Kto sa pomýli, urobí drep."}
  ]},

/* ---------- 5. – 9. 10. 2026 ---------- */
{ id:"sjl-a-ma", datum:"2026-10-07", predmet:"SJL", obr:"👩‍👧", kod:"SJL-RV-1",
  nazov:"Písmeno A a prvé slabiky: ma, má, mama",
  uvod:"Keď sa M a A spoja, vznikne slabika ma, a z dvoch slabík prvé slovo: mama. Dieťa prečíta slabiku nahlas a ťuknutím si skontroluje, či ju prečítalo dobre.",
  meta:["dieťa samo","2 minúty","tablet so zvukom"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Najprv prečítaj nahlas. Potom ťukni a skontroluj sa.",
     slova:[["","A"],["","ma"],["","má"],["","mama"],["","mám"],["","Mama má"]]},
    {typ:"spolu", text:"Slabikový vláčik: napíšte na dva papieriky M a A. Dieťa ich posúva k sebe a pritom ťahá hlásky „mmm… aaa“, až splynú do „ma“. Potom skúste „má“ s dlhým á."},
    {typ:"rozhovor", zacni:"„Aaa, ako u lekára! Na A sa začína aj ananás. Vieš ešte niečo na A?“",
     otazky:["Kde počuješ A v slove mama? Koľkokrát?","Znie rovnako ma a má?","Vymysli slovo, ktoré sa končí na A."],
     preteba:"Slabiku čítajte naraz a ťahavo („mmma“), nie „em-a“. Dlhé á sa v škole volá á s dĺžňom."},
    {typ:"tlac", urovne:3, text:"Mmm a aaa je ma: obťahovanie slabík, čo sa začína na ma, prečítaj a nakresli MAMA a MÁM. Výzva: škriatok poplietol písmená, koľko písmen a koľko slabík.", subor:"sjl-a-ma.pdf"}
  ]},

{ id:"mat-uberame", datum:"2026-10-21", predmet:"MAT", obr:"➖", kod:"MAT-CO-3",
  nazov:"Uberáme: koľko zostalo?",
  uvod:"Na stole sú štyri sušienky a dve zjeme. Koľko zostalo? Pri uberaní dieťa najprv počíta, čo bolo, potom čo zmizlo, a nakoniec to, čo zostalo.",
  meta:["spolu s rodičom","5 minút","fazuľky, hrnček"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie pojmov sčítanec, súčet, menšenec, menšiteľ, rozdiel“",
  bloky:[
    {typ:"spolu", text:"Hra „Čo zmizlo pod hrnček“: dajte na stôl 3 až 5 fazuliek a spolu ich spočítajte. Dieťa zatvorí oči a vy niekoľko schováte pod hrnček. Koľko zostalo na stole? Koľko je pod hrnčekom? Potom sa vymeňte."},
    {typ:"rozhovor", zacni:"„Na strome boli tri vtáčiky a jeden odletel. Koľko ich tam ostalo?“",
     otazky:["Ako si to zistil? Ukážeš mi to na prstoch?","Čo by sa stalo, keby odleteli všetky?","Vymysli ty mne príbeh, v ktorom niečo ubudne."],
     preteba:"Pri uberaní sa dobre hodia skutočné veci, ktoré môžu naozaj zmiznúť. Príklad sa dá zapísať napríklad 4 − 2 = 2"},
    {typ:"tlac", urovne:3, text:"Uberanie: prečiarkni, čo zjedol ježko, vtáčiky odleteli, kocky a pravda alebo nepravda. Výzva: čo zmizlo, plus alebo mínus, chytáky a vláčik počítania.", subor:"mat-uberame.pdf"}
  ]},

{ id:"anj-please", datum:"2026-10-07", predmet:"ANJ", obr:"🙏", kod:"ANJ-IN-2", slovnik:"start",
  nazov:"Please, thank you! Hra na obchod",
  uvod:"„An apple, please.“ – „Here you are.“ – „Thank you!“ Zahrajte sa na obchod, v ktorom sa nakupuje len po anglicky a slušne.",
  meta:["spolu s rodičom","5 minút","ovocie alebo hračky"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Porozumieť krátkym, veľmi jednoduchým otázkam a vetám za predpokladu, že sú povedané pomaly a zreteľne a sú sprevádzané vizuálnymi prostriedkami alebo gestami.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni a vypočuj si zdvorilé slová po anglicky.",
     slova:[["🙏","please"],["😊","thank you"],["🤲","here you are"],["😔","sorry"],["👍","yes"],["👎","no"]]},
    {typ:"spolu", text:"Rozložte na stôl jablko, banán a hračky. Dieťa je predavač, vy nakupujete: „A banana, please.“ Dieťa podá vec a vy poďakujete „Thank you!“. Potom sa vymeňte."}
  ]},

/* ---------- 28. 9. – 2. 10. 2026 ---------- */
{ id:"sjl-tlieskame", datum:"2026-09-30", predmet:"SJL", obr:"👏", kod:"SJL-PP-2",
  nazov:"Vytlieskaj slovo: ma-ma, lo-pta, ba-na-na",
  uvod:"„Ba – na – na: tlesk, tlesk, tlesk. Koľko tlesknutí má slovo banán?“ Dieťa delí slová na slabiky tlieskaním a zisťuje, ktoré slovo je dlhšie.",
  meta:["spolu s rodičom","3 minúty","bez pomôcok"],
  stdn:"ŠVP SJL, Elementárne čítanie: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"hadanka", text:"Koľkokrát tlesneš pri slove mama?", odpoved:"Dvakrát: ma – ma"},
    {typ:"hadanka", text:"Koľkokrát tlesneš pri slove čokoláda?", odpoved:"Štyrikrát: čo – ko – lá – da 🍫"},
    {typ:"hadanka", text:"Ktoré slovo je dlhšie: pes, alebo papagáj?", odpoved:"Papagáj: pa – pa – gáj má tri slabiky, pes len jednu"},
    {typ:"spolu", text:"Cestou zo školy vytlieskavajte alebo vyskakujte mená ľudí v rodine a veci, ktoré vidíte. Kto nájde najdlhšie slovo?"},
    {typ:"tlac", urovne:3, text:"Oblúčiky pod obrázky, hra na robota, triedenie podľa počtu slabík a pokusné čítanie MA-MA, SO-VA. Výzva: slabikové schody a prečo má malá rybička dlhšie slovo.", subor:"sjl-tlieskame.pdf"}
  ]},

{ id:"mat-pridavame", datum:"2026-10-14", predmet:"MAT", obr:"➕", kod:"MAT-CO-3",
  nazov:"Pridávame: koľko je spolu?",
  uvod:"Na jednom tanieri sú dve jahody, na druhom jedna. Koľko je spolu? Dieťa počíta jahody na tablete na úrovni Ľahšie, kde súčet nepresiahne štyri.",
  meta:["dieťa samo","2 minúty","tablet so zvukom"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie pojmov sčítanec, súčet, menšenec, menšiteľ, rozdiel“",
  bloky:[
    {typ:"aktivita", text:"Koľko jahôd je spolu?",
     hra:{druh:"sucet", urovne:[["●","Ľahšie"],["●●","Bežné"],["●●●","Výzva"]], predvolena:0, kol:4}},
    {typ:"rozhovor", zacni:"„Na lavičke sedeli dve deti a prišlo ešte jedno. Koľko ich sedí teraz?“",
     otazky:["Ako si to spočítal?","Koľko by ich bolo, keby prišli ešte dvaja?","Vymysli príbeh s pridávaním ty mne."],
     preteba:"Pridávanie je v škole začiatok sčítania. Nevadí, ak dieťa ráta všetko znova od jedna."},
    {typ:"tlac", urovne:3, text:"Pridávanie do 4: obťahovanie 1, 2, 3 a plus, jahody na tanieroch, veže z kociek a príbehy. Výzva: koľko treba pridať, domino so 4 bodkami a objav, že 1 + 3 je to isté ako 3 + 1.", subor:"mat-pridavame.pdf"}
  ]},

{ id:"anj-feelings", datum:"2026-09-30", predmet:"ANJ", obr:"😀", kod:"ANJ-PR-2",
  nazov:"How are you? I'm happy!",
  uvod:"„How are you?“ – „I'm happy!“ Dieťa sa naučí povedať, ako sa cíti: happy, sad, tired, hungry. Ťuknutím si slová vypočuje a potom ich ukazuje tvárou.",
  meta:["dieťa samo aj s rodičom","3 minúty","tablet so zvukom"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Porozumieť krátkym, veľmi jednoduchým otázkam a vetám za predpokladu, že sú povedané pomaly a zreteľne a sú sprevádzané vizuálnymi prostriedkami alebo gestami.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni na tvár a vypočuj si, ako sa to povie po anglicky.",
     slova:[["😀","I'm happy"],["😢","I'm sad"],["😴","I'm tired"],["😋","I'm hungry"]]},
    {typ:"spolu", text:"Hra na tváre: rodič povie „Show me happy!“ a dieťa sa usmeje, pri „sad“ sa zamračí. Potom dieťa ukáže tvár a rodič háda po anglicky."}
  ]},

/* ---------- 21. – 25. 9. 2026 ---------- */
{ id:"sjl-rymy", datum:"2026-09-23", predmet:"SJL", obr:"🐱", kod:"SJL-PP-2",
  nazov:"Rýmy: mačka – kačka, myš – ...?",
  uvod:"„Mačka a kačka znejú na konci rovnako. Čo sa rýmuje so slovom les?“ Pri rýmoch sa dieťa učí počúvať koniec slova.",
  meta:["spolu s rodičom","3 minúty","bez pomôcok"],
  stdn:"ŠVP SJL, Elementárne čítanie: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"hadanka", text:"Čo sa rýmuje so slovom les? Štekne a vrtí chvostom.", odpoved:"Pes 🐶"},
    {typ:"hadanka", text:"Čo sa rýmuje so slovom ruka? Je biela a pečie sa z nej chlieb.", odpoved:"Múka"},
    {typ:"hadanka", text:"Čo sa rýmuje so slovom domček? Cinká na bicykli.", odpoved:"Zvonček 🔔"},
    {typ:"rozhovor", zacni:"„Mačka, kačka, ... vymyslíš ešte jedno slovo, ktoré tak znie?“",
     otazky:["Rýmuje sa auto a lopta?","Vymysli rým na slovo myš.","Povieš mi básničku, ktorú poznáš zo školy?"],
     preteba:"Ak dieťa vymyslí slovo, ktoré neexistuje (napríklad „tačka“), je to v poriadku. Dôležité je, že počuje rovnaký koniec."},
    {typ:"tlac", urovne:3, text:"Spoj dvojice, ktoré sa rýmujú, čo sa nerýmuje, básničky bez posledného slova a hra na robota. Výzva: všetky rýmy na mak a čarovanie s prvou hláskou.", subor:"sjl-rymy.pdf"}
  ]},

{ id:"mat-4-5", datum:"2026-09-23", predmet:"MAT", obr:"✋", kod:"MAT-CO-1",
  nazov:"Čísla 4 a 5: kolesá a prsty",
  uvod:"Auto má štyri kolesá, ruka päť prstov. Dieťa hľadá veci, ktorých je štyri alebo päť, a počíta ich po jednej s ukazovaním prstom.",
  meta:["spolu s rodičom","5 minút","doma alebo vonku"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"hadanka", text:"Koľko kolies má auto?", odpoved:"Štyri 🚗"},
    {typ:"hadanka", text:"Koľko prstov máš na jednej ruke?", odpoved:"Päť ✋"},
    {typ:"hadanka", text:"Koľko nôh má stolička?", odpoved:"Väčšinou štyri 🪑"},
    {typ:"spolu", text:"Hľadajte spolu doma štvorice a pätice: 4 nohy stola, 5 lyžičiek v zásuvke, 4 rohy na okne. Za každú nájdenú vec dá dieťa fazuľku do misky. Koľko ich máte na konci?"},
    {typ:"tlac", urovne:3, text:"Štyri a päť: kocka, prsty, obkreslená ruka, veža z kociek a zvieratká so štyrmi nohami. Výzva: chyták s piatimi, prečo vidíme len dve kolesá a náramky s piatimi korálkami.", subor:"mat-4-5.pdf"}
  ]},

{ id:"anj-yes-no", datum:"2026-09-23", predmet:"ANJ", obr:"👍", kod:"ANJ-IN-2",
  nazov:"Yes or no? Is it a ball?",
  uvod:"Rodič ukáže vec a spýta sa po anglicky, napríklad „Is it a ball?“. Dieťa odpovie „Yes!“ alebo „No!“ a kývne alebo pokrúti hlavou.",
  meta:["spolu s rodičom","3 minúty","hračky"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Porozumieť krátkym, veľmi jednoduchým otázkam a vetám za predpokladu, že sú povedané pomaly a zreteľne a sú sprevádzané vizuálnymi prostriedkami alebo gestami.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni a vypočuj si slová po anglicky.",
     slova:[["👍","yes"],["👎","no"],["⚽","ball"],["🧸","teddy"],["🚗","car"]]},
    {typ:"hadanka", text:"Is it a ball? 🧸", napoveda:"Je to lopta?", odpoved:"No! It's a teddy – nie, je to macko"},
    {typ:"spolu", text:"Ukazujte hračky a pýtajte sa „Is it a car?“. Občas sa schválne pomýľte, deti to milujú. Potom sa pýta dieťa a odpovedáte vy."}
  ]},

/* ---------- 14. – 18. 9. 2026 ---------- */
{ id:"sjl-s-zaciatok", datum:"2026-09-16", predmet:"SJL", obr:"☀️", kod:"SJL-PP-2",
  nazov:"Prvá hláska: čo sa začína na S? Sss ako had",
  uvod:"Dieťa ťuká na obrázky, ktorých názov sa začína hláskou S, napríklad slon alebo sova. Každý obrázok sa po ťuknutí ozve, takže dieťa počuje, či má pravdu.",
  meta:["dieťa samo","2 minúty","tablet so zvukom"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"aktivita", text:"Ťukni na obrázky, ktoré sa začínajú na S. Keď ťukneš, obrázok sa ozve.",
     hra:{druh:"vyber", spravne:"S", polozky:[["☀️","slnko"],["🐘","slon"],["🍎","jablko"],["🦉","sova"],["🐶","pes"],["🧀","syr"],["🐟","ryba"],["🛷","sánky"]]}},
    {typ:"rozhovor", zacni:"„Sss, sss… kto takto syčí? Had! A na S sa začína aj slnko.“",
     otazky:["Čo okolo nás sa začína na S?","Počuješ S na začiatku alebo na konci slova pes?","Aká je prvá hláska v tvojom mene?"],
     preteba:"V prvých týždňoch sa deti učia počuť prvú hlásku slova. Písmeno ešte netreba poznať, stačí počuť zvuk."},
    {typ:"tlac", urovne:3, text:"Čo sa začína na sss, hadík a ulita na obťahovanie, hľadanie písmena S, sss alebo mmm. Výzva: sss na začiatku či na konci a hadia minúta.", subor:"sjl-s-zaciatok.pdf"}
  ]},

{ id:"mat-1-2-3", datum:"2026-09-16", predmet:"MAT", obr:"🐥", kod:"MAT-CO-1",
  nazov:"Jeden, dva, tri: koľko ich je?",
  uvod:"Jeden nos, dve oči, tri kolieska na trojkolke. Dieťa počíta malé skupinky vecí a ukazuje počet na prstoch. Pri malých počtoch sa časom naučí vidieť ich naraz.",
  meta:["spolu s rodičom","5 minút","drobnosti, lyžičky"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"hadanka", text:"Koľko nosov máš?", odpoved:"Jeden 👃"},
    {typ:"hadanka", text:"Koľko uší má zajačik?", odpoved:"Dve 🐰"},
    {typ:"hadanka", text:"Koľko kolies má trojkolka?", odpoved:"Tri – už to hovorí aj jej meno"},
    {typ:"spolu", text:"Hra „Blesk“: na chvíľu ukážte dlaň s jedným, dvoma alebo troma gombíkmi a zatvorte ju. Dieťa povie, koľko ich videlo, a ukáže to na prstoch."},
    {typ:"tlac", urovne:3, text:"Jeden, dva, tri: kocky, vyfarbovanie, čiarky a dvojice. Výzva: presne tri v rôznych podobách, uši a nohy, tvar s tromi rohmi a čo nepatrí.", subor:"mat-1-2-3.pdf"}
  ]},

{ id:"anj-toys", datum:"2026-09-16", predmet:"ANJ", obr:"🧸", kod:"ANJ-RE-2",
  nazov:"Toys: ball, doll, car, teddy",
  uvod:"Štyri hračky po anglicky: ball, doll, car, teddy. Dieťa si ich vypočuje a potom podáva hračky, ktoré rodič pomenuje po anglicky.",
  meta:["dieťa samo aj s rodičom","3 minúty","tablet so zvukom, hračky"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni na hračku a vypočuj si, ako sa povie po anglicky.",
     slova:[["⚽","ball"],["🪆","doll"],["🚗","car"],["🧸","teddy"],["🪁","kite"]]},
    {typ:"spolu", text:"Rozložte hračky na koberec. Rodič povie „Give me the car, please“ a dieťa ju podá. Keď to ide, môžete pridať „Where is the teddy?“."}
  ]},

/* ---------- 7. – 11. 9. 2026 ---------- */
{ id:"sjl-i", datum:"2026-09-09", predmet:"SJL", obr:"🔤", kod:"SJL-PP-2",
  nazov:"Hádanky na hlásku I",
  uvod:"„Je tenká a ostrá, má očko, ale nevidí. Čo je to?“",
  meta:["spolu s rodičom","2 minúty","bez pomôcok"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"hadanka", text:"Je tenká a ostrá, má očko, ale nevidí. Čo je to?", odpoved:"Ihla"},
    {typ:"hadanka", text:"Domček zo snehu a ľadu, bývajú v ňom ľudia na severe. Čo je to?", odpoved:"Iglu"},
    {typ:"hadanka", text:"Je malá a horúca, vyskočí z ohňa a hneď zhasne. Čo je to?", odpoved:"Iskra"},
    {typ:"rozhovor", zacni:"„Ja viem jedno slovo na I: ihrisko. Poznáš ešte iné?“",
     otazky:["Nájdeš slovo, kde je I na začiatku?","Je I aj v slove lipa? Kde?","Vymysli hádanku ty mne."],
     preteba:"V septembri ide len o hlásku, ktorú počujeme. Písmeno I deti ešte nemusia poznať. Nič neopravuj, len zopakuj slovo správne."},
    {typ:"tlac", urovne:3, text:"Hádanky, čo patrí k sebe, cestičky na uvoľnenie ruky, prvá hláska a koľko slov má veta. Výzva: i na konci slova a slovný vláčik.", subor:"sjl-i.pdf"}
  ]},

{ id:"mat-najvacsi", datum:"2026-09-09", predmet:"MAT", obr:"☕", kod:"MAT-CO-2",
  nazov:"Najväčší a najmenší: zoraď hrnčeky",
  uvod:"Dieťa zoradí hrnčeky, topánky alebo plyšáky od najmenšieho po najväčší. Pritom používa slová väčší, menší, najväčší a najmenší.",
  meta:["spolu s rodičom","5 minút","hrnčeky, topánky, hračky"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „aplikovanie metód porovnávania – väčší, menší, rovný, najväčší, najmenší“",
  bloky:[
    {typ:"spolu", text:"Postavte na stôl štyri rôzne hrnčeky alebo topánky celej rodiny. Dieťa ich zoradí od najmenšej po najväčšiu. Potom jednu vec schovajte a dieťa uhádne, ktorá chýba a kam patrila."},
    {typ:"rozhovor", zacni:"„Čia topánka je najväčšia? A čia najmenšia?“",
     otazky:["Ktorá vec je väčšia ako tvoja topánka?","Je niečo, čo je väčšie ako ocko?","Ako zistíš, ktorá ceruzka je najdlhšia?"],
     preteba:"Pri porovnávaní je dobré postaviť veci vedľa seba na jednu čiaru. Slovo „najväčší“ patrí vždy k celej skupine."},
    {typ:"tlac", urovne:3, text:"Najväčší a najmenší: lopty, domy, misky pre tri macky, pastelky a snehuliak. Výzva: pastelky, ktoré nezačínajú na jednom mieste, a prečo je macko raz veľký a raz malý.", subor:"mat-najvacsi.pdf"}
  ]},

{ id:"anj-name", datum:"2026-09-09", predmet:"ANJ", obr:"🏷️", kod:"ANJ-IN-1", slovnik:"start",
  nazov:"What's your name? My name is…",
  uvod:"„Hello! What's your name?“ – „My name is Bobo.“ Plyšák sa predstaví po anglicky a pýta sa dieťaťa na meno. Potom sa predstavia všetky hračky.",
  meta:["spolu s rodičom","3 minúty","plyšák alebo bábka"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Porozumieť krátkym, veľmi jednoduchým otázkam a vetám za predpokladu, že sú povedané pomaly a zreteľne a sú sprevádzané vizuálnymi prostriedkami alebo gestami.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni a vypočuj si otázku a odpoveď.",
     slova:[["❓","What's your name?"],["🙋","My name is Bobo"],["👋","Hello"],["😊","Nice to meet you"]]},
    {typ:"spolu", text:"Plyšák (napríklad medvedík Bobo) sa predstaví: „Hello, my name is Bobo. What's your name?“ Dieťa odpovie celou vetou. Potom dieťa vedie rozhovor za plyšáka a vy odpovedáte."}
  ]},

/* ---------- 2. – 4. 9. 2026 (začiatok školského roka) ---------- */
{ id:"sjl-zvuky", datum:"2026-09-02", predmet:"SJL", obr:"👂", kod:"SJL-PP-2",
  nazov:"Čo to šuchoce? Hra na zvuky",
  uvod:"Dieťa zavrie oči a háda, čo počuje: zvonenie kľúčov, šuchot papiera, kvapkanie vody. Na začiatku prvej triedy sa deti učia pozorne počúvať, z toho neskôr vyrastie počúvanie hlások.",
  meta:["spolu s rodičom","5 minút","kľúče, papier, lyžička, pohár"],
  stdn:"ŠVP SJL, Elementárne čítanie: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"spolu", text:"Dieťa zavrie oči. Vy urobíte zvuk: zacinkáte kľúčmi, pokrčíte papier, ťuknete lyžičkou o pohár, zatlieskate. Dieťa háda, čo to bolo. Potom robí zvuky dieťa a hádate vy."},
    {typ:"rozhovor", zacni:"„Pst, buďme na chvíľu úplne ticho. Čo všetko počuješ?“",
     otazky:["Ktorý zvuk bol najtichší a ktorý najhlasnejší?","Aký zvuk robí had? A včela?","Počuješ rozdiel medzi „mak“ a „pak“?"],
     preteba:"Táto hra pripravuje na čítanie: kto vie dobre počúvať zvuky, ľahšie potom počuje hlásky v slovách."},
    {typ:"tlac", urovne:3, text:"Zvieratká a ich zvuky, čo je hlasnejšie, rovnaký obrázok, tlieskanie a rozdiely. Výzva: zvuková pamäť a od najtichšieho po najhlasnejšie.", subor:"sjl-zvuky.pdf"}
  ]},

{ id:"mat-viac-menej", datum:"2026-09-02", predmet:"MAT", obr:"🍪", kod:"MAT-CO-2",
  nazov:"Kde je viac? Porovnávame sušienky",
  uvod:"Na dvoch tanieroch sú sušienky. Dieťa porovná, kde je viac, a vyberie znak. Ak znaky ešte nepozná, stačí, keď povie viac, menej alebo rovnako, a znak mu ukážete vy.",
  meta:["dieťa samo","2 minúty","tablet so zvukom"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „aplikovanie metód porovnávania – väčší, menší, rovný, najväčší, najmenší“",
  bloky:[
    {typ:"aktivita", text:"Porovnaj sušienky na tanieroch.",
     hra:{druh:"porovnaj", urovne:[["●","Ľahšie"],["●●","Bežné"],["●●●","Výzva"]], predvolena:0, kol:4}},
    {typ:"spolu", text:"Prestierame: dieťa dá ku každému tanieru jednu lyžičku. Zostali lyžičky navyše, alebo nejaká chýba? Takto sa dá porovnať aj bez počítania, len priraďovaním."},
    {typ:"tlac", urovne:3, text:"Kde je viac, menej a rovnako, bez počítania: priraďovanie zajkov a mrkiev, prestieranie, hore a dole. Výzva: chyták s veľkými a malými balónmi a tretí spôsob, ako urobiť rovnako.", subor:"mat-viac-menej.pdf"}
  ]},

{ id:"anj-hello", datum:"2026-09-02", predmet:"ANJ", obr:"👋", kod:"ANJ-IN-1", slovnik:"start",
  nazov:"Hello! Goodbye! Prvé anglické slová",
  uvod:"Hello, goodbye, good morning, good night. Dieťa si pozdravy vypočuje a celý deň ich môže používať: ráno „Good morning!“, večer „Good night!“.",
  meta:["dieťa samo aj s rodičom","2 minúty","tablet so zvukom"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni na obrázok a vypočuj si pozdrav po anglicky.",
     slova:[["👋","hello"],["🌅","good morning"],["🌙","good night"],["🚪","goodbye"]]},
    {typ:"spolu", text:"Celý deň sa zdravte po anglicky: pri raňajkách „Good morning!“, pri odchode „Goodbye!“, pred spaním „Good night!“. Kto si spomenie prvý, má bod."}
  ]}

];
