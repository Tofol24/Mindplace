/* APRENS · consentimiento.aprens.net · rellenar y firmar desde el móvil.
 * Todo ocurre en el navegador del paciente: esta página no guarda nada (ni en un
 * servidor ni en localStorage), los campos llevan autocomplete="off" y no se envía
 * nada hasta que el paciente comparte o descarga el PDF firmado. */
(function () {
  'use strict';

  // Recuadros de firma de cada PDF, en puntos PDF (origen abajo a la izquierda).
  var DOCS = {
    adultos: {
      pdf: 'adultos.pdf',
      titol: 'Adultos',
      firmes: [{ x: 40, y: 70, w: 283, h: 66 }],
      camps: ['paciente', 'nif', 'email', 'telefono', 'direccion', 'representante', 'dni_representante', 'lugar', 'fecha'],
      opcion2: 'correo electrónico y/o WhatsApp'
    },
    menores: {
      pdf: 'menores.pdf',
      titol: 'Menores · progenitores o tutores separados',
      firmes: [{ x: 40, y: 47, w: 252, h: 57 }, { x: 303, y: 47, w: 252, h: 57 }],
      camps: ['paciente', 'nif', 'email', 'telefono', 'direccion', 'representante1', 'dni1', 'representante2', 'dni2', 'lugar', 'fecha'],
      opcion2: 'correo electrónico'
    }
  };

  var params = new URLSearchParams(location.search);
  var docId = params.get('doc') === 'menores' ? 'menores' : 'adultos';
  var doc = DOCS[docId];
  var $ = function (id) { return document.getElementById(id); };

  // ---------- Preparar la página según el documento ----------
  $('subtitol').textContent = doc.titol;
  $('enllac-pdf').href = doc.pdf;
  $('enllac-pdf2').href = doc.pdf;
  $('opcion2-mitja').textContent = doc.opcion2;
  document.title = 'Firmar consentimiento (' + doc.titol + ') · APRENS Psicología';
  Array.prototype.forEach.call(document.querySelectorAll('[data-doc]'), function (el) {
    el.hidden = el.getAttribute('data-doc') !== docId;
  });
  if (docId === 'menores') {
    $('llegenda-pacient').textContent = 'Menor (paciente)';
    $('nif-opcional').hidden = false;
    $('etiqueta-firma1').textContent = 'Firma del representante legal 1';
    $('firma1').querySelector('canvas').setAttribute('aria-label', 'Recuadro de firma del representante legal 1');
    $('genera').className = 'boto menores';
  }
  $('fecha').value = avui();

  function avui() {
    var d = new Date();
    return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear();
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  // ---------- Recuadros de firma ----------
  // Los puntos se guardan en píxeles CSS (no normalizados): si el móvil gira y el
  // recuadro cambia de ancho, la firma conserva su forma en lugar de deformarse.
  function PadFirma(contenidor) {
    var canvas = contenidor.querySelector('canvas');
    var ctx = canvas.getContext('2d');
    var etiquetaBase = canvas.getAttribute('aria-label') || '';
    var traços = []; // cada traço: lista de punts [x, y] en px CSS
    var actual = null;
    var punter = null; // només un dit/llapis alhora: s'ignoren el palmell i altres dits

    function mida() {
      var r = canvas.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) return; // formulari amagat: es redimensiona en tornar-lo a mostrar
      var dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      pinta();
    }
    function pinta() {
      var dpr = window.devicePixelRatio || 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dibuixa(ctx, dpr, 0, 0, traços, dpr * 2.4);
    }
    function punt(e) {
      var r = canvas.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    }
    function estat() {
      contenidor.classList.toggle('amb-traç', traços.length > 0);
      canvas.setAttribute('aria-label', etiquetaBase + (traços.length ? ': firmado' : ': sin firmar'));
    }
    canvas.addEventListener('pointerdown', function (e) {
      if (punter !== null || !e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return;
      e.preventDefault();
      punter = e.pointerId;
      try { canvas.setPointerCapture(e.pointerId); } catch (_) { /* sense captura també funciona */ }
      actual = [punt(e)];
      traços.push(actual);
      estat();
      pinta();
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!actual || e.pointerId !== punter) return;
      e.preventDefault();
      var evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      if (!evs.length) evs = [e];
      for (var i = 0; i < evs.length; i++) actual.push(punt(evs[i]));
      pinta();
    });
    function acaba(e) { if (e.pointerId !== punter) return; actual = null; punter = null; }
    canvas.addEventListener('pointerup', acaba);
    canvas.addEventListener('pointercancel', acaba);
    window.addEventListener('resize', mida);
    mida();
    estat();

    return {
      mida: mida,
      buida: function () { return traços.length === 0; },
      esborra: function () { traços = []; actual = null; punter = null; estat(); pinta(); },
      // Imagen PNG recortada a la firma (a 3× de resolución), sin deformar.
      png: function () {
        var escala = 3, gruix = escala * 2.4, marge = 6;
        var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        traços.forEach(function (t) { t.forEach(function (p) {
          minX = Math.min(minX, p[0]); minY = Math.min(minY, p[1]);
          maxX = Math.max(maxX, p[0]); maxY = Math.max(maxY, p[1]);
        }); });
        var x0 = minX - marge, y0 = minY - marge;
        var retall = document.createElement('canvas');
        retall.width = Math.max(1, Math.ceil((maxX - minX + marge * 2) * escala));
        retall.height = Math.max(1, Math.ceil((maxY - minY + marge * 2) * escala));
        dibuixa(retall.getContext('2d'), escala, x0, y0, traços, gruix);
        return new Promise(function (ok, ko) {
          retall.toBlob(function (b) { if (b) ok(b); else ko(new Error('No se ha podido leer la firma.')); }, 'image/png');
        }).then(function (b) {
          return b.arrayBuffer().then(function (buf) { return { bytes: buf, w: retall.width, h: retall.height }; });
        });
      }
    };
  }

  function dibuixa(ctx, escala, x0, y0, traços, gruix) {
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#1b2a4a';
    ctx.fillStyle = '#1b2a4a';
    ctx.lineWidth = gruix;
    function X(p) { return (p[0] - x0) * escala; }
    function Y(p) { return (p[1] - y0) * escala; }
    traços.forEach(function (t) {
      if (t.length === 1) {
        ctx.beginPath();
        ctx.arc(X(t[0]), Y(t[0]), gruix / 2, 0, Math.PI * 2);
        ctx.fill();
        return;
      }
      ctx.beginPath();
      ctx.moveTo(X(t[0]), Y(t[0]));
      for (var i = 1; i < t.length; i++) ctx.lineTo(X(t[i]), Y(t[i]));
      ctx.stroke();
    });
  }

  var pads = { firma1: PadFirma($('firma1')) };
  if (docId === 'menores') pads.firma2 = PadFirma($('firma2'));
  Array.prototype.forEach.call(document.querySelectorAll('[data-esborra]'), function (b) {
    b.addEventListener('click', function () { var p = pads[b.getAttribute('data-esborra')]; if (p) p.esborra(); });
  });

  // ---------- Validación ----------
  function val(id) { return ($(id).value || '').trim(); }

  function valida() {
    var e = [];
    if (!val('paciente')) e.push(['paciente', docId === 'menores' ? 'Escribe el nombre y apellidos del menor.' : 'Escribe tu nombre y apellidos.']);
    var email = val('email');
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.push(['email', 'Revisa el email: parece que no está completo.']);
    if (docId === 'adultos') {
      if (!val('nif') && !(val('representante') && val('dni_representante'))) e.push(['nif', 'Escribe el NIF (o, si firma un representante legal, su nombre y DNI).']);
      if (pads.firma1.buida()) e.push(['firma1', 'Falta la firma.']);
    } else {
      var f1 = !pads.firma1.buida(), f2 = !pads.firma2.buida();
      if (!f1 && !f2) e.push(['firma1', 'Falta al menos una firma.']);
      if (f1 && (!val('representante1') || !val('dni1'))) e.push([!val('representante1') ? 'representante1' : 'dni1', 'Escribe el nombre y DNI del representante legal 1 (ha firmado).']);
      if (f2 && (!val('representante2') || !val('dni2'))) e.push([!val('representante2') ? 'representante2' : 'dni2', 'Escribe el nombre y DNI del representante legal 2 (ha firmado).']);
    }
    if (!val('lugar')) e.push(['lugar', 'Escribe el lugar (por ejemplo, Inca).']);
    if (!val('fecha')) e.push(['fecha', 'Escribe la fecha.']);
    if (!$('llegit').checked) e.push(['llegit', 'Marca que has leído la información sobre protección de datos.']);
    return e;
  }

  function mostraErrors(errors) {
    var caixa = $('errors');
    Array.prototype.forEach.call(document.querySelectorAll('[aria-invalid]'), function (el) {
      el.removeAttribute('aria-invalid');
      el.removeAttribute('aria-describedby');
    });
    if (!errors.length) { caixa.hidden = true; caixa.textContent = ''; return; }
    caixa.textContent = '';
    var p = document.createElement('p');
    p.style.margin = '0';
    p.textContent = 'Antes de seguir, revisa esto:';
    var ul = document.createElement('ul');
    errors.forEach(function (err) {
      var el = $(err[0]);
      if (el && el.tagName === 'INPUT') {
        el.setAttribute('aria-invalid', 'true');
        el.setAttribute('aria-describedby', 'errors');
      }
      var li = document.createElement('li');
      li.textContent = err[1];
      ul.appendChild(li);
    });
    caixa.appendChild(p);
    caixa.appendChild(ul);
    caixa.hidden = false;
    caixa.focus();
  }

  // ---------- Generar el PDF ----------
  // Las fuentes estándar del PDF solo admiten el juego WinAnsi: se adaptan los caracteres que no caben.
  var WINANSI_EXTRA = '€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ';
  var TRANSLIT = { 'Ł': 'L', 'ł': 'l', 'Đ': 'D', 'đ': 'd', 'Ħ': 'H', 'ħ': 'h', 'ı': 'i', 'Ŀ': 'L', 'ŀ': 'l', 'Ŋ': 'N', 'ŋ': 'n', 'Ŧ': 'T', 'ŧ': 't', 'ȷ': 'j' };
  function winAnsi(s) {
    s = String(s).replace(/[\r\n\t]+/g, ' ');
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s[i], c = ch.charCodeAt(0);
      if ((c >= 0x20 && c <= 0x7e) || (c >= 0xa0 && c <= 0xff) || WINANSI_EXTRA.indexOf(ch) >= 0) { out += ch; continue; }
      if (TRANSLIT[ch]) { out += TRANSLIT[ch]; continue; }
      var base = ch.normalize('NFD').replace(/\p{M}/gu, '');
      out += (base.length === 1 && base.charCodeAt(0) >= 0x20 && base.charCodeAt(0) <= 0x7e) ? base : '?';
    }
    return out;
  }

  function nomFitxer() {
    var nom = winAnsi(val('paciente')).normalize('NFD').replace(/\p{M}/gu, '').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 40);
    return 'Consentimiento_APRENS_' + (docId === 'menores' ? 'Menores_' : '') + (nom || 'firmado') + '.pdf';
  }

  function genera() {
    var L = window.PDFLib;
    if (!L) return Promise.reject(new Error('No se ha cargado el generador de PDF.'));
    var ara = new Date();
    var segell = 'Firmado electrónicamente en consentimiento.aprens.net · ' + avui() + ' ' + pad(ara.getHours()) + ':' + pad(ara.getMinutes());
    return fetch(doc.pdf, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('No se ha podido abrir el documento (' + r.status + ').');
      return r.arrayBuffer();
    }).then(function (bytes) {
      return L.PDFDocument.load(bytes);
    }).then(function (pdf) {
      var form = pdf.getForm();
      var camps = doc.camps.map(function (nom) {
        var camp = form.getTextField(nom);
        var max = camp.getMaxLength();
        var v = winAnsi(val(nom));
        if (max !== undefined && v.length > max) v = v.slice(0, max);
        camp.setText(v);
        return [camp, v];
      });
      ['opcion1', 'opcion2'].forEach(function (nom) {
        var cb = form.getCheckBox(nom);
        if ($(nom).checked) cb.check(); else cb.uncheck();
      });
      return pdf.embedFont(L.StandardFonts.Helvetica).then(function (font) {
        // Las casillas usan letra fija de 9 pt: si el texto no cabe, se reduce para que no quede cortado.
        camps.forEach(function (cv) {
          if (!cv[1]) return;
          var ample = cv[0].acroField.getWidgets()[0].getRectangle().width - 6;
          var mida = 9;
          while (mida > 5 && font.widthOfTextAtSize(cv[1], mida) > ample) mida -= 0.5;
          if (mida < 9) cv[0].setFontSize(mida);
        });
        form.updateFieldAppearances(font);
        form.flatten();
        var pagina = pdf.getPage(0);
        var claus = docId === 'menores' ? ['firma1', 'firma2'] : ['firma1'];
        return claus.reduce(function (cadena, clau, i) {
          return cadena.then(function () {
            if (pads[clau].buida()) return;
            return pads[clau].png().then(function (img) {
              return pdf.embedPng(img.bytes).then(function (png) {
                var caixa = doc.firmes[i];
                var peu = 9, marge = 5;
                var maxW = caixa.w - marge * 2, maxH = caixa.h - marge * 2 - peu;
                var esc = Math.min(maxW / img.w, maxH / img.h);
                var w = img.w * esc, h = img.h * esc;
                pagina.drawImage(png, {
                  x: caixa.x + marge + (maxW - w) / 2,
                  y: caixa.y + marge + peu + (maxH - h) / 2,
                  width: w, height: h
                });
                pagina.drawText(winAnsi(segell), {
                  x: caixa.x + marge, y: caixa.y + 4, size: 5.5, font: font,
                  color: L.rgb(0.42, 0.47, 0.55)
                });
              });
            });
          });
        }, Promise.resolve());
      }).then(function () {
        pdf.setTitle('Consentimiento RGPD · APRENS · ' + winAnsi(val('paciente')));
        pdf.setAuthor('APRENS Psicología');
        pdf.setProducer('consentimiento.aprens.net');
        pdf.setModificationDate(ara);
        return pdf.save();
      });
    });
  }

  // ---------- Flujo ----------
  var urlActual = null;
  var fitxerActual = null;

  $('formulari').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var errors = valida();
    mostraErrors(errors);
    if (errors.length) return;
    var boto = $('genera');
    boto.disabled = true;
    var textOriginal = boto.textContent;
    boto.textContent = 'Preparando el documento…';
    genera().then(function (bytes) {
      var nom = nomFitxer();
      var blob = new Blob([bytes], { type: 'application/pdf' });
      if (urlActual) URL.revokeObjectURL(urlActual);
      urlActual = URL.createObjectURL(blob);
      fitxerActual = new File([blob], nom, { type: 'application/pdf' });
      var desc = $('descarrega');
      desc.href = urlActual;
      desc.download = nom;
      var potCompartir = !!(navigator.canShare && navigator.canShare({ files: [fitxerActual] }));
      $('comparteix').hidden = !potCompartir;
      desc.className = potCompartir ? 'secundari' : 'boto adultos';
      var falta = docId === 'menores' && (pads.firma1.buida() || pads.firma2.buida());
      $('resultat-text').textContent = falta
        ? 'Ahora envíamelo por WhatsApp. Falta la firma del otro progenitor: que abra este mismo enlace en su móvil y me envíe el suyo.'
        : 'Ahora envíamelo por WhatsApp.';
      $('formulari').hidden = true;
      $('resultat').hidden = false;
      $('resultat').focus();
      window.scrollTo(0, 0);
    }).catch(function (err) {
      mostraErrors([['genera', 'No se ha podido preparar el documento. Prueba otra vez o descarga el PDF desde la página anterior. (' + (err && err.message ? err.message : err) + ')']]);
    }).then(function () {
      boto.disabled = false;
      boto.textContent = textOriginal;
    });
  });

  $('comparteix').addEventListener('click', function () {
    if (!fitxerActual) return;
    navigator.share({ files: [fitxerActual], title: 'Consentimiento APRENS' }).catch(function (err) {
      if (err && err.name === 'AbortError') return;
      $('ajuda-descarrega').textContent = 'No se ha podido abrir el menú de compartir. Descarga el PDF y adjúntalo en el chat de WhatsApp conmigo (clip → Documento).';
    });
  });

  $('torna').addEventListener('click', function () {
    $('resultat').hidden = true;
    $('formulari').hidden = false;
    Object.keys(pads).forEach(function (k) { pads[k].mida(); });
    $('genera').focus();
  });
})();
