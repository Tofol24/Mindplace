/* APRENS · Service Worker (MVP1)
   Precache del app-shell → funciona 100% offline tras la primera visita.
   Estrategia: cache-first para el shell; para el resto, red con fallback a caché.
   Sube CACHE al cambiar archivos para forzar actualización. */
const CACHE = "aprens-v297";
// Caché aparte y versionada para las ilustraciones de los cuentos:
// se llenan bajo demanda al abrir los cuentos y NO se reinstalan con cada
// actualización global de la app (no entran en SHELL).
const CUENTOS = "aprens-cuentos-v2";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/aprens.css",
  "./css/tools/estado-mono.css",
  "./css/tools/donde-esta-mono.css",
  "./js/aprens-core.js",
  "./js/registry.js",
  "./js/uso.js",
  "./js/app.js",
  "./js/atras.js",
  "./js/acceso-tarjeta.js",
  "./js/respiro-ais.js",
  "./js/vineta-atencion.js",
  "./js/comprension.js",
  "./js/vineta-abrazo.js",
  "./js/vineta-honestidad.js",
  "./js/vineta-vinculo.js",
  "./js/vineta-puertas.js",
  "./js/descarga-segura.js",
  "./js/enlace-panel.js",
  "./vendor/lz-string.min.js",
  "./js/tec-screening.js",
  "./assets/respiro/organismo.webp",
  "./assets/respiro/organismo_nino.webp",
  "./js/tools/cuestionario-tec.js",
  "./js/tools/estado-mono.js",
  "./js/tools/donde-esta-mono.js",
  "./tools-standalone/assets/editorial/cuestionario-tec.webp",
  "./tools-standalone/assets/editorial/checkin-mono.webp",
  "./tools-standalone/assets/editorial/reflexion.webp",
  "./tools-standalone/agenda-atencional.html",
  "./tools-standalone/assets/editorial/agenda-atencional.webp",
  "./tools-standalone/ais-curiosidad.html",
  "./tools-standalone/assets/editorial/ais-curiosidad.webp",
  "./tools-standalone/bajar-alerta.html",
  "./tools-standalone/juegos-ais.html",
  "./tools-standalone/juegos-exposicion.html",
  "./tools-standalone/respiro-ais.html",
  "./tools-standalone/assets/editorial/bajar-alerta.webp",
  "./tools-standalone/brujula-valores.html",
  "./tools-standalone/assets/editorial/brujula-valores.webp",
  "./tools-standalone/acompanar-sensacion.html",
  "./tools-standalone/assets/editorial/acompanar-la-sensacion.webp",
  "./tools-standalone/ais-basicas.html",
  "./tools-standalone/assets/editorial/ais-anclas.webp",
  "./tools-standalone/ais-amor.html",
  "./tools-standalone/assets/editorial/ais-amor.webp",
  "./tools-standalone/assets/editorial/ais-amor-gestos.webp",
  "./tools-standalone/screening-tec.html",
  "./tools-standalone/evaluacion-trauma.html",
  "./tools-standalone/dolor-cronico.html",
  "./tools-standalone/assets/editorial/screening-tec.webp",
  "./tools-standalone/mapa-interno.html",
  "./tools-standalone/assets/editorial/mapa-interno.webp",
  "./tools-standalone/ancla-interna.html",
  "./tools-standalone/ais-muscular.html",
  "./tools-standalone/assets/editorial/ais-muscular.webp",
  "./tools-standalone/assets/editorial/ais-muscular-posturas.webp",
  "./tools-standalone/herramienta-diaria.html",
  "./tools-standalone/assets/editorial/herramienta-diaria.webp",
  "./tools-standalone/assets/editorial/divergentes.svg",
  "./tools-standalone/pedalea_desde_dentro_aprens.html",
  "./tools-standalone/entre_punto_y_punto_aprens.html",
  "./tools-standalone/me_activo_yo_aprens.html",
  "./tools-standalone/en-marcha.html",
  "./tools-standalone/assets/editorial/pedalea.webp",
  "./tools-standalone/estoy_aqui_conmigo_ais.html",
  "./tools-standalone/assets/editorial/estoy-aqui.webp",
  "./llave/index.html",
  "./llave/assets/js/aprens-core.js",
  "./tools-standalone/toco_desde_dentro_aprens.html",
  "./tools-standalone/assets/editorial/toco-desde-dentro.webp",
  "./tools-standalone/cuento_familia_aprens.html",
  "./tools-standalone/assets/editorial/cuento-familia.webp",
  "./tools-standalone/assets/editorial/cuento-familia-b.webp",
  "./tools-standalone/tiempo_limite_peques.html",
  "./tools-standalone/assets/editorial/tiempo-limite.webp",
  "./tools-standalone/cuando-todo-demasiado.html",
  "./tools-standalone/escalera-comidas.html",
  "./js/escalera-lateral.js",
  // Cuentos de Nil — app shell (HTML + CSS/JS + fuentes). Las imágenes NO,
  // van a la caché aparte "aprens-cuentos-v1" (bajo demanda).
  "./tools-standalone/cuentos/index.html",
  "./tools-standalone/cuentos/c1.html",
  "./tools-standalone/cuentos/c2.html",
  "./tools-standalone/cuentos/c3.html",
  "./tools-standalone/cuentos/c4.html",
  "./tools-standalone/cuentos/c5.html",
  "./tools-standalone/cuentos/c6.html",
  "./tools-standalone/cuentos/c7.html",
  "./tools-standalone/cuentos/mapa.html",
  "./tools-standalone/cuentos/assets/reader.css",
  "./tools-standalone/cuentos/assets/content.js",
  "./tools-standalone/cuentos/assets/cuentos.js",
  "./tools-standalone/cuentos/assets/fonts/fonts.css",
  "./tools-standalone/cuentos/assets/fonts/f1.woff2",
  "./tools-standalone/cuentos/assets/fonts/f2.woff2",
  "./tools-standalone/cuentos/assets/fonts/f3.woff2",
  "./tools-standalone/cuentos/assets/fonts/f4.woff2",
  "./tools-standalone/cuentos/assets/fonts/f5.woff2",
  "./tools-standalone/cuentos/assets/fonts/f6.woff2",
  "./tools-standalone/cuentos/assets/fonts/f7.woff2",
  "./tools-standalone/cuentos/assets/fonts/f8.woff2",
  "./tools-standalone/fondos_frases_aprens.html",
  "./tools-standalone/la_manada_aprens.html",
  "./tools-standalone/assets/editorial/la-manada.webp",
  "./tools-standalone/quien-conduce.html",
  "./tools-standalone/modelo-atencional.html",
  "./tools-standalone/laboratorio-tec.html",
  "./tools-standalone/recorrido-tec.html",
  "./tools-standalone/historia-animada.html",
  "./tools-standalone/historia-alerta.html",
  "./tools-standalone/guia-alerta.html",
  "./tools-standalone/dinamicas-tec-8-12.html",
  "./tools-standalone/assets/historia-engine.js",
  "./tools-standalone/assets/audio/alerta-histo/01.m4a",
  "./tools-standalone/assets/audio/alerta-histo/02.m4a",
  "./tools-standalone/assets/audio/alerta-histo/03.m4a",
  "./tools-standalone/assets/audio/alerta-histo/04.m4a",
  "./tools-standalone/assets/audio/alerta-histo/05.m4a",
  "./tools-standalone/assets/audio/alerta-histo/06.m4a",
  "./tools-standalone/assets/audio/alerta-histo/07.m4a",
  "./tools-standalone/assets/audio/alerta-guia/01.m4a",
  "./tools-standalone/assets/audio/alerta-guia/02.m4a",
  "./tools-standalone/assets/audio/alerta-guia/03.m4a",
  "./tools-standalone/assets/audio/alerta-guia/04.m4a",
  "./tools-standalone/assets/audio/alerta-guia/05.m4a",
  "./tools-standalone/assets/audio/alerta-guia/06.m4a",
  "./tools-standalone/assets/audio/alerta-guia/07.m4a",
  "./tools-standalone/historia-manada.html",
  "./tools-standalone/historia-control.html",
  "./tools-standalone/historia-nil.html",
  "./tools-standalone/assets/audio/mono/01.m4a",
  "./tools-standalone/assets/audio/mono/02.m4a",
  "./tools-standalone/assets/audio/mono/03.m4a",
  "./tools-standalone/assets/audio/mono/04.m4a",
  "./tools-standalone/assets/audio/mono/05.m4a",
  "./tools-standalone/assets/audio/mono/06.m4a",
  "./tools-standalone/assets/audio/mono/07.m4a",
  "./tools-standalone/assets/audio/mono/08.m4a",
  "./tools-standalone/assets/audio/manada/01.m4a",
  "./tools-standalone/assets/audio/manada/02.m4a",
  "./tools-standalone/assets/audio/manada/03.m4a",
  "./tools-standalone/assets/audio/manada/04.m4a",
  "./tools-standalone/assets/audio/manada/05.m4a",
  "./tools-standalone/assets/audio/manada/06.m4a",
  "./tools-standalone/assets/audio/manada/07.m4a",
  "./tools-standalone/assets/audio/manada/08.m4a",
  "./tools-standalone/assets/audio/control/01.m4a",
  "./tools-standalone/assets/audio/control/02.m4a",
  "./tools-standalone/assets/audio/control/03.m4a",
  "./tools-standalone/assets/audio/control/04.m4a",
  "./tools-standalone/assets/audio/control/05.m4a",
  "./tools-standalone/assets/audio/control/06.m4a",
  "./tools-standalone/assets/audio/control/07.m4a",
  "./tools-standalone/assets/audio/control/08.m4a",
  "./assets/pdf/la-familia-de-koa-es.pdf",
  "./assets/pdf/la-familia-de-koa-ca.pdf",
  "./assets/pdf/quien-conduce-tu-vida.pdf",
  "./assets/pdf/eines-ais-basiques.pdf",
  "./assets/pdf/eines-ais-basiques-ca.pdf",
  "./assets/fichas/eines-ais-basiques/es.html",
  "./assets/fichas/eines-ais-basiques/ca.html",
  "./assets/fichas/eines-ais-basiques/ficha.css",
  "./assets/fichas/eines-ais-basiques/logo.png",
  "./assets/fichas/eines-ais-basiques/madre-nina.png",
  "./tools-standalone/protocolo-ais.html",
  "./tools-standalone/assets/editorial/protocolo-ais.webp",
  "./tools-standalone/control-ira.html",
  "./tools-standalone/assets/editorial/control-ira.webp",
  "./tools-standalone/retorno-trabajo.html",
  "./tools-standalone/assets/editorial/retorno-trabajo.webp",
  "./tools-standalone/tracker-ais.html",
  "./tools-standalone/assets/editorial/tracker-ais.webp",
  "./tools-standalone/tracker-tec.html",
  "./tools-standalone/assets/editorial/tracker-tec.webp",
  "./esport-base/index.html",
  "./esport-base/app.css",
  "./esport-base/app.js",
  "./esport-base/silueta.js",
  "./esport-base/contingut-ca.js",
  "./esport-base/contingut-es.js",
  "./pizarra/index.html",
  "./pizarra/app.css",
  "./pizarra/app.js",
  "./pizarra/ficha.js",
  "./pizarra/tacticas.js",
  "./entrenador/index.html",
  "./entrenador/app.css",
  "./entrenador/app.js",
  "./entrenador/contingut.js",
  "./vendor/qrcode-generator-1.4.4.js",
  "./pareja/evaluacion.html",
  "./honestidad/index.html",
  "./honestidad/assets/css/styles.css",
  "./honestidad/assets/js/app.js",
  "./honestidad/assets/js/aprens-core.js",
  "./honestidad/assets/images/portada-entrada.webp",
  "./honestidad/assets/images/sentir-mano-pecho.webp",
  "./honestidad/assets/images/describir-textura.webp",
  "./honestidad/assets/images/suspender-ventana.webp",
  "./honestidad/assets/images/compartir-vinculo.webp",
  "./honestidad/assets/images/valorar-movimiento.webp",
  "./exposicion/index.html",
  "./exposicion/assets/images/portada-escalera.webp",
  "./exposicion/assets/css/styles.css",
  "./exposicion/assets/js/app.js",
  "./exposicion/assets/js/aprens-core.js",
  "./exploradora/index.html",
  "./exploradora/assets/images/portada-exploradora.webp",
  "./exploradora/assets/css/styles.css",
  "./exploradora/assets/js/app.js",
  "./exploradora/assets/js/aprens-core.js",
  "./escudo-ironia/index.html",
  "./escudo-ironia/assets/css/styles.css",
  "./escudo-ironia/assets/js/aprens-core.js",
  "./escudo-ironia/assets/js/escenas.js",
  "./escudo-ironia/assets/js/escenas-ca.js",
  "./escudo-ironia/assets/js/i18n.js",
  "./escudo-ironia/assets/js/app.js",
  "./mision-barrio/index.html",
  "./mision-barrio/assets/css/styles.css",
  "./mision-barrio/assets/js/i18n.js",
  "./mision-barrio/assets/js/app.js",
  "./mision-barrio/assets/js/aprens-core.js",
  "./ritual/index.html",
  "./ritual/assets/images/portada-ritual.webp",
  "./ritual/assets/css/styles.css",
  "./ritual/assets/js/app.js",
  "./ritual/assets/js/aprens-core.js",
  "./rincon/index.html",
  "./identidad/index.html",
  "./identidad/ca.html",
  "./rincon/assets/images/portada-rincon.webp",
  "./rincon/assets/css/styles.css",
  "./rincon/assets/js/app.js",
  "./rincon/assets/js/aprens-core.js",
  "./vendor/chart.umd.min.js",
  "./assets/icons/icon.svg",
  "./assets/icons/icon-maskable.svg"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== CUENTOS).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  // Peticiones con Range (audio en streaming): dejar pasar al navegador,
  // no cachear respuestas parciales (206) para no romper la reproducción.
  if (req.headers.has("range")) return;
  // Ilustraciones de los cuentos: caché aparte, bajo demanda (cache-first).
  // Así se cargan al abrir un cuento y quedan disponibles offline, sin
  // reinstalarse con cada actualización global de la app.
  const url = new URL(req.url);
  // Funciones de Netlify (contador de uso): nunca desde caché.
  if (url.pathname.indexOf("/api/") === 0) return;
  // Pizarra del entrenador: primero la red (siempre la última versión si hay
  // conexión) y, sin conexión, lo que haya en caché.
  if (url.pathname.indexOf("/pizarra/") !== -1) {
    e.respondWith(
      fetch(req).then(res => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); return res; }
        if (res && res.status >= 500) return caches.match(req).then(hit => hit || res);
        return res;
      }).catch(() => caches.match(req).then(hit => hit || (req.mode === "navigate" ? caches.match("./pizarra/index.html") : Response.error())))
    );
    return;
  }
  if (url.pathname.indexOf("/cuentos/img/") !== -1) {
    e.respondWith(
      caches.open(CUENTOS).then(c =>
        c.match(req).then(hit => hit || fetch(req).then(res => {
          if (res && res.ok) c.put(req, res.clone());
          return res;
        }))
      )
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy)).catch(()=>{});
      return res;
    }).catch(() => caches.match("./index.html")))
  );
});
