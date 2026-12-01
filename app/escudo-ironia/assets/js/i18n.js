/* El escudo de la ironía · idioma (castellano / català)
   El castellano está escrito en el HTML; aquí va el catalán de los textos fijos
   (data-i18n = contenido, data-i18n-ph = placeholder, data-i18n-aria = aria-label).
   Los textos de app.js usan EI.L(es, ca) y las situaciones, escenas-ca.js.
   Idioma: #ca o ?lang=ca en la URL (desde el hub: #/tool/escudo_ironia/ca) o el
   último elegido con el selector ES/CA, guardado en este dispositivo. */
(function (g) {
  "use strict";
  var KEY = "escudo_ironia_lang";
  var CA = {
    brand2: "L'escut de la ironia",
    langAria: "Idioma",
    eyebrow: "Entrenament de respostes",
    h1: "L'escut<br>de la <span class=\"acc\">ironia</span>",
    heroTag: "Quan et piquen, cerquen una cosa: veure't enfadat. Aquí entrenes a no donar-los-la, amb calma, amb humor i amb estil.",
    tabsAria: "Seccions",
    tabComo: "🛡️ Com funciona",
    tabEntrenar: "🎯 Entrenar",
    tabFrases: "💬 Les meves frases",
    tabReal: "📓 Ho vaig fer servir de veres",
    tabFamilia: "👪 Família",

    h2Por: "Per què et piquen?",
    pPor: "Quan algú et pica (un renou, una mentida perquè el corregeixis, un comentari), no ho fa per tu. Ho fa pel <b>públic</b>. Funciona com un triangle:",
    capMal: "Si t'enfades o corregeixes",
    titMal: "El qui pica pica, tu t'enfades, el públic riu de tu i el qui pica guanya punts i ho repeteix.",
    capBien: "Si respons amb calma i ironia",
    titBien: "Tu respons tranquil mirant el públic, el públic riu amb tu i el qui pica es queda tot sol.",
    svgPica: "Pica", svgTu: "Tu", svgPublico: "Públic", svgPica2: "Pica", svgTu2: "Tu", svgPublico2: "Públic",
    svgGana: "guanya punts i ho repeteix", svgJuntos: "riu amb tu", svgSolo: "es queda tot sol",
    nota: "Sense enrabiada no hi ha espectacle. I sense espectacle, picar-te deixa de ser divertit.",
    h2Claves: "Les 3 claus de l'escut",
    clave1: "<b>Pausa.</b> Una respiració. Espatlles avall, aire pel nas i el deixes anar a poc a poc. Primer et calmes tu; si no, la frase surt amb ràbia.",
    clave2: "<b>Frase curta i irònica.</b> Dius el contrari del que penses, tranquil i amb mig somriure: «Uf, com m'encanta aquest renou», «Ah, jo també t'estim», «Ets el rei de l'humor».",
    clave3: "<b>Mirada al grup.</b> No el mires a ell als ulls: mires els altres, com dient «quina cosa, eh?». Així ells riuen amb tu i ell es queda tot sol. I tornes al que feies.",
    h2Estilo: "Ironia amb estil, no ironia que fa mal",
    okTit: "✅ Amb estil",
    okP: "Curta, tranquil·la, una mica absurda. Fa gràcia a tothom i no insulta. Exemple: «Quina cançó tan bonica, l'has composta tu?».",
    noTit: "❌ Que fa mal",
    noP: "Es burla de com és l'altre (la seva cara, el seu cos, la seva família) o duu ràbia a dins. Llavors el qui ataca passes a ser tu, i la cosa puja.",
    h2Sem: "El semàfor",
    semV: "<b>Verd: et piquen.</b> Renous, mentides perquè corregeixis, malnoms, rialletes. Escut d'ironia.",
    semA: "<b>Groc: et toquen les coses o insisteixen molt.</b> Primer calma i frase; si no s'atura, t'allunyes o ho dius a un adult.",
    semR: "<b>Vermell: no és una broma.</b> T'empenyen, et peguen, t'amenacen o passa cada dia. La ironia no serveix: ho contes a un adult. Això no és acusar, és demanar ajuda.",
    ctaEmpezar: "Començar a entrenar 🎯",

    h2Elige: "Tria una situació",
    subElige: "Cada situació té diverses respostes. Veuràs cap a on va cada una. Pots provar-les totes.",
    btnAzar: "🎲 Una a l'atzar",

    h2Frases: "La meva col·lecció de frases",
    subFrases: "Les frases que t'agraden, per tenir-les a punt. Les que et surtin amb més naturalitat són les millors. Repassa-les abans d'anar a l'escola.",
    lblNueva: "Escriu la teva pròpia frase",
    phNueva: "Escriu la teva pròpia frase…",
    btnGuardar: "Guardar",
    h3Ideas: "Idees per agafar",
    subIdeas: "Toca l'estrella ☆ per passar-les a la teva col·lecció.",

    h2Real: "Ho vaig fer servir de veres",
    subReal: "Quan facis servir el teu escut a l'escola, apunta-ho aquí. Encara que no surti perfecte: provar-ho ja compta (i dona més punts que entrenar).",
    lblLugar: "On va passar?",
    optAula: "A classe", optPatio: "Al pati", optAmigos: "Amb els amics", optComedor: "Al menjador", optOtro: "A un altre lloc",
    lblPica: "Què varen fer o dir?",
    lblDije: "Què vares contestar tu?",
    lgPausa: "Vares fer la pausa abans?",
    pSi: "Sí", pPoco: "Un poc", pNo: "No",
    lgMirada: "A qui vares mirar?",
    mGrupo: "Als altres", mOjos: "A ell", mSuelo: "A terra", mNose: "No me'n record",
    lgFinal: "Com va acabar?",
    fApago: "Es va apagar 🟢", fIgual: "Més o menys igual 🟡", fSubio: "Va pujar 🔴", fAdulto: "Vaig demanar ajuda a un adult 🔵",
    lblAntes: "Quant et va picar per dins?",
    lblDespues: "I com et vares quedar després? (0 = molt tranquil, 10 = molt enfadat)",
    lblAliado: "Algú va riure amb tu o et va ajudar? (els teus aliats)",
    phAliado: "Opcional",
    btnGuardarReal: "Guardar (+15 ⭐)",
    h3Veces: "Les meves vegades de veres",

    h2Familia: "Per a la família",
    fam1: "Aquesta eina serveix perquè el vostre fill pugui practicar, en un lloc tranquil, situacions que a l'escola viu amb molta activació, i així anar construint respostes que després li surtin amb més naturalitat en el dia a dia.",
    fam2: "La idea de fons és senzilla. Moltes de les provocacions entre iguals es mantenen perquè la reacció del nin (enfadar-se, corregir, explicar que és injust) fa riure el grup i dona protagonisme al qui provoca. Quan la resposta és tranquil·la, breu i amb un punt d'humor, i a més dirigeix la mirada a la resta del grup i no al qui provoca, el grup tendeix a riure amb ell, el qui provoca es queda sense públic i la conducta perd sentit.",
    fam3: "Per això entrenam tres coses: una pausa per baixar l'activació abans de respondre, una frase irònica amable (mai ferint) i la mirada cap al grup.",
    famH1: "Com el podeu acompanyar",
    famL1: "Practicau qualque situació junts, de tant en tant, fent vosaltres de company que provoca, amb to de joc.",
    famL2: "Quan us conti qualque cosa de l'escola, valorau l'intent més que el resultat: «Vares fer la pausa, això ja és molt».",
    famL3: "Convé parar atenció que la ironia no es converteixi en una manera de fer mal; si notau ràbia en les frases, tornau a la pausa.",
    famL4: "Ajudau-lo a fixar-se en qui riu amb ell o l'ajuda. Aquests són els seus aliats, i és important que també els vegi.",
    famH2: "El que aquesta eina no substitueix",
    fam4: "Si hi ha agressions físiques, amenaces, exclusió sistemàtica o la situació es repeteix cada dia, ja no parlam d'una cosa que el nin hagi de resoldre tot sol amb recursos propis. En aquest cas cal comunicar-ho al tutor o tutora i al centre, que tenen la responsabilitat d'intervenir. A l'aplicació això apareix com el «semàfor vermell».",
    fam5: "Qualsevol dubte o qualsevol cosa que observeu a casa, me la podeu comentar a la consulta.",
    h3Reset: "Reiniciar",
    subReset: "Esborra el progrés d'aquesta eina en aquest dispositiu (punts, frases i registres).",
    btnReset: "Esborrar el progrés"
  };

  function inicial() {
    try {
      if (/(^#|[#&])ca\b/.test(location.hash) || /[?&]lang=ca\b/.test(location.search)) { localStorage.setItem(KEY, "ca"); return "ca"; }
      if (/(^#|[#&])es\b/.test(location.hash) || /[?&]lang=es\b/.test(location.search)) { localStorage.setItem(KEY, "es"); return "es"; }
      return localStorage.getItem(KEY) === "ca" ? "ca" : "es";
    } catch (e) { return /ca\b/.test(location.hash) ? "ca" : "es"; }
  }

  var EI = { lang: inicial(), _subs: [] };
  EI.L = function (es, ca) { return EI.lang === "ca" && ca != null ? ca : es; };
  EI.onChange = function (fn) { EI._subs.push(fn); };
  function cada(sel, fn) { var els = document.querySelectorAll(sel); for (var i = 0; i < els.length; i++) fn(els[i]); }
  EI.aplicar = function () {
    var ca = EI.lang === "ca";
    document.documentElement.lang = EI.lang;
    document.title = EI.L("El escudo de la ironía · APRENS", "L'escut de la ironia · APRENS");
    cada("[data-i18n]", function (el) {
      var k = el.getAttribute("data-i18n");
      if (el._es == null) el._es = el.innerHTML;
      el.innerHTML = ca && CA[k] != null ? CA[k] : el._es;
    });
    cada("[data-i18n-ph]", function (el) {
      var k = el.getAttribute("data-i18n-ph");
      if (el._esPh == null) el._esPh = el.getAttribute("placeholder") || "";
      el.setAttribute("placeholder", ca && CA[k] != null ? CA[k] : el._esPh);
    });
    cada("[data-i18n-aria]", function (el) {
      var k = el.getAttribute("data-i18n-aria");
      if (el._esAria == null) el._esAria = el.getAttribute("aria-label") || "";
      el.setAttribute("aria-label", ca && CA[k] != null ? CA[k] : el._esAria);
    });
    cada(".lang [data-lang]", function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === EI.lang)); });
  };
  EI.set = function (l) {
    EI.lang = l === "ca" ? "ca" : "es";
    try { localStorage.setItem(KEY, EI.lang); } catch (e) { /* sin almacenamiento */ }
    EI.aplicar();
    EI._subs.forEach(function (fn) { try { fn(EI.lang); } catch (e) { /* un fallo no bloquea el resto */ } });
  };

  EI.aplicar();
  cada(".lang [data-lang]", function (b) { b.addEventListener("click", function () { EI.set(this.getAttribute("data-lang")); }); });
  g.EI = EI;
})(window);
