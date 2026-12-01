/* ============================================================================
   El escudo de la ironía · APRENS (TEC · AIS)
   ----------------------------------------------------------------------------
   Para chicos y chicas de 9 a 12 años a los que los compañeros pican (ruidos,
   mentiras para que corrijan, comentarios) y que reaccionan con enfado, lo que
   mantiene la provocación (el grupo ríe, el que pica gana protagonismo).
   Se entrena: 1) PAUSA (una respiración, termómetro), 2) FRASE irónica amable
   y 3) MIRADA al grupo, no al que pica. Cada respuesta muestra hacia dónde
   deriva la situación. Incluye el semáforo (rojo = adulto), colección de
   frases y registro de usos reales (con aliados). Los puntos nunca se restan.
   Se guarda en el núcleo APRENS (aprens_db) para exportar al psicólogo.
   ============================================================================ */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var TOOL = "escudo_ironia";
  var EI = window.EI || { lang: "es", L: function (es) { return es; }, onChange: function () {} };
  var L = EI.L;
  /* Las situaciones se escriben en castellano (escenas.js); en catalán se toman
     los textos de escenas-ca.js y se conservan res/best/semáforo del castellano. */
  var ES_ESC = window.ESCUDO_ESCENAS || [], ES_LUG = window.ESCUDO_LUGARES || {}, ES_MIR = window.ESCUDO_MIRADAS || [];
  var CA = window.ESCUDO_CA || { escenas: {}, lugares: {}, miradas: {} };
  var ESCENAS, LUGARES, MIRADAS;
  function localizar() {
    var ca = EI.lang === "ca";
    ESCENAS = ES_ESC.map(function (e) {
      var t = ca && CA.escenas[e.id];
      if (!t) return e;
      return { id: e.id, lugar: e.lugar, emoji: e.emoji, semaforo: e.semaforo,
        titulo: t.titulo, situacion: t.situacion, pica: t.pica, aprende: t.aprende, frases: t.frases || [],
        opciones: e.opciones.map(function (o, i) { var c = t.opciones[i] || {}; return { t: c.t || o.t, deriva: c.deriva || o.deriva, res: o.res, best: o.best }; }) };
    });
    LUGARES = {};
    Object.keys(ES_LUG).forEach(function (k) { LUGARES[k] = { emoji: ES_LUG[k].emoji, nombre: (ca && CA.lugares[k]) || ES_LUG[k].nombre }; });
    MIRADAS = ES_MIR.map(function (m) { var c = ca && CA.miradas[m.id]; return c ? { id: m.id, ok: m.ok, t: c.t, deriva: c.deriva } : m; });
  }
  localizar();
  if (window.Aprens) Aprens.config({ toolId: TOOL, toolName: "El escudo de la ironía", toolVersion: 1 });

  function ymd() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var _uidc = 0;
  function uid(pre) { _uidc++; return pre + Date.now() + "_" + _uidc; }
  function barajar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function escenaEs(id) { for (var i = 0; i < ES_ESC.length; i++) if (ES_ESC[i].id === id) return ES_ESC[i]; return null; }
  function escenaPorId(id) { for (var i = 0; i < ESCENAS.length; i++) if (ESCENAS[i].id === id) return ESCENAS[i]; return null; }

  /* ---------- almacenamiento ---------- */
  function allRecords() { return window.Aprens ? Aprens.history() : []; }
  function byKind(k) { return allRecords().filter(function (r) { return r.kind === k; }); }
  function saveRec(rec) { if (window.Aprens) Aprens.save(rec, { append: true }); return rec; }
  function removeRecord(id) {
    try {
      var raw = localStorage.getItem("aprens_db"); if (!raw) return;
      var d = JSON.parse(raw); var b = d.tools && d.tools[TOOL]; if (!b) return;
      b.records = b.records.filter(function (r) { return r.id !== id; });
      d.actualizado = new Date().toISOString();
      localStorage.setItem("aprens_db", JSON.stringify(d));
    } catch (e) { /* sin almacenamiento: no pasa nada */ }
  }
  function borrarTodo() {
    try {
      var raw = localStorage.getItem("aprens_db"); if (!raw) return;
      var d = JSON.parse(raw); var b = d.tools && d.tools[TOOL]; if (!b) return;
      b.records = [];
      d.actualizado = new Date().toISOString();
      localStorage.setItem("aprens_db", JSON.stringify(d));
    } catch (e) { /* idem */ }
  }

  function getFrases() { return byKind("frase").sort(function (a, b) { return (a.ts || 0) - (b.ts || 0); }); }
  function fraseGuardada(texto) { var t = texto.trim().toLowerCase(); return getFrases().filter(function (f) { return f.texto.trim().toLowerCase() === t; })[0] || null; }
  /* Guarda una frase propia. Los +5 se anotan aparte (fraseCreada) para que
     quitarla de la colección no reste puntos ni volver a añadirla los duplique. */
  function nuevaPropia(texto, escenaId) {
    saveRec({ id: uid("fr_"), kind: "frase", ts: Date.now(), date: ymd(), texto: texto, origen: "propia", escenaId: escenaId || "" });
    var t = texto.trim().toLowerCase();
    var ya = byKind("fraseCreada").some(function (c) { return String(c.texto).trim().toLowerCase() === t; });
    if (!ya) saveRec({ id: uid("fc_"), kind: "fraseCreada", ts: Date.now(), date: ymd(), texto: texto });
    return !ya;
  }
  function practicadas() { var m = {}; byKind("practica").forEach(function (p) { m[p.escenaId] = (m[p.escenaId] || 0) + 1; }); return m; }

  /* ---------- puntos y rangos (nunca se restan) ---------- */
  var RANGOS = [
    { min: 0, n: ["Aprendiz del escudo", "Aprenent de l'escut"], e: "🌱" },
    { min: 40, n: ["Escudero tranquilo", "Escuder tranquil"], e: "🛡️" },
    { min: 110, n: ["Caballero de la calma", "Cavaller de la calma"], e: "🐢" },
    { min: 220, n: ["Maestro de la ironía", "Mestre de la ironia"], e: "🎩" },
    { min: 380, n: ["Leyenda del estilo", "Llegenda de l'estil"], e: "👑" }
  ];
  function nomRango(r) { return L(r.n[0], r.n[1]); }
  function puntos() {
    var p = 0;
    byKind("practica").forEach(function (r) { p += Number(r.pts) || 0; });
    p += byKind("real").length * 15;
    p += byKind("fraseCreada").length * 5;
    return p;
  }
  function rango(p) { var r = RANGOS[0]; RANGOS.forEach(function (x) { if (p >= x.min) r = x; }); return r; }
  function siguiente(p) { for (var i = 0; i < RANGOS.length; i++) if (RANGOS[i].min > p) return RANGOS[i]; return null; }

  function renderPlayer() {
    var p = puntos(), r = rango(p), s = siguiente(p);
    var pct = s ? Math.round((p - r.min) / (s.min - r.min) * 100) : 100;
    var nPract = Object.keys(practicadas()).length, nReal = byKind("real").length;
    $("#player").innerHTML =
      '<div class="pl-rango"><span class="pl-emoji" aria-hidden="true">' + r.e + '</span><div><b>' + esc(nomRango(r)) + '</b>' +
      '<span class="pl-pts">' + p + ' ⭐</span></div></div>' +
      '<div class="pl-barra" role="progressbar" aria-label="' + L("Progreso hasta el siguiente rango", "Progrés fins al rang següent") + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></div>' +
      '<p class="pl-sig">' + (s ? L("Siguiente: ", "Següent: ") + s.e + " " + esc(nomRango(s)) + " (" + s.min + " ⭐)" : L("¡Rango máximo!", "Rang màxim!")) +
      ' · ' + nPract + "/" + ESCENAS.length + L(" situaciones · ", " situacions · ") + nReal +
      (nReal === 1 ? L(" vez de verdad", " vegada de veres") : L(" veces de verdad", " vegades de veres")) + "</p>";
  }

  var toastT;
  function toast(msg) {
    var t = $("#toast"); t.textContent = msg; t.classList.add("on");
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("on"); }, 2600);
  }

  /* ============================================================
     PESTAÑAS
     ============================================================ */
  var tabs = $$('[role="tab"]');
  function irA(nombre, foco) {
    tabs.forEach(function (t) {
      var on = t.id === "tab-" + nombre;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      $("#" + t.getAttribute("aria-controls")).hidden = !on;
      if (on && foco) t.focus();
    });
    if (nombre === "frases") renderFrases();
    if (nombre === "real") renderReal();
    if (nombre === "entrenar" && !runState) renderLista();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { irA(t.id.replace("tab-", "")); });
    t.addEventListener("keydown", function (e) {
      var j = null;
      if (e.key === "ArrowRight") j = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft") j = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") j = 0;
      else if (e.key === "End") j = tabs.length - 1;
      if (j !== null) { e.preventDefault(); irA(tabs[j].id.replace("tab-", ""), true); }
    });
  });
  $$("[data-ir]").forEach(function (b) {
    b.addEventListener("click", function () { irA(b.getAttribute("data-ir"), true); window.scrollTo(0, $(".tabs").offsetTop - 60); });
  });

  /* ============================================================
     LISTA DE SITUACIONES
     ============================================================ */
  function semTxt(k) { return L("Semáforo ", "Semàfor ") + ({ verde: L("verde", "verd"), amarillo: L("amarillo", "groc"), rojo: L("rojo", "vermell") })[k]; }
  function renderLista() {
    var hechas = practicadas();
    var html = "";
    Object.keys(LUGARES).forEach(function (k) {
      var del = ESCENAS.filter(function (e) { return e.lugar === k; });
      if (!del.length) return;
      html += '<h3 class="lugar-h">' + LUGARES[k].emoji + " " + esc(LUGARES[k].nombre) + '</h3><div class="grid-esc">';
      del.forEach(function (e) {
        var n = hechas[e.id] || 0;
        html += '<button type="button" class="esc-card' + (n ? " hecha" : "") + '" data-esc="' + e.id + '">' +
          '<span class="esc-emoji" aria-hidden="true">' + e.emoji + '</span>' +
          '<span class="esc-t">' + esc(e.titulo) + '</span>' +
          '<span class="sem sem-' + e.semaforo + '"><span class="luz" aria-hidden="true"></span>' + semTxt(e.semaforo) + '</span>' +
          (n ? '<span class="esc-ok">✓ ' + (n === 1 ? L("hecha", "feta") : L("hecha " + n + " veces", "feta " + n + " vegades")) + '</span>' : "") +
          '</button>';
      });
      html += "</div>";
    });
    $("#listaEscenas").innerHTML = html;
    $$("[data-esc]", $("#listaEscenas")).forEach(function (b) {
      b.addEventListener("click", function () { abrirEscena(b.getAttribute("data-esc")); });
    });
  }
  $("#btnAzar").addEventListener("click", function () {
    var hechas = practicadas();
    var pend = ESCENAS.filter(function (e) { return !hechas[e.id]; });
    var pool = pend.length ? pend : ESCENAS;
    abrirEscena(pool[Math.floor(Math.random() * pool.length)].id);
  });

  /* ============================================================
     UNA SITUACIÓN
     ============================================================ */
  var runState = null;
  var RES = {
    sube: { c: "fb-sube", t: ["🔴 El conflicto sube", "🔴 El conflicte puja"] },
    medio: { c: "fb-medio", t: ["🟡 Se apaga a medias", "🟡 S'apaga a mitges"] },
    estilo: { c: "fb-estilo", t: ["🟢 ¡Escudo activado!", "🟢 Escut activat!"] },
    ayuda: { c: "fb-ayuda", t: ["🔵 Te cuidas: bien hecho", "🔵 Et cuides: ben fet"] }
  };

  var respiraT = [];
  function pararRespira() { respiraT.forEach(clearTimeout); respiraT = []; }
  function abrirEscena(id) {
    var e = escenaPorId(id); if (!e) return;
    pararRespira();
    runState = { e: e, paso: "pausa", intentos: 0, elegidas: [], primera: null, acierto: false,
      miradaIntentos: 0, mirada: null, termo: 5, guardado: false, pts: 0,
      orden: barajar(e.opciones.map(function (_, i) { return i; })),
      ordenMir: barajar(MIRADAS.map(function (_, i) { return i; })) };
    $("#lista").hidden = true;
    $("#escena").hidden = false;
    pintarEscena();
    var h = $("#escTitulo"); if (h) { h.focus(); h.scrollIntoView({ block: "center" }); }
  }
  function cerrarEscena() {
    pararRespira();
    runState = null;
    $("#escena").hidden = true; $("#escena").innerHTML = "";
    $("#lista").hidden = false;
    renderLista();
    $("#btnAzar").focus();
  }

  function cabecera(e) {
    return '<button type="button" class="volver" id="btnVolver">' + L("← Situaciones", "← Situacions") + '</button>' +
      '<p class="esc-meta">' + LUGARES[e.lugar].emoji + " " + esc(LUGARES[e.lugar].nombre) +
      ' · <span class="sem sem-' + e.semaforo + '"><span class="luz" aria-hidden="true"></span>' + semTxt(e.semaforo) + "</span></p>" +
      '<h2 id="escTitulo" tabindex="-1">' + e.emoji + " " + esc(e.titulo) + "</h2>" +
      '<p class="situ">' + esc(e.situacion) + "</p>" +
      '<div class="bocadillo"><span class="sr">' + L("Lo que te dicen o hacen: ", "El que et diuen o fan: ") + '</span>' + esc(e.pica) + "</div>";
  }

  function pintarEscena() {
    var s = runState, e = s.e, html = cabecera(e);

    if (s.paso === "pausa") {
      html += '<div class="paso"><h3>' + L("Paso 1 · La pausa", "Pas 1 · La pausa") + '</h3>' +
        '<div class="termo"><label for="termo">' + L("¿Cuánto te picaría esto por dentro?", "Quant et picaria això per dins?") + '</label> <output id="oTermo" for="termo">' + s.termo + '</output>/10' +
        '<input type="range" id="termo" min="0" max="10" value="' + s.termo + '"></div>' +
        '<p>' + L("Antes de contestar, una respiración: hombros abajo, aire por la nariz y lo sueltas despacio.", "Abans de contestar, una respiració: espatlles avall, aire pel nas i el deixes anar a poc a poc.") + '</p>' +
        '<div class="respira" id="respira" aria-hidden="true"><span></span></div>' +
        '<p class="respira-txt" id="respiraTxt" role="status"></p>' +
        '<button type="button" class="cta" id="btnPausa">' + L("Hago la pausa 🫁", "Faig la pausa 🫁") + '</button></div>';
    } else {
      html += '<div class="paso"><h3>' + L("Paso 2 · ¿Qué contestas?", "Pas 2 · Què contestes?") + '</h3><div class="opciones" id="opciones">';
      s.orden.forEach(function (i) {
        var o = e.opciones[i], ya = s.elegidas.indexOf(i) >= 0;
        html += '<button type="button" class="opcion' + (ya ? " elegida " + RES[o.res].c : "") + '" data-op="' + i + '"' +
          (s.acierto ? " disabled" : "") + (ya ? ' aria-pressed="true"' : "") + ">" + esc(o.t) + "</button>";
      });
      html += "</div>";
      var ult = s.elegidas[s.elegidas.length - 1];
      if (ult != null) {
        var oo = e.opciones[ult];
        html += '<div class="fb ' + RES[oo.res].c + '" id="fbOp" tabindex="-1"><h4>' + L(RES[oo.res].t[0], RES[oo.res].t[1]) + "</h4>" +
          "<p><b>" + L("Hacia dónde va:", "Cap a on va:") + "</b> " + esc(oo.deriva) + "</p>";
        if (!oo.best) html += '<button type="button" class="btn" id="btnOtra">' + L("Probar otra respuesta", "Provar una altra resposta") + '</button>';
        else if (s.paso === "opcion") html += '<button type="button" class="cta" id="btnSeguir">' + (e.semaforo === "rojo" ? L("Terminar", "Acabar") : L("Siguiente: la mirada 👀", "Següent: la mirada 👀")) + "</button>";
        html += "</div>";
      }
      html += "</div>";

      if (s.paso === "mirada" || (s.paso === "final" && e.semaforo !== "rojo")) {
        html += '<div class="paso"><h3 id="hMirada" tabindex="-1">' + L("Paso 3 · Dices tu frase. ¿A dónde miras?", "Pas 3 · Dius la teva frase. On mires?") + '</h3><div class="opciones" id="miradas">';
        s.ordenMir.forEach(function (i) {
          var m = MIRADAS[i], sel = s.mirada === m.id;
          html += '<button type="button" class="opcion' + (sel ? " elegida " + (m.ok ? "fb-estilo" : "fb-sube") : "") + '" data-mir="' + i + '"' +
            (s.paso === "final" ? " disabled" : "") + (sel ? ' aria-pressed="true"' : "") + ">" + esc(m.t) + "</button>";
        });
        html += "</div>";
        if (s.mirada) {
          var mm = MIRADAS.filter(function (x) { return x.id === s.mirada; })[0];
          html += '<div class="fb ' + (mm.ok ? "fb-estilo" : "fb-sube") + '" id="fbMir" tabindex="-1"><h4>' + (mm.ok ? L("🟢 Mirada de escudo", "🟢 Mirada d'escut") : L("🔴 Así pierde fuerza", "🔴 Així perd força")) + "</h4><p>" + esc(mm.deriva) + "</p>" +
            (mm.ok ? "" : '<p class="sub">' + L("Prueba otra.", "Prova'n una altra.") + '</p>') + "</div>";
        }
        html += "</div>";
      }

      if (s.paso === "final") {
        html += '<div class="paso final"><h3 id="hFinal" tabindex="-1">' + L("🏅 Situación superada · +", "🏅 Situació superada · +") + s.pts + " ⭐</h3>" +
          '<p class="aprende">' + esc(e.aprende) + "</p>";
        if (e.frases && e.frases.length) {
          html += "<h4>" + L("Frases para tu colección", "Frases per a la teva col·lecció") + "</h4><ul class='frases-lista'>";
          e.frases.forEach(function (f) { html += liFrase(f, e.id); });
          html += "</ul>";
          html += '<form id="formPropia" class="fila-form"><label for="propia">' + L("¿Cómo lo dirías tú, con tus palabras?", "Com ho diries tu, amb les teves paraules?") + '</label>' +
            '<input id="propia" maxlength="120" autocomplete="off" placeholder="' + L("Mi frase…", "La meva frase…") + '"><button type="submit" class="btn">Guardar (+5 ⭐)</button></form>';
        }
        html += '<div class="botones"><button type="button" class="cta" id="btnSig">' + L("Otra situación 🎲", "Una altra situació 🎲") + '</button>' +
          '<button type="button" class="btn" id="btnLista">' + L("Volver a la lista", "Tornar a la llista") + '</button></div></div>';
      }
    }

    $("#escena").innerHTML = html;
    enlazarEscena();
  }

  function liFrase(texto, origen) {
    var g = fraseGuardada(texto);
    return '<li><span>«' + esc(texto) + '»</span><button type="button" class="estrella" data-frase="' + esc(texto) + '" data-origen="' + esc(origen) + '" aria-pressed="' + (g ? "true" : "false") + '" aria-label="' + (g ? L("Quitar de mi colección", "Llevar de la meva col·lecció") : L("Guardar en mi colección", "Guardar a la meva col·lecció")) + ": " + esc(texto) + '">' + (g ? "★" : "☆") + "</button></li>";
  }
  function enlazarEstrellas(raiz, despues) {
    $$(".estrella", raiz).forEach(function (b) {
      b.addEventListener("click", function () {
        var t = b.getAttribute("data-frase"), g = fraseGuardada(t);
        if (g) removeRecord(g.id);
        else saveRec({ id: uid("fr_"), kind: "frase", ts: Date.now(), date: ymd(), texto: t, origen: b.getAttribute("data-origen") || "idea" });
        var on = !g;
        b.setAttribute("aria-pressed", on ? "true" : "false");
        b.setAttribute("aria-label", (on ? L("Quitar de mi colección", "Llevar de la meva col·lecció") : L("Guardar en mi colección", "Guardar a la meva col·lecció")) + ": " + t);
        b.textContent = on ? "★" : "☆";
        if (despues) despues();
      });
    });
  }

  function enlazarEscena() {
    var s = runState, e = s.e;
    $("#btnVolver").addEventListener("click", cerrarEscena);

    var termo = $("#termo");
    if (termo) termo.addEventListener("input", function () { s.termo = Number(termo.value); $("#oTermo").textContent = termo.value; });

    var bp = $("#btnPausa");
    if (bp) bp.addEventListener("click", function () {
      bp.disabled = true;
      var r = $("#respira"), txt = $("#respiraTxt");
      r.classList.add("on");
      txt.textContent = L("Coge aire por la nariz…", "Agafa aire pel nas…");
      pararRespira();
      respiraT = [
        setTimeout(function () { txt.textContent = L("…y suéltalo despacio. Hombros abajo.", "…i deixa'l anar a poc a poc. Espatlles avall."); }, 2500),
        setTimeout(function () { if (runState !== s) return; s.paso = "opcion"; pintarEscena(); var o = $(".opcion", $("#opciones")); if (o) o.focus(); }, 5500)
      ];
    });

    $$("[data-op]", $("#escena")).forEach(function (b) {
      b.addEventListener("click", function () {
        var i = Number(b.getAttribute("data-op")), o = e.opciones[i];
        s.intentos++;
        if (s.primera === null) s.primera = o.res;
        s.elegidas = s.elegidas.filter(function (x) { return x !== i; }).concat([i]);
        if (o.best) { s.acierto = true; s.pts += s.intentos === 1 ? 10 : 5; }
        pintarEscena();
        $("#fbOp").focus();
      });
    });
    var bo = $("#btnOtra");
    if (bo) bo.addEventListener("click", function () {
      var libre = $$("[data-op]", $("#escena")).filter(function (x) { return !x.classList.contains("elegida"); })[0];
      if (libre) libre.focus();
    });
    var bs = $("#btnSeguir");
    if (bs) bs.addEventListener("click", function () {
      if (e.semaforo === "rojo") { s.pts += 5; terminar(); }
      else { s.paso = "mirada"; pintarEscena(); $("#hMirada").focus(); }
    });

    $$("[data-mir]", $("#escena")).forEach(function (b) {
      b.addEventListener("click", function () {
        var m = MIRADAS[Number(b.getAttribute("data-mir"))];
        s.miradaIntentos++; s.mirada = m.id;
        if (m.ok) { s.pts += s.miradaIntentos === 1 ? 5 : 2; terminar(); }
        else { pintarEscena(); $("#fbMir").focus(); }
      });
    });

    var fp = $("#formPropia");
    if (fp) fp.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var v = ($("#propia").value || "").trim(); if (!v) return;
      if (!fraseGuardada(v)) { toast(nuevaPropia(v, e.id) ? L("Frase guardada · +5 ⭐", "Frase guardada · +5 ⭐") : L("Frase guardada", "Frase guardada")); }
      else toast(L("Esa frase ya está en tu colección", "Aquesta frase ja és a la teva col·lecció"));
      if (s.registro) { s.registro.frasePropia = v; saveRec(s.registro); }
      $("#propia").value = "";
      renderPlayer();
    });
    enlazarEstrellas($("#escena"));

    var bsig = $("#btnSig");
    if (bsig) bsig.addEventListener("click", function () {
      var otras = ESCENAS.filter(function (x) { return x.id !== e.id; });
      var hechas = practicadas();
      var pend = otras.filter(function (x) { return !hechas[x.id]; });
      var pool = pend.length ? pend : otras;
      abrirEscena(pool[Math.floor(Math.random() * pool.length)].id);
    });
    var bl = $("#btnLista");
    if (bl) bl.addEventListener("click", cerrarEscena);
  }

  function terminar() {
    var s = runState;
    s.paso = "final";
    if (!s.guardado) {
      s.guardado = true;
      s.registro = saveRec({ id: uid("pr_"), kind: "practica", ts: Date.now(), date: ymd(), escenaId: s.e.id, escena: (escenaEs(s.e.id) || s.e).titulo, idioma: EI.lang,
        lugar: s.e.lugar, semaforo: s.e.semaforo, termometro: s.termo, primeraRespuesta: s.primera, intentos: s.intentos,
        mirada: s.e.semaforo === "rojo" ? "" : s.mirada, intentosMirada: s.miradaIntentos, pts: s.pts });
      renderPlayer();
      toast("+" + s.pts + " ⭐");
    }
    pintarEscena();
    $("#hFinal").focus();
  }

  /* ============================================================
     MIS FRASES
     ============================================================ */
  function renderFrases() {
    var mias = getFrases();
    $("#misFrases").innerHTML = mias.length
      ? "<ul class='frases-lista mias'>" + mias.map(function (f) {
          return '<li><span>«' + esc(f.texto) + '»' + (f.origen === "propia" ? ' <small class="propia">' + L("mía", "meva") + '</small>' : "") + '</span>' +
            '<button type="button" class="quitar" data-quitar="' + esc(f.id) + '" aria-label="' + L("Quitar: ", "Llevar: ") + esc(f.texto) + '">✕</button></li>';
        }).join("") + "</ul>"
      : '<p class="vacio">' + L("Todavía no tienes frases. Coge alguna de abajo o escribe la tuya.", "Encara no tens frases. Agafa'n qualcuna de baix o escriu la teva.") + '</p>';
    $$("[data-quitar]", $("#misFrases")).forEach(function (b) {
      b.addEventListener("click", function () { removeRecord(b.getAttribute("data-quitar")); renderFrases(); renderPlayer(); });
    });
    var ideas = [];
    ESCENAS.forEach(function (e) { (e.frases || []).forEach(function (f) { if (ideas.indexOf(f) < 0) ideas.push(f); }); });
    $("#ideasFrases").innerHTML = "<ul class='frases-lista'>" + ideas.map(function (f) { return liFrase(f, "idea"); }).join("") + "</ul>";
    enlazarEstrellas($("#ideasFrases"), function () { renderFrases(); });
  }
  $("#formFrase").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var v = ($("#nuevaFrase").value || "").trim(); if (!v) return;
    if (!fraseGuardada(v)) { toast(nuevaPropia(v, "") ? L("Frase guardada · +5 ⭐", "Frase guardada · +5 ⭐") : L("Frase guardada", "Frase guardada")); }
    else toast(L("Esa frase ya está en tu colección", "Aquesta frase ja és a la teva col·lecció"));
    $("#nuevaFrase").value = "";
    renderFrases(); renderPlayer();
    $("#nuevaFrase").focus();
  });

  /* ============================================================
     LO USÉ DE VERDAD
     ============================================================ */
  function finalTxt(k) { return ({ apago: L("🟢 Se apagó", "🟢 Es va apagar"), igual: L("🟡 Más o menos igual", "🟡 Més o menys igual"), subio: L("🔴 Subió", "🔴 Va pujar"), adulto: L("🔵 Pedí ayuda", "🔵 Vaig demanar ajuda") })[k] || ""; }
  function mirTxt(k) { return ({ grupo: L("a los demás", "els altres"), ojos: L("a él", "a ell"), suelo: L("al suelo", "a terra"), nose: L("no me acuerdo", "no me'n record") })[k] || ""; }
  function pausaTxt(k) { return ({ si: "sí", un_poco: L("un poco", "un poc"), no: "no" })[k] || ""; }
  ["rAntes", "rDespues"].forEach(function (id) {
    var r = $("#" + id), o = $("#o" + id.slice(1));
    r.addEventListener("input", function () { o.textContent = r.value; });
  });
  function radio(name) { var x = $('input[name="' + name + '"]:checked'); return x ? x.value : ""; }
  $("#formReal").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var rec = { id: uid("re_"), kind: "real", ts: Date.now(), date: ymd(),
      lugar: $("#rLugar").value, pica: $("#rPica").value.trim(), dije: $("#rDije").value.trim(),
      pausa: radio("rPausa"), mirada: radio("rMirada"), final: radio("rFinal"),
      antes: Number($("#rAntes").value), despues: Number($("#rDespues").value), aliado: $("#rAliado").value.trim() };
    saveRec(rec);
    ev.target.reset(); $("#oAntes").textContent = "5"; $("#oDespues").textContent = "5";
    var msg = L("Guardado · +15 ⭐. ", "Guardat · +15 ⭐. ");
    if (rec.final === "apago") msg += L("¡Tu escudo funcionó!", "El teu escut ha funcionat!");
    else if (rec.final === "adulto") msg += L("Pedir ayuda también es de valientes.", "Demanar ajuda també és de valents.");
    else msg += L("Probarlo ya es un paso. Cada vez saldrá más fácil.", "Provar-ho ja és un pas. Cada vegada sortirà més fàcil.");
    if (rec.aliado) msg += L(" Y tienes un aliado: ", " I tens un aliat: ") + rec.aliado + ".";
    $("#realOk").textContent = msg;
    renderReal(); renderPlayer();
  });
  function renderReal() {
    var r = byKind("real").sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
    if (!r.length) { $("#listaReal").innerHTML = '<p class="vacio">' + L("Aún no has apuntado ninguna. La primera vez es la más difícil.", "Encara no n'has apuntada cap. La primera vegada és la més difícil.") + '</p>'; return; }
    var aliados = [];
    r.forEach(function (x) { if (x.aliado && aliados.indexOf(x.aliado) < 0) aliados.push(x.aliado); });
    var html = aliados.length ? '<p class="aliados"><b>' + L("Mis aliados:", "Els meus aliats:") + '</b> ' + aliados.map(esc).join(", ") + "</p>" : "";
    html += "<ul class='lista-real'>" + r.map(function (x) {
      var l = LUGARES[x.lugar] ? LUGARES[x.lugar].emoji + " " + LUGARES[x.lugar].nombre : L("En otro sitio", "A un altre lloc");
      return "<li><p class='lr-top'><b>" + esc(x.date) + "</b> · " + esc(l) + " · " + esc(finalTxt(x.final)) + "</p>" +
        "<p>" + L("Me hicieron: ", "Em varen fer: ") + esc(x.pica) + "</p><p>" + L("Dije: «", "Vaig dir: «") + esc(x.dije) + "»</p>" +
        "<p class='sub'>Pausa: " + esc(pausaTxt(x.pausa)) + L(" · Miré ", " · Vaig mirar ") + esc(mirTxt(x.mirada)) +
        L(" · Me picó ", " · Em va picar ") + x.antes + L("/10 → después ", "/10 → després ") + x.despues + "/10</p></li>";
    }).join("") + "</ul>";
    $("#listaReal").innerHTML = html;
  }

  /* ============================================================
     RESET + INIT
     ============================================================ */
  $("#btnReset").addEventListener("click", function () {
    if (confirm(L("¿Borrar todo el progreso de esta herramienta en este dispositivo? No se puede deshacer.", "Vols esborrar tot el progrés d'aquesta eina en aquest dispositiu? No es pot desfer."))) {
      borrarTodo(); renderPlayer(); renderLista(); renderFrases(); renderReal(); toast(L("Progreso borrado", "Progrés esborrat"));
    }
  });

  /* Al cambiar de idioma: se repinta todo. Una situación abierta sigue en el mismo
     punto (las opciones tienen el mismo orden en los dos idiomas); si estaba en la
     respiración, vuelve al inicio de la pausa. */
  EI.onChange(function () {
    localizar();
    $("#realOk").textContent = "";
    renderPlayer(); renderLista(); renderFrases(); renderReal();
    if (runState) {
      runState.e = escenaPorId(runState.e.id);
      if (runState.paso === "pausa") pararRespira();
      pintarEscena();
    }
  });

  renderPlayer();
  renderLista();
  if (window.Aprens && Aprens.mountBar) Aprens.mountBar();
})();
