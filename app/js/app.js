/* ============================================================
   APRENS · Shell de la app (hub + router)  MVP1
   ------------------------------------------------------------
   · Una sola SPA → un solo aprens_db para todo el paciente.
   · Router por hash: #/ = hub ; #/tool/<id> = herramienta.
   · Conserva la pauta por URL (?foco=L|D|C) que ya usa el hub actual.
   ============================================================ */
(function () {
  const screen = document.getElementById("screen");
  const backBtn = document.getElementById("hback");
  const homeBtn = document.getElementById("hhome");
  const titleEl = document.getElementById("htitle");

  // Foco de la semana (pauta): ?foco=L|D|C  (se conserva entre navegaciones)
  const focoPauta = (new URLSearchParams(location.search).get("foco") || "").toUpperCase();

  // Agrupación del hub por tipo/tema (fuente única). Cada herramienta se lista
  // por su id en el grupo que le corresponde; las no listadas caen en "Otras".
  const GRUPOS = [
    { emoji:"🐾", label:"Empieza por aquí · el porqué", edad:"todos", desc:"La historia del mono y la metáfora de la manada: para qué respiras y para qué sirve todo esto. Son complementarios: léelos juntos.",
      ids:["recorrido_tec","quien_conduce","la_manada","modelo_atencional","laboratorio_tec"] },
    { emoji:"🫁", label:"Práctica AIS", desc:"Parar y llevar la atención adentro, en el momento.",
      img:"tools-standalone/assets/editorial/ais-curiosidad.webp",
      ids:["ais_basicas","ais_curiosidad","acompanar_sensacion","ais_amor","ais_muscular","mapa_atencion_interna","honestidad_emocional","protocolo_ais","herramienta_diaria"] },
    { emoji:"🎮", label:"Juegos AIS · entrenar jugando", desc:"Interiorizar el AIS y la TEC de manera lúdica: primero aparecer (Sonar, Globo de quietud) y después permanecer con escenas imaginadas (la campana, el carrusel, llegar a casa, puertas).",
      ids:["juegos_ais","juegos_exposicion"] },
    { emoji:"🔍", label:"Check-in rápido", desc:"¿Dónde está tu atención ahora mismo? Si ya lo sabes, regístralo y practica; si no, deja que el detective lo deduzca.",
      img:"tools-standalone/assets/editorial/mapa-interno.webp",
      ids:["estado_mono","donde_esta_mono"] },
    { emoji:"🧯", label:"Parar y regular impulsos", desc:"Cuando te notas en alerta o a punto de reaccionar.",
      img:"tools-standalone/assets/editorial/ais-amor.webp",
      ids:["bajar_alerta","control_ira"] },
    { emoji:"🪜", label:"Superar miedos", desc:"Exposición gradual, paso a paso.",
      ids:["escalera_exposicion","salidas_paso_a_paso","cuerpo_en_alerta"] },
    { emoji:"💼", label:"Trabajo", id:"sec-trabajo", atajo:"💼 Trabajo", desc:"Sostener el día laboral sin arrastrar el cuerpo.",
      ids:["retorno_trabajo","toco_desde_dentro","llave_de_paso"] },
    { emoji:"🚵", label:"Deporte", id:"sec-deporte", atajo:"⚽ Deporte", desc:"Rendir acompañando el cuerpo, no castigándolo. También para clubes, familias y entrenadores del deporte base.",
      ids:["pedalea_desde_dentro","entre_punto_y_punto","me_activo_yo","pares_tambien_juegan","en_marcha"],
      pdfs:[
        { emoji:"📘", nombre:"Guía para clubes de deporte base", desc:"«Deporte base: salud y rendimiento». Guía de trabajo psicológico con clubes: familias, entrenadores, jugadores y club.", url:"assets/pdf/guia-clubs-esport-aprens-es.pdf" },
        { emoji:"📗", nombre:"Guia per a clubs (català)", desc:"«Esport de base: salut i rendiment». La mateixa guia, en català.", url:"assets/pdf/guia-clubs-esport-aprens.pdf" },
        { emoji:"🤝", nombre:"Propuesta para clubes", desc:"Una página con lo que incluye, la cuota por temporada, el piloto gratuito y las ayudas.", url:"assets/pdf/proposta-clubs-aprens-es.pdf" }
      ] },
    { emoji:"♾️", label:"Divergentes", id:"sec-divergentes", atajo:"♾️ Divergentes", img:"tools-standalone/assets/editorial/divergentes.svg",
      desc:"Para personas con TEA y sus familias. Entender por qué lo de fuera pesa tanto (más intensidad fuera, menos claridad dentro y un cuerpo que vigila) y entrenar el ancla interna. No se trata de dejar de ser quien eres, sino de aprender a acompañarte, conocer tu termómetro y saber dónde recargarte.",
      ids:["ancla_interna","historia_nil"] },
    { emoji:"🎒", label:"Estar contigo y volver a salir", edad:"adol", desc:"Pensadas para tu edad: estar contigo cuando todo va rápido, volver a salir con tu gente paso a paso y responder con calma cuando te pican.",
      ids:["estoy_aqui_conmigo","mision_barrio","escudo_ironia"] },
    { emoji:"🧸", label:"Jugar, contar y probar", edad:"peques", desc:"Juegos, cuentos y escaleras para niñas y niños, para hacer con madre y padre.",
      ids:["cuentos_nil","cuento_familia","exploradora_valiente","mision_barrio","escudo_ironia","escalera_comidas","rincon_calma"] },
    { emoji:"🏡", label:"Acompañar desde casa", edad:"familias", desc:"Pautas para madres y padres: acompañar en casa la regulación de vuestros hijos e hijas, los tipos de familia y sus preguntas sobre quiénes son.",
      ids:["peques_desbordamiento","tiempo_limite","ritual_calma","cuento_familia","identidad_sin_prisa","ancla_interna"] },
    { emoji:"📊", label:"Autoevaluación y seguimiento", desc:"Ver cómo evolucionas (L/D/C) y registrar tu semana.",
      img:"tools-standalone/assets/editorial/herramienta-diaria.webp",
      ids:["screening_tec","brujula_valores","agenda_atencional","tracker_ais","tracker_tec"] },
    { emoji:"🎬", label:"Las historias, animadas", edad:"todos", desc:"Las tres reflexiones base en versión animada y narrada, de un minuto cada una (las mismas de «Empieza por aquí»), y la historia de Nil sobre neurotípicos y divergentes. Para verlas con calma o compartirlas.",
      ids:["historia_animada","historia_manada","historia_control","historia_nil"] },
    { emoji:"🖼️", label:"Para llevar contigo", edad:"todos", desc:"Convierte una frase en el fondo de pantalla de tu móvil.",
      ids:["fondos_frases"] }
  ];

  // Material transversal (documentos base, útiles para todas las herramientas)
  const DOCS = [
    { emoji:"🧰", nombre:"Herramientas AIS básicas", desc:"Las herramientas AIS básicas, para tenerlas siempre a mano.", url:"assets/pdf/eines-ais-basiques.pdf" }
  ];
  function pdfCard(d){
    return `<a class="hub-card" href="${d.url}" target="_blank" rel="noopener" download><span class="hub-emoji">${d.emoji}</span>
      <span class="hub-name">${d.nombre}</span><span class="hub-desc">${d.desc}</span><span class="hub-tag">PDF ↓</span></a>`;
  }
  function docsHTML(){
    if(!DOCS.length) return "";
    const cards = DOCS.map(pdfCard).join("");
    const intro = DOCS.length===1
      ? "Documento base, útil para todas las herramientas. Puedes verlo o descargarlo en PDF."
      : "Documentos base, útiles para todas las herramientas. Puedes verlos o descargarlos en PDF.";
    return `<div class="hub-sec"><span class="hub-sec-e">📄</span><span class="hub-sec-t">Material de apoyo</span></div>
      <div class="hub-sec-d">${intro}</div>
      <div class="hub-grid">${cards}</div>`;
  }

  // «Los libros de Tòfol Villalonga»: enlaces de compra en Amazon (se abren fuera de la app).
  // Son enlaces normales: no cargan nada externo dentro de la app (la CSP sigue intacta).
  // Cada libro con su ASIN a la vista: los enlaces cortos (amzn.eu/d/...) no
  // dejan ver a qué libro van y estaban desplazados una posición, así que cada
  // ficha llevaba al libro anterior. Con la URL canónica se comprueba de un
  // vistazo que el enlace es el de su ficha.
  const LIBROS = [
    { nombre:"Cría desde dentro", idioma:"Castellano", color:"#1F5F86",
      desc:"El arte de acompañar a tus hijos conectando con tus propias sensaciones.",
      kindle:"https://www.amazon.es/dp/B0FD9NS3PJ", papel:"https://www.amazon.es/dp/B0FDC5N8KM" },
    { nombre:"Trasciende desde dentro", idioma:"Castellano", color:"#D99A1E",
      desc:"La conciencia que acepta, transforma y trasciende.",
      kindle:"https://www.amazon.es/dp/B0FD9NSFZW", papel:"https://www.amazon.es/dp/B0FDF628W3" },
    { nombre:"Lidera tu mon(e)a", idioma:"Castellano", color:"#2B2926",
      desc:"Estrategias prácticas para reducir el sobrepensamiento, liderar tu atención y mejorar tus relaciones.",
      kindle:"https://www.amazon.es/dp/B0DW919TSR", papel:"https://www.amazon.es/dp/B0DW8R9ZBC" },
    { nombre:"Lidera la teva mon(e)a", idioma:"Català", color:"#2B2926",
      desc:"Estratègies pràctiques per reduir el sobrepensament, liderar la teva atenció i millorar les teves relacions.",
      kindle:"https://www.amazon.es/dp/B0DW8ZQY19", papel:"https://www.amazon.es/dp/B0DWFMRFZW" },
    { nombre:"Teoría del Efecto Consciente (TEC)", idioma:"Castellano", color:"#C23A3A",
      desc:"La atención como vector causal: un metamodelo para la psicología clínica.",
      kindle:"https://www.amazon.es/dp/B0HJNZY46W", papel:"https://www.amazon.es/dp/B0HJWL6K65", lab:"#/tool/laboratorio_tec" }
  ];
  function librosHTML(){
    const cards = LIBROS.map(l=>`<div class="hub-card libro-card" style="border-left-color:${l.color}">
      <span class="hub-emoji">📖</span>
      <span class="hub-name">${l.nombre}</span>
      <span class="hub-tag">${l.idioma}</span>
      <span class="hub-desc">${l.desc}</span>
      <span class="libro-btns">
        <a class="libro-btn" href="${l.kindle}" target="_blank" rel="noopener" aria-label="${l.nombre} · Kindle en Amazon">Kindle ↗</a>
        <a class="libro-btn alt" href="${l.papel}" target="_blank" rel="noopener" aria-label="${l.nombre} · tapa blanda en Amazon">Tapa blanda ↗</a>
        ${l.lab?`<a class="libro-btn" href="${l.lab}" aria-label="${l.nombre} · laboratorio digital">🔬 Laboratorio digital</a>`:""}
      </span></div>`).join("");
    return `<div class="hub-sec" id="libros"><span class="hub-sec-e">📚</span><span class="hub-sec-t">Los libros de Tòfol Villalonga</span></div>
      <div class="hub-sec-d">Para profundizar en lo que trabajamos en consulta. Los enlaces abren Amazon fuera de la app.</div>
      <div class="hub-grid libros-grid">${cards}</div>`;
  }
  // Historia del mono y el coche (relato → para qué → qué hacer), colapsable
  function historiaHTML(){
    return `<details class="hub-story" id="historia">
      <summary><span class="hs-i">📖</span>Antes de empezar: la historia del mono y el coche</summary>
      <div class="hs-body">
        <p>Esta es la idea que da sentido a todo lo demás. <b>Léela primero.</b></p>
        <a class="hs-video" href="#/tool/historia_animada"><span class="hv-ic">🎬</span><span class="hv-t">Ver la historia animada<small>Versión narrada, en un minuto</small></span><span class="hv-play">▶</span></a>
        <div class="hs-quien">
          <p class="hs-quien-t"><b>Primero, lo esencial: ¿quién es el mono y quién eres tú?</b></p>
          <div class="hs-quien-2">
            <div class="hs-q hs-q-mono"><div class="hs-q-h">🐒 El mono</div><div class="hs-q-x">Es tu parte más animal: tu <b>cuerpo</b>, tu <b>niño/a interior</b>, la parte mamífera que siente y reacciona <b>antes de que te des cuenta</b>. Pero no es solo biología: también es la <b>vulnerabilidad que no pudo integrarse en tu manada segura</b> —tu familia, tus vínculos de apego—. En la infancia o la adolescencia hubo vivencias que no tuviste las condiciones para acompañar, y quedaron guardadas en él.</div></div>
            <div class="hs-q hs-q-yo"><div class="hs-q-h">🧭 Tú</div><div class="hs-q-x">Eres una <b>conciencia</b>: una idea de «yo» construida a partir de lo que has vivido, capaz de <b>tomar perspectiva</b> y observar a tu propio organismo funcionar por su cuenta. Tú puedes mirar al mono; el mono no puede mirarse a sí mismo. Entonces tu conciencia <b>aún no estaba</b> para acompañarlo, validarlo y darle espacio. <b>Ahora sí estás: ahora puedes.</b></div></div>
          </div>
          <p class="hs-quien-b"><b>Tú no eres el mono</b>: eres quien puede acompañarlo y llevar el volante. Con esto en mente, la metáfora del coche cobra sentido:</p>
        </div>
        <p><b>A veces el mono coge el volante.</b> Una emoción intensa toma el control: pisa el acelerador buscando alivio, frena de golpe. Tu vida gira alrededor del alivio inmediato.</p>
        <p><b>Otras veces lo persigues para vencerlo.</b> Te exiges calma, te riñes por sentir. Pero el miedo no se calma a gritos: cuanto más lo persigues, más corre.</p>
        <p><b>Y a veces lo metes en el maletero.</b> Lo tapas con móvil, trabajo, comida… Pero lo que escondes no desaparece: solo espera.</p>
        <p><b>Hay otra forma:</b> sentarlo a tu lado y seguir conduciendo tú. Puedes escucharlo, mirarlo, acompañarlo… y mantener el volante en tus manos. <i>Amar al mono no es obedecerlo: es acompañarlo.</i></p>
        <div class="hs-quote">«El mono nunca quiso conducir. Solo necesitaba saber que no iba solo.»</div>
        <div class="hs-acts">
          <p class="hs-acts-t"><b>¿Y ahora? Según dónde lleves al mono hoy, una herramienta para acompañarlo:</b></p>
          <a class="hs-act" href="#/tool/bajar_alerta"><span class="se">🚗</span><span class="st">Si coge el volante (reaccionas por impulso)<small>Bajar la alerta · 4 pasos para parar antes de actuar</small></span><span class="sarr">→</span></a>
          <a class="hs-act" href="#/tool/ais_amor/abrazo"><span class="se">🏃</span><span class="st">Si lo persigues (te exiges, te riñes)<small>Abrazo del mono · 1 minuto: compañía, sin arreglar nada</small></span><span class="sarr">→</span></a>
          <a class="hs-act" href="#/tool/acompanar_sensacion"><span class="se">📦</span><span class="st">Si lo metes en el maletero (lo evitas)<small>Acompañar la sensación · una parada AIS de 1 minuto</small></span><span class="sarr">→</span></a>
          <a class="hs-act" href="#/tool/herramienta_diaria/sec1"><span class="se">🧡</span><span class="st">Para sentarlo a tu lado (cada día)<small>Respiración por curiosidad · 1 minuto, también cuando estás bien</small></span><span class="sarr">→</span></a>
        </div>
        <a class="hs-pdf" href="assets/pdf/quien-conduce-tu-vida.pdf" target="_blank" rel="noopener" download>📄 Leer la historia completa (PDF ilustrado)</a>
        <p class="hs-pdfnote">El cuento entero, con sus ilustraciones, para leerlo con calma siempre que quieras.</p>
        <div class="hs-bridge">
          <p><b>Solo necesitaba saber que no iba solo.</b> Y ahí está la pregunta de fondo: <i>¿por qué respirar cambia algo?</i> Porque tu mono es un mamífero de manada, y respirar no es relajarte — es <b>volver a aparecer para él</b>.</p>
          <a href="#/tool/la_manada">🐾 La manada · el porqué de la respiración y el AIS →</a>
        </div>
      </div>
    </details>`;
  }

  function removeExportBar(){ const b=document.getElementById("aprensBar"); if(b) b.remove(); }

  // ============================================================
  //  Acceso con código: sin código solo se abre «Para todos»
  // ============================================================
  // Lo de «Para todos»: los grupos marcados con edad «todos», el recorrido y las herramientas
  // básicas (respiración curiosa, parada de pensamiento y abrazo sentido viven en ais_curiosidad,
  // ais_amor y juegos_exposicion; más la honestidad emocional).
  const ABIERTAS = new Set(GRUPOS.filter(g=>g.edad==="todos").reduce((a,g)=>a.concat(g.ids),[])
    .concat(["recorrido_tec","ais_basicas","ais_curiosidad","ais_amor","juegos_exposicion","honestidad_emocional"]));
  function tieneCodigo(){
    if(window.AprensAcceso) return AprensAcceso.vigente();
    try{ const a = JSON.parse(localStorage.getItem("aprens_acceso")||"null"); return !!(a && a.codigo && a.caduca >= Date.now()); }catch(e){ return false; }
  }
  const abierta = id => ABIERTAS.has(id) || tieneCodigo();

  function renderCerrada(tool){
    backBtn.style.display = "inline-flex";
    if(homeBtn) homeBtn.style.display = "inline-flex";
    document.body.classList.add("en-tool");
    screen.classList.remove("iframe-host");
    titleEl.textContent = tool.nombre;
    screen.innerHTML = `
      <div class="cerrada">
        <div class="cerrada-ic" aria-hidden="true">🔒</div>
        <h1 class="cerrada-t">${tool.emoji||""} ${tool.nombre}</h1>
        <p>Esta herramienta forma parte de tu espacio con código. Escribe el código que te ha dado tu psicólogo/a y se abrirá al momento.</p>
      </div>
      <section class="acc" id="acceso" aria-labelledby="accTit" hidden></section>
      <p class="cerrada-pie"><a href="#/sec/edad-todos">Ir a lo que está abierto para todos →</a></p>`;
    if(window.AprensAcceso){ AprensAcceso.montar(document.getElementById("acceso")); }
  }
  // Al activar (o perder) el código, se vuelve a pintar lo que se está viendo.
  // Solo se redibuja si se está en el menú o en una pantalla con candado: una herramienta abierta
  // no se recarga a media tarea (el cambio se nota en la siguiente navegación).
  window.addEventListener("aprens-acceso", () => { setTimeout(() => {
    if(!document.body.classList.contains("en-tool") || screen.querySelector(".cerrada")) route();
  }, 600); });

  function hubCard(t){
    if(!t.migrada){
      return `<div class="hub-card soon"><span class="hub-emoji">${t.emoji}</span>
        <span class="hub-name">${t.nombre}</span><span class="hub-desc">${t.desc}</span>
        <span class="hub-tag soon">Próximamente</span></div>`;
    }
    // Herramienta alojada en otra web (no dentro de la app): enlace normal que
    // se abre fuera. No entra por el router ni por un iframe (la CSP solo
    // permite marcos del propio origen).
    if(t.externa){
      return `<a class="hub-card" href="${t.externa}" target="_blank" rel="noopener"
        aria-label="${t.nombre} · se abre fuera de la app"><span class="hub-emoji">${t.emoji}</span>
        <span class="hub-name">${t.nombre}</span><span class="hub-desc">${t.desc}</span>
        <span class="hub-tag fuera">Abrir fuera ↗</span></a>`;
    }
    // App del mismo sitio con su propia entrada (p. ej. esport-base/): enlace normal.
    if(t.enlace){
      return `<a class="hub-card" href="${t.enlace}"><span class="hub-emoji">${t.emoji}</span>
        <span class="hub-name">${t.nombre}</span><span class="hub-desc">${t.desc}</span>
        <span class="hub-tag">Abrir →</span></a>`;
    }
    const cerrada = !abierta(t.id);
    return `<a class="hub-card${cerrada?" cerrada":""}" href="#/tool/${t.id}"${cerrada?` aria-label="${t.nombre} · necesita tu código"`:""}><span class="hub-emoji">${t.emoji}</span>
      <span class="hub-name">${t.nombre}</span><span class="hub-desc">${t.desc}</span>
      <span class="hub-tag">${cerrada?"🔒 Con código":"Abrir →"}</span></a>`;
  }

  // ============================================================
  //  Aviso de privacidad + contador anónimo de uso (js/uso.js)
  // ============================================================
  function avisoPrivacidadHTML(){
    const u = window.AprensUso;
    const off = !u || u.desactivado();
    return `<div class="aviso" id="avisoPriv" style="margin-top:18px">🔒 Lo que escribes y registras se queda solo en tu dispositivo.
      ${u && u.publicado ? `<br>Para saber qué herramientas os resultan más útiles, la app puede contar de manera anónima cuántas veces entras, qué herramientas abres, cuánto rato las usas y cuántos registros guardas. Solo números: no sabe quién eres ni lo que escribes.
      ${u.bloqueadoPorNavegador() ? `<br><span class="aviso-uso">Tu navegador pide no ser rastreado (GPC), así que no se cuenta nada.</span>` :
      `<br><span class="aviso-uso">${off ? "Ahora no se cuentan tus visitas." : "Ahora se cuentan tus visitas de manera anónima."}</span>
      <button type="button" class="aviso-btn" id="usoToggle">${off ? "Contar mis visitas" : "No contar mis visitas"}</button>`}` : ""}</div>`;
  }
  function wireAvisoPrivacidad(){
    const b = document.getElementById("usoToggle");
    if(!b) return;
    b.onclick = function(){
      AprensUso.desactivar(!AprensUso.desactivado());
      const nb = document.getElementById("usoToggle"); if(nb) nb.focus();
    };
  }
  // Si la persona elige en el aviso de la primera vez, se actualiza el del inicio.
  document.addEventListener("aprens-uso", function(){
    const box = document.getElementById("avisoPriv");
    if(box){ box.outerHTML = avisoPrivacidadHTML(); wireAvisoPrivacidad(); }
  });

  // ============================================================
  //  Continuidad AIS · racha de presencia + recordatorio (offline)
  //  Todo en localStorage; nada sale del dispositivo.
  // ============================================================
  const CONT_KEY = "aprens_cont";
  function _isoDay(d){ return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
  function loadCont(){ try{ return JSON.parse(localStorage.getItem(CONT_KEY)) || {dias:[],recHora:null}; }catch(e){ return {dias:[],recHora:null}; } }
  function saveCont(c){ try{ localStorage.setItem(CONT_KEY, JSON.stringify(c)); }catch(e){} }
  function registrarPractica(){
    const c = loadCont(); const hoy = _isoDay(new Date());
    if(c.dias[c.dias.length-1] !== hoy){ c.dias.push(hoy); if(c.dias.length>400) c.dias = c.dias.slice(-400); saveCont(c); }
  }
  function _diaMenos(iso, n){ const p=iso.split("-").map(Number); const dt=new Date(p[0],p[1]-1,p[2]); dt.setDate(dt.getDate()-n); return _isoDay(dt); }
  function calcRacha(dias){
    if(!dias.length) return 0;
    const set = new Set(dias); const hoy=_isoDay(new Date()); const ayer=_diaMenos(hoy,1);
    let cursor;
    if(set.has(hoy)) cursor=hoy; else if(set.has(ayer)) cursor=ayer; else return 0;
    let n=0; while(set.has(cursor)){ n++; cursor=_diaMenos(cursor,1); } return n;
  }
  function diasDesde(dias){
    if(!dias.length) return Infinity;
    const ultimo = dias[dias.length-1]; const hoy=_isoDay(new Date());
    let n=0, cur=hoy; while(cur!==ultimo && n<400){ n++; cur=_diaMenos(hoy,n); } return n;
  }
  // sub: abre el ejercicio concreto (no la herramienta entera). nombre: lo que se va a hacer.
  const CTA_POR_FOCO = { L:"bajar_alerta", D:"honestidad_emocional", C:"herramienta_diaria" };
  const CTA_SUB = { herramienta_diaria:{sub:"sec1", nombre:"Respiración por curiosidad (1 min)", emoji:"🫁"} };
  function toolSugerido(){
    const id = CTA_POR_FOCO[focoPauta] || "herramienta_diaria";
    const t = (window.APRENS_TOOLS||[]).find(x=>x.id===id);
    const x = CTA_SUB[id];
    if(x) return {id:id+"/"+x.sub, nombre:x.nombre, emoji:x.emoji};
    return t ? {id:t.id, nombre:t.nombre, emoji:t.emoji} : {id:"herramienta_diaria/sec1", nombre:"Respiración por curiosidad (1 min)", emoji:"🫁"};
  }
  function continuidadHTML(){
    const c = loadCont(); const racha = calcRacha(c.dias); const desde = diasDesde(c.dias);
    const hoyHecho = c.dias[c.dias.length-1] === _isoDay(new Date());
    const sug = toolSugerido();
    let estado, cta = true;
    if(hoyHecho){
      estado = `<b>Hoy ya has estado contigo.</b> Cada día que vuelves, la presencia interna se automatiza un poco más.`;
      cta = false;
    } else if(racha>0){
      estado = `Llevas <b>${racha} ${racha===1?"día":"días"} seguidos</b>. Aún no has bajado hoy — un minuto basta para no soltar el hilo.`;
    } else if(c.dias.length){
      estado = `Hace <b>${desde} ${desde===1?"día":"días"}</b> que no practicas. La presencia se entrena <b>volviendo</b>, no siendo perfecta. ¿Un minuto ahora?`;
    } else {
      estado = `La constancia es lo que interioriza el AIS. <b>Empieza hoy tu racha de presencia</b> — un minuto basta.`;
    }
    const fuego = racha>0 ? `<div class="cont-racha"><span class="cont-fuego">🔥</span><span class="cont-num">${racha}</span><span class="cont-lbl">${racha===1?"día":"días"}<br>seguidos</span></div>` : "";
    const ctaHTML = cta ? `<a class="cont-cta" href="#/tool/${sug.id}">${sug.emoji} Practicar ahora · ${sug.nombre} →</a>` : "";
    const rec = c.recHora
      ? `<button class="cont-rec on" id="contRecBtn">🔔 Recordatorio diario a las ${c.recHora} · cambiar</button>`
      : `<button class="cont-rec" id="contRecBtn">🔔 Recordarme a diario</button>`;
    return `<section class="cont">
      <div class="cont-top">
        ${fuego}
        <div class="cont-body">
          <div class="cont-h">Tu presencia, cada día</div>
          <div class="cont-txt">${estado}</div>
          ${ctaHTML}
        </div>
      </div>
      <div class="cont-rec-wrap">
        ${rec}
        ${c.recHora?`<div class="cont-rec-hint">Te avisa el <b>calendario de tu móvil</b> a las ${c.recHora} —no la app. ¿No te llega? Vuelve a pulsar «Añadir a mi calendario» y confirma <b>«Añadir»</b> en el aviso de tu móvil.</div>`:""}
        <div class="cont-rec-panel" id="contRecPanel" hidden>
          <label>Hora <input type="time" id="contRecHora" value="${c.recHora||"20:00"}"></label>
          <a class="cont-rec-add" id="contRecAdd" href="#" target="_blank" rel="noopener">Añadir a mi calendario</a>
          <div class="cont-rec-note">Al pulsar, se abre el <b>calendario</b> con el evento diario: pulsa <b>«Añadir»</b> (en iPhone, arriba a la derecha). A partir de ahí es <b>tu calendario</b> quien te avisa cada día a esa hora —APRENS no envía avisos por sí solo—. La hora se ajusta al <b>cuarto de hora</b> más cercano.<br><span class="cont-rec-alt">¿No se abre el calendario? Ponte una alarma diaria en la app <b>Reloj</b> a esa hora.</span></div>
        </div>
      </div>
    </section>`;
  }
  // Recordatorio diario = archivo .ics REAL alojado (uno por cada cuarto de hora),
  // servido con Content-Type text/calendar. Es lo único fiable en iPhone (Safari y
  // app instalada): al abrirlo, iOS ofrece "Añadir al calendario". El data: URI no
  // funciona en iOS. Ajustamos la hora elegida al cuarto de hora más cercano.
  function snapCuarto(hhmm){
    const p=(hhmm||"20:00").split(":").map(Number);
    let h=p[0]||0, m=Math.round((p[1]||0)/15)*15;
    if(m===60){ m=0; h=(h+1)%24; }
    const pad=(n)=>String(n).padStart(2,"0");
    return { hhmm: pad(h)+":"+pad(m), file: pad(h)+pad(m) };
  }
  function urlICS(hhmm){ return "assets/ics/"+snapCuarto(hhmm).file+".ics"; }
  const ES_IOS = /iP(ad|hone|od)/.test(navigator.userAgent) ||
    (/Macintosh/.test(navigator.userAgent) && (navigator.maxTouchPoints||0) > 1);
  function wireCont(){
    const btn=document.getElementById("contRecBtn"), panel=document.getElementById("contRecPanel");
    if(btn && panel){ btn.onclick=()=>{ panel.hidden=!panel.hidden; }; }
    const add=document.getElementById("contRecAdd"), hora=document.getElementById("contRecHora");
    // En móvil (sobre todo iOS) abrir el .ics en el navegador para que el sistema
    // ofrezca "Añadir al calendario"; en escritorio, descargar el archivo.
    if(add){ if(ES_IOS){ add.removeAttribute("download"); } else { add.setAttribute("download","recordatorio-aprens.ics"); } }
    function refresh(){ if(add){ add.href=urlICS((hora&&hora.value)||"20:00"); } }
    if(hora){ hora.addEventListener("input", refresh); hora.addEventListener("change", refresh); }
    refresh();
    if(add){ add.addEventListener("click", ()=>{
      const c=loadCont(); c.recHora=snapCuarto((hora&&hora.value)||"20:00").hhmm; saveCont(c);
      if(!ES_IOS) setTimeout(renderHub, 1500);
    }); }
  }

  // ============================================================
  //  Micro-acción con valor · registro diario 0/1 (TEC: cap. 11.4 y Anexo D)
  //  «¿Hice hoy al menos una micro-acción desde mis valores, aunque sintiera
  //  activación?». Se guarda en aprens_db (viaja con el .json al panel).
  //  Escribe directo en el DB para no tocar el estado de Aprens.config().
  // ============================================================
  const CV_TOOL = { id:"microaccion_valor", nombre:"Micro-acción con valor (0/1)" };
  function cvEsc(s){ return String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }
  function cvDB(){ try{ const d=JSON.parse(localStorage.getItem("aprens_db")); if(d&&d.tools) return d; }catch(e){} return {schema:1, actualizado:null, paciente:{codigo:""}, tools:{}}; }
  function cvRecords(){ const b=cvDB().tools[CV_TOOL.id]; return (b&&b.records)||[]; }
  function cvSave(cv, desc){
    const d=cvDB(); const b=d.tools[CV_TOOL.id]||(d.tools[CV_TOOL.id]={meta:{nombre:CV_TOOL.nombre,v:1},records:[]});
    b.meta={nombre:CV_TOOL.nombre,v:1};
    const hoy=_isoDay(new Date());
    const rec={id:"cv-"+hoy, date:hoy, ts:Date.now(), param:"continuidad", cv:cv?1:0, descripcion:String(desc||"").trim().slice(0,200)};
    const i=b.records.findIndex(r=>r.date===hoy||r.id===rec.id); if(i>=0) b.records[i]=rec; else b.records.push(rec);
    b.records.sort((a,c)=>String(a.date).localeCompare(String(c.date)));
    d.actualizado=new Date().toISOString();
    try{ localStorage.setItem("aprens_db", JSON.stringify(d)); }catch(e){}
  }
  function cvHoyHTML(){
    const hoy=_isoDay(new Date()); const byDate={}; cvRecords().forEach(r=>{ if(r.date) byDate[r.date]=r; });
    const hoyRec=byDate[hoy]||null; const DIAS=["D","L","M","X","J","V","S"];
    let dots="", unos=0, con=0;
    for(let n=6;n>=0;n--){
      const iso=_diaMenos(hoy,n); const r=byDate[iso]; const p=iso.split("-").map(Number);
      const wd=DIAS[new Date(p[0],p[1]-1,p[2]).getDay()];
      let cls="none", sym="·"; if(r){ con++; if(r.cv===1){ unos++; cls="si"; sym="●"; } else { cls="no"; sym="○"; } }
      dots+=`<span class="cv-dot ${cls}${iso===hoy?" hoy":""}" title="${iso}"><i>${sym}</i><small>${wd}</small></span>`;
    }
    const estado = hoyRec
      ? (hoyRec.cv===1
          ? `<b>Hoy: 1.</b> ${hoyRec.descripcion?`«${cvEsc(hoyRec.descripcion)}»`:"Has actuado hacia lo que te importa, con lo que hubiera dentro."}`
          : `<b>Hoy: 0.</b> No pasa nada: mañana vuelve a estar la pregunta. Si aún queda día, puedes cambiarlo.`)
      : `Marca <b>1</b> si hoy has dado al menos un paso pequeño hacia lo que te importa <b>aunque hubiera activación</b>; <b>0</b> si no. Sin juicio: es un registro, no una nota.`;
    return `<section class="cvdia" id="cvdia">
      <div class="cv-h">Mi micro-acción de hoy · 0/1</div>
      <div class="cv-q">¿He hecho hoy al menos una <b>micro-acción desde mis valores</b>, aunque sintiera activación?</div>
      <div class="cv-txt">${estado}</div>
      <div class="cv-btns">
        <button class="cv-btn si${hoyRec&&hoyRec.cv===1?" on":""}" data-cv="1" type="button">Sí · 1</button>
        <button class="cv-btn no${hoyRec&&hoyRec.cv===0?" on":""}" data-cv="0" type="button">Hoy no · 0</button>
      </div>
      <div class="cv-desc"${hoyRec&&hoyRec.cv===1?"":" hidden"}>
        <input id="cvDesc" maxlength="200" placeholder="¿Cuál? (opcional, breve)" value="${hoyRec?cvEsc(hoyRec.descripcion||""):""}">
        <button class="cv-save" id="cvSave" type="button">Guardar</button>
      </div>
      <div class="cv-week">${dots}<span class="cv-week-n">${unos}/${con} ${con===1?"día registrado":"días registrados"} · últimos 7</span></div>
      <div class="cv-sub">Pequeña, observable, hacia lo que te importa — <b>no para aliviar</b>. El objetivo no es que desaparezca la sensación: es actuar desde tus valores mientras está presente. Se guarda en tu dispositivo y viaja con tu .json al panel.</div>
    </section>`;
  }
  function wireCV(){
    const sec=document.getElementById("cvdia"); if(!sec) return;
    const hoy=_isoDay(new Date());
    function refresh(){ sec.outerHTML=cvHoyHTML(); wireCV(); }
    sec.querySelectorAll(".cv-btn").forEach(b=>{ b.onclick=()=>{
      const cv=b.getAttribute("data-cv")==="1"; const prev=cvRecords().find(r=>r.date===hoy);
      cvSave(cv, cv&&prev?prev.descripcion:""); refresh();
    }; });
    const save=document.getElementById("cvSave"), inp=document.getElementById("cvDesc");
    if(save&&inp){
      save.onclick=()=>{ cvSave(true, inp.value); refresh(); };
      inp.addEventListener("keydown", e=>{ if(e.key==="Enter"){ e.preventDefault(); save.onclick(); } });
    }
  }

  // «La teoría, en vídeo»: tres vídeos breves con el profesional (portada del hub)
  function teoriaVideosHTML(){
    const vids=[
      ["video-tec.mp4","La Teoría del Efecto Consciente"],
      ["video-sobrepensamiento.mp4","El sobrepensamiento"],
      ["video-cerebro.mp4","Cómo funciona tu cerebro"]
    ];
    const cards=vids.map(([src,label])=>{
      const poster="/assets/video/"+src.replace("video-","poster-").replace(".mp4",".png");
      return `<figure style="margin:0;text-align:center">
      <video controls playsinline preload="none" poster="${poster}" style="width:100%;aspect-ratio:9/16;object-fit:contain;display:block;background:#000;border-radius:14px;box-shadow:0 8px 26px rgba(70,60,40,.14)"><source src="/assets/video/${src}" type="video/mp4"></video>
      <figcaption style="font-size:12px;color:#6e746c;margin:6px 0 0;line-height:1.3">▶ ${label}</figcaption></figure>`;
    }).join("");
    return `<div class="hub-sec"><span class="hub-sec-e">🎬</span><span class="hub-sec-t">La teoría, en vídeo</span></div>
      <div class="hub-sec-d">Tres vídeos breves con Tòfol Villalonga para entender lo esencial. Puedes verlos con calma.</div>
      <div class="hub-grid">${cards}</div>
      <a class="hs-act" href="#/tool/laboratorio_tec" style="margin-top:12px"><span class="se">🔬</span><span class="st">Profundizar en la teoría · Laboratorio TEC<small>El libro hecho laboratorio: entender, practicar y medir L·D·C</small></span><span class="sarr">→</span></a>`;
  }

  // «El recorrido»: las piezas narrativas del método (Fase 1 → Fase 2), en orden.
  // Sección aditiva; los vídeos se cargan bajo demanda (el SW no los precachea).
  function recorridoHTML(){
    const vids=[
      ["video-cuerpo.mp4","El día que tu cuerpo empezó a notarte","aparecer"],
      ["video-respirar.mp4","Respirar es aparecer","cómo se lo dices a tu cuerpo"],
      ["video-pregunta.mp4","La pregunta que casi nunca nos hacemos","permanecer"],
      ["video-yo.mp4","El yo que se construyó sin ti","volver a por quien dejaste fuera"],
      ["video-quedarte.mp4","Aprender a quedarte","la práctica: permanecer"],
      ["video-sentir.mp4","Sentir conscientemente","el porqué de la práctica AIS"]
    ];
    const cards=vids.map(([src,label,sub],i)=>{
      const poster="/assets/video/"+src.replace("video-","poster-").replace(".mp4",".png");
      return `<figure style="margin:0;text-align:center">
      <video controls playsinline preload="none" poster="${poster}" style="width:100%;aspect-ratio:9/16;object-fit:cover;display:block;background:#e3e8de;border-radius:14px;box-shadow:0 8px 26px rgba(70,60,40,.14)"><source src="/assets/video/${src}" type="video/mp4"></video>
      <figcaption style="font-size:12px;color:#6e746c;margin:6px 0 0;line-height:1.35"><b style="color:#516b5a">${i+1}.</b> ${label}<br><span style="font-style:italic;opacity:.85">${sub}</span></figcaption></figure>`;
    }).join("");
    return `<div class="hub-sec"><span class="hub-sec-e">🌱</span><span class="hub-sec-t">El recorrido · de aparecer a permanecer</span></div>
      <div class="hub-sec-d">Las piezas narrativas del método, para verlas en orden y con calma. No son ejercicios: son el hilo que da sentido a la práctica.</div>
      <div class="hub-grid">${cards}</div>`;
  }

  // «Mi recorrido · paso a paso»: lo que toca hoy, leído del estado de la
  // herramienta (tools-standalone/recorrido-tec.html, mismo origen).
  function recorridoHoyHTML(){
    const ETAPAS = [["Punto de partida","#6f665b"],["Entender","#8f5639"],["Aparecer","#2d795b"],["Permanecer","#3f6b74"],["Elegir y actuar","#8d641a"],["Consolidar","#7a4f8a"]];
    let st = null;
    try{ st = JSON.parse(localStorage.getItem("aprens.recorrido.v1")||"null"); }catch(e){ st = null; }
    const d = new Date(); d.setMinutes(d.getMinutes()-d.getTimezoneOffset());
    const hoyF = d.toISOString().slice(0,10);
    const etapa = st ? (st.etapa||0) : 0, col = ETAPAS[etapa][1];
    const r = st && st.resumen && st.resumen.f === hoyF ? st.resumen : null;
    const hoy = st && st.dias ? (st.dias[hoyF] || {}) : {};
    const hechos = r ? r.hechos : (hoy.m?1:0)+(hoy.md?1:0)+(hoy.n?1:0)+(hoy.cerrado?1:0);
    const total = r ? r.total : 5;
    const marcas = ETAPAS.map((_,i)=>`<i class="${i<=etapa?"on":""}"></i>`).join("");
    const cuerpo = st
      ? `<div class="rh-k">Etapa ${etapa} de 5 · ${ETAPAS[etapa][0]}</div>
         <div class="rh-t">Continuar mi recorrido</div>
         <div class="rh-bar"><i style="width:${Math.round(hechos*100/total)}%"></i></div>
         <div class="rh-d">Hoy: ${hechos} de ${total} hechos${r && r.paso ? ` · ${r.pasoHecho ? "paso de hoy hecho" : "tu paso de hoy"}: <b>${esc(r.paso)}</b>` : ""}</div>`
      : `<div class="rh-k">La forma principal de usar tu espacio</div>
         <div class="rh-t">Mi recorrido · paso a paso</div>
         <div class="rh-d">Cada día, <b>qué hacer y en qué orden</b>, según la Teoría del Efecto Consciente: entender → aparecer → permanecer → elegir → consolidar. Con autoevaluación al empezar y cada 4 semanas.</div>`;
    return `<a class="rec-hero" href="#/tool/recorrido_tec" style="--rh:${col}">
      <span class="rh-ic">🧭</span><span class="rh-b">${cuerpo}<span class="rh-m">${marcas}</span></span>
      <span class="rh-go">${st ? "Seguir" : "Empezar"} →</span></a>
      <div class="rh-note">Justo debajo tienes tu <b>agenda atencional</b>, para estructurar tu día y tu semana, y tus <b>cuatro herramientas básicas</b>, para tenerlas a mano cada día. El resto es tu <b>caja de apoyo</b>: el recorrido te irá llevando a cada una en su momento.</div>`;
  }

  // «Estructura tu semana»: la agenda atencional, entre el recorrido y las cuatro
  // herramientas básicas. Muestra lo de hoy del modo «Mi día» si ya hay algo apuntado.
  function agendaHTML(){
    let hoyTxt = "";
    try{
      const db = JSON.parse(localStorage.getItem("aprens_agenda_atencional_db")||"null");
      const d = new Date(), k = d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
      const L = db && db.dia && db.dia[k] && Array.isArray(db.dia[k].lineas) ? db.dia[k].lineas : [];
      if(L.length){ const h = L.filter(l=>l && l.hecha).length; hoyTxt = `Hoy: ${h} de ${L.length} hecho`; }
    }catch(e){ hoyTxt = ""; }
    return `<section class="agenda-sec" aria-labelledby="agTit">
      <div class="hub-sec"><span class="hub-sec-e">🗓️</span><span class="hub-sec-t" id="agTit">Estructura tu semana</span></div>
      <div class="hub-sec-d">Y estructurarás tu atención desde la plenitud y el sentido.</div>
      <a class="ag-card" href="#/tool/agenda_atencional">
        <span class="ag-b">
          <span class="ag-t">Agenda atencional</span>
          <span class="ag-d">Apunta lo que vas a hacer hoy, línea a línea, escrito o dictado. Cada cosa conecta con una parte de tu vida y con un para qué, y así se puede hacer con intención, sintiéndote y acompañándote, aunque no apetezca.</span>
          ${hoyTxt ? `<span class="ag-hoy">${esc(hoyTxt)}</span>` : ""}
        </span>
        <span class="ag-go">${hoyTxt ? "Seguir con mi día" : "Empezar mi día"} →</span>
      </a>
    </section>`;
  }

  // «Tus cuatro herramientas básicas»: las líneas básicas del AIS, a mano justo
  // debajo del recorrido. Cada una dice para qué sirve y lleva a su herramienta.
  function basicasHTML(){
    const B = [
      { para:"Para aparecer", e:"🫁", col:"#2d795b",
        t:"Respiración curiosa",
        d:"Una vez <b>cada hora</b>, unos 10 segundos, sobre todo cuando no hace falta. Y en cada <b>entrada y salida</b> de un lugar o de una situación, cogiendo de la mano a tu niño interno.",
        go:[["ais_curiosidad/respiracion","Respiración curiosa"],["ais_amor/entrada","Entradas y salidas"]] },
      { para:"Para permanecer", e:"✋", col:"#3f6b74",
        t:"Parada de pensamiento",
        d:"Cada vez que te enganchas a sobrepensar: <b>para, respira y vuelve</b>. 30, 40 o 50 veces al día, para que la atención no quede secuestrada.",
        go:[["ais_amor/parada","Parada de pensamiento"],["juegos_exposicion/carrusel","Juego: El carrusel"]] },
      { para:"Para integrar mi vulnerabilidad en mi familia", e:"🤗", col:"#8d641a",
        t:"Abrazo sentido",
        d:"En los encuentros, al llegar a casa: respira, nota la sensación y abraza con la <b>atención en la barriga</b>, desde la complicidad.",
        go:[["ais_amor/abrazo_sentido","Abrazo sentido"],["juegos_exposicion/casa","Juego: Llegar a casa"]] },
      { para:"Para validarme y darme espacio en mis vínculos", e:"💬", col:"#9c5238",
        t:"Honestidad emocional",
        d:"Con la <b>mano fija</b> en la barriga, el pecho o el cuello: «No sé por qué, pero noto una sensación aquí, y necesito compartirlo contigo».",
        go:[["honestidad_emocional/vinetas","Honestidad emocional"]] }
    ];
    const cards = B.map(b=>`<div class="bas-card" style="--bc:${b.col}">
        <div class="bas-para">${b.para}</div>
        <div class="bas-t"><span class="bas-e" aria-hidden="true">${b.e}</span>${b.t}</div>
        <div class="bas-d">${b.d}</div>
        <div class="bas-go">${b.go.map(([id,txt])=>`<a href="#/tool/${id}">${txt} →</a>`).join("")}</div>
      </div>`).join("");
    return `<section class="basicas" aria-labelledby="basTit">
      <div class="hub-sec"><span class="hub-sec-e">🧰</span><span class="hub-sec-t" id="basTit">Tus cuatro herramientas básicas</span></div>
      <div class="hub-sec-d">Para tenerlas a mano cada día, también cuando estás bien. Breve y frecuente vale más que largo y ocasional.</div>
      <div class="bas-grid">${cards}</div>
      <div class="bas-ficha"><span>📄 Las cuatro en una página:</span>
        <a href="assets/fichas/eines-ais-basiques/es.html" target="_blank" rel="noopener">Ver la ficha</a>
        <a href="assets/pdf/eines-ais-basiques.pdf" target="_blank" rel="noopener" download>Descargar PDF</a></div>
      <a class="bas-reg" href="#/tool/recorrido_tec">📝 Apúntalas en tu recorrido, en «Hoy › Durante todo el día» →</a>
    </section>`;
  }
  function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }
  function porqueHTML(){
    return `
      <section class="porque" id="porque">
        <div class="pq-tit">¿Para qué sirven estos ejercicios?</div>
        <p class="pq-lead">No buscan que te entiendas mejor, sino que aprendas <b>una nueva relación contigo</b>. Con la <b>Atención Interna Sensorial (AIS)</b> entrenas algo sencillo y profundo: parar, y llevar tu atención a lo que siente tu cuerpo — no para quitarlo, ni calmarlo, ni siquiera entenderlo, sino <b>para estar con ello</b>.</p>
        <div class="pq-sello">«Pase lo que pase dentro de mí, yo voy a estar aquí conmigo.»</div>
        <details class="pq-more"><summary>Leer el porqué completo</summary>
          <div class="pq-full">
            <p>La reconstrucción personal no se queda en entenderte, analizarte o saber por qué eres como eres. Tiene que convertirse en una <b>nueva relación contigo mismo</b>.</p>
            <p>Por eso trabajamos la <b>Atención Interna Sensorial (AIS)</b>: parar y llevar conscientemente tu atención hacia lo que está sintiendo tu cuerpo. No para quitar la sensación. No para tranquilizarla. Ni siquiera para entenderla. <b>Simplemente para estar con ella.</b></p>
            <p>Cada vez que haces AIS entrenas algo muy profundo: que, sea cual sea la sensación que aparezca —miedo, vacío, tristeza, tensión, inseguridad—, tú permanezcas ahí con ella. Es una forma de decirle a tu cuerpo, sin palabras: <i>«No necesito que estés bien para estar contigo. Estoy aquí también cuando duele».</i></p>
            <p>Y esto no ocurre porque un día lo entiendas: ocurre <b>por repetición</b>. Poco a poco, tu cuerpo comprueba que no lo abandonas cuando aparecen sensaciones difíciles, hasta que empieza a <b>confiar en ti</b>.</p>
            <p>Ese es el objetivo: <b>acompañar y querer a tu cuerpo desde el sentir</b>, sea cual sea la sensación. Comprenderte será importante. Pero la transformación llega cuando tu cuerpo empieza a experimentar, una y otra vez, algo distinto: <i>«Pase lo que pase dentro de mí, yo voy a estar aquí conmigo».</i></p>
            <p>La terapia es un entrenamiento. La atención, como un músculo, se fortalece cada vez que la pones. No desde la razón, ni el análisis, ni el «por qué». Simplemente: <b>sentir conscientemente</b>.</p>
          </div>
        </details>
      </section>`;
  }

  // Las tres puertas (L/D/C): marco por parámetro TEC. Espeja las «puertas» de
  // aprens-inicio; cada una abre su herramienta principal y sugiere dos afines.
  function puertasHTML(){
    const byId = {}; (window.APRENS_TOOLS||[]).forEach(t=>{ byId[t.id]=t; });
    const P = [
      { emoji:"🛑", tit:"Parar a tiempo", sub:"Latencia", col:"var(--azul)",
        obj:"Ganar un instante entre lo que sientes y lo que haces, para elegir en vez de reaccionar.",
        main:"bajar_alerta", chips:["control_ira","estoy_aqui_conmigo"], lab:"s-cadena" },
      { emoji:"🌬️", tit:"Estar presente", sub:"Densidad", col:"var(--verde)",
        obj:"Aparecer por dentro y sostener lo que sientes, sin luchar contra ello.",
        main:"herramienta_diaria", mainSub:"sec1", mainTxt:"🫁 Empezar · Respiración por curiosidad (1 min) →", chips:["acompanar_sensacion","ais_basicas"], lab:"s-afeccion" },
      { emoji:"🧭", tit:"Seguir tu dirección", sub:"Continuidad", col:"var(--oro)",
        obj:"Que tus acciones, día a día, vayan hacia lo que de verdad te importa.",
        main:"brujula_valores", chips:["honestidad_emocional","agenda_atencional"], lab:"s-ais" }
    ];
    const cards = P.map(d=>{
      const main = byId[d.main];
      const chips = d.chips.map(id=>byId[id]).filter(Boolean)
        .map(t=>`<a class="puerta-chip" href="#/tool/${t.id}">${t.emoji} ${t.nombre}</a>`).join("");
      const cta = main
        ? `<a class="puerta-cta" href="#/tool/${main.id}${d.mainSub?"/"+d.mainSub:""}">${d.mainTxt || main.emoji+" Empezar · "+main.nombre+" →"}</a>`
        : "";
      return `<div class="puerta" style="--pc:${d.col}">
        <div class="puerta-h"><span class="puerta-e">${d.emoji}</span>
          <span class="puerta-tt"><b>${d.tit}</b><small>${d.sub}</small></span></div>
        <p class="puerta-obj">${d.obj}</p>
        ${cta}
        ${chips?`<div class="puerta-chips">${chips}</div>`:""}
        <a class="puerta-chip" href="#/tool/laboratorio_tec/${d.lab}" style="margin-top:8px;display:inline-flex">🔬 Entender el porqué · Laboratorio TEC</a>
      </div>`;
    }).join("");
    return `<section class="puertas">
      <div class="hub-sec"><span class="hub-sec-e">🚪</span><span class="hub-sec-t">Las tres puertas · por dónde entrar</span></div>
      <div class="hub-sec-d">Todo el trabajo se ordena en tres: <b>parar a tiempo</b> (latencia), <b>estar presente</b> (densidad) y <b>seguir tu dirección</b> (continuidad). Elige por tu objetivo de hoy — tu psicólogo/a te dirá cuál te toca.</div>
      <div class="puertas-grid">${cards}</div>
    </section>`;
  }

  // ---- El AIS en un vistazo · la silueta y las dos luces ------------------
  // El núcleo de todo el método, mostrado con el ejercicio de la silueta:
  // la atención consciente (luz amarilla) nace en la cabeza, el aire (azul)
  // hace de cebo, y la atención baja a la barriga y se queda dando presencia.
  function aisNucleoHTML(){
    return `
      <div class="hub-sec"><span class="hub-sec-e">🫁</span><span class="hub-sec-t">El AIS, en un vistazo</span></div>
      <div class="hub-sec-d">El eje de todo el método, en un gesto. Míralo —y pruébalo— aquí.</div>
      <section class="porque ais-nucleo">
        <p class="pq-lead">Todas las herramientas de este espacio entrenan un mismo gesto: llevar <b>tu atención consciente</b> a lo que siente el cuerpo, y quedarte. Puedes verlo —y probarlo— aquí:</p>
        <div id="aisNucleoBox" style="max-width:250px;margin:8px auto 2px"></div>
        <div class="ais-nucleo-pasos" style="display:flex;flex-direction:column;gap:9px;margin:12px 2px 4px;font-size:.95rem;line-height:1.45;color:#4a544e">
          <div style="display:flex;gap:10px;align-items:flex-start"><span style="width:13px;height:13px;border-radius:50%;flex:none;margin-top:4px;background:radial-gradient(circle at 40% 40%,#FFFBEF,#E9B458)"></span><span><b>Tu atención consciente</b> (luz amarilla) nace arriba, en la cabeza — donde solemos vivir: pensando, dándole vueltas.</span></div>
          <div style="display:flex;gap:10px;align-items:flex-start"><span style="width:13px;height:13px;border-radius:50%;flex:none;margin-top:4px;background:radial-gradient(circle at 40% 40%,#EAF6FF,#3FA6D8)"></span><span><b>El aire</b> (luz azul) entra por la nariz y hace de <b>cebo</b>: le da a tu atención algo sencillo a lo que seguir hacia dentro.</span></div>
          <div style="display:flex;gap:10px;align-items:flex-start"><span style="width:13px;height:13px;border-radius:50%;flex:none;margin-top:4px;background:radial-gradient(circle at 40% 40%,#FFFBEF,#E9B458)"></span><span>Así tu atención <b>baja hasta la barriga</b> y <b>se queda</b> ahí, dando presencia — aunque el aire vuelva a salir.</span></div>
        </div>
        <div class="pq-sello">Aparecer para el cuerpo, permanecer, y desde una actitud en la que el cuerpo se sienta querido.</div>
        <button type="button" class="hs-act" id="aisGoRespira" style="width:100%;margin-top:14px;cursor:pointer;font:inherit;text-align:left">
          <span class="se">🫁</span><span class="st">Ir a las herramientas de respiración<small>Practica este gesto en tu día a día</small></span><span class="sarr">→</span></button>
        <details class="pq-more" style="margin-top:12px"><summary>Qué entrenamos con todas las herramientas</summary>
          <div class="pq-full">
            <p>El objetivo de cada ejercicio es que este <b>gesto atencional</b> se vuelva tuyo, casi automático: que tu conciencia —que tiende a quedarse arriba, en la cabeza— aprenda el camino de <b>bajar y dar presencia allá abajo</b>, en las tripas, donde el cuerpo siente.</p>
            <p>No se trata de pensar el cuerpo, ni de calmarlo, ni de arreglarlo. Se trata de <b>estar</b> con lo que hay, desde una actitud amable, para que el cuerpo compruebe —una y otra vez— que no lo abandonas. Ese vector de tu atención, repetido, es la <b>nueva relación contigo</b>.</p>
          </div>
        </details>
      </section>`;
  }

  // ---- Índice de apartados (al principio del hub) -------------------------
  // Botones que llevan directos a cada apartado. No son enlaces con #ancla
  // porque el hash es del router (#/ y #/tool/...): al cambiarlo se repintaría
  // el hub y se perdería la posición. Se desplaza con scroll, sin tocar la URL.
  function slugSec(txt){
    const base = txt.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")
      .replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
    return base ? "sec-"+base : "";
  }
  // Enlace profundo a un apartado del hub (#/sec/<id>), p. ej. desde el
  // Laboratorio TEC o desde «Mi espacio APRENS». Los ids son los del índice.
  // Apartados que han cambiado de nombre: los enlaces antiguos (p. ej. del Laboratorio TEC) siguen llevando a su sitio.
  const APARTADOS_ANTIGUOS = { "sec-peques-y-familias":"edad-peques" };
  function irAApartado(id){
    id = APARTADOS_ANTIGUOS[id] || id;
    setTimeout(()=>{
      const el = document.getElementById(id);
      if(!el) return;
      if(el.tagName === "DETAILS") el.open = true;
      irASeccion(el);
    }, 80);
  }
  function irASeccion(sec){
    const head = document.querySelector(".header");
    const off = (head ? head.offsetHeight : 0) + 10;   // la cabecera es sticky
    const y = sec.getBoundingClientRect().top + window.pageYOffset - off;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: Math.max(0,y), behavior: quieto ? "auto" : "smooth" });
    sec.classList.remove("idx-hit");
    void sec.offsetWidth;                 // reinicia el destello si se repite apartado
    sec.classList.add("idx-hit");
    sec.setAttribute("tabindex","-1");
    try{ sec.focus({preventScroll:true}); }catch(e){}
  }
  function montarIndice(){
    // Las cuatro herramientas básicas ya están justo encima del índice: no llevan botón.
    const secs = Array.from(screen.querySelectorAll(".hub-sec")).filter(s=>!s.closest(".basicas") && !s.closest(".agenda-sec"));
    if(secs.length < 2) return;
    const nav = document.createElement("nav");
    nav.className = "hub-idx";
    nav.setAttribute("aria-label","Índice de apartados");
    const tit = document.createElement("div");
    tit.className = "hub-idx-t";
    tit.innerHTML = '<span aria-hidden="true">🧭</span>Ir directo a un apartado';
    const chips = document.createElement("div");
    chips.className = "hub-idx-chips";

    secs.forEach((sec,i)=>{
      const t = sec.querySelector(".hub-sec-t");
      if(!t) return;
      const nombre = t.textContent.trim();
      if(!sec.id){
        let id = slugSec(nombre) || ("sec-"+i);
        if(document.getElementById(id)) id = id+"-"+i;
        sec.id = id;
      }
      const b = document.createElement("button");
      b.type = "button";
      b.className = "idx-chip";
      b.dataset.sec = sec.id;

      const emo = sec.querySelector(".hub-sec-e");
      const img = sec.querySelector(".hub-sec-thumb img");
      if(emo){
        const ie = document.createElement("span");
        ie.className = "idx-e"; ie.setAttribute("aria-hidden","true");
        ie.textContent = emo.textContent;
        b.appendChild(ie);
      } else if(img){
        const w = document.createElement("span"); w.className = "idx-thumb";
        const im = document.createElement("img");
        im.src = img.getAttribute("src"); im.alt = ""; im.loading = "lazy";
        w.appendChild(im); b.appendChild(w);
      }
      // En el botón cabe el nombre corto (lo de antes del «·»); el título
      // completo queda en el apartado y como descripción del botón (title).
      const corto = nombre.split(" · ")[0];
      const n = document.createElement("span");
      n.className = "idx-n"; n.textContent = corto;
      b.title = nombre;
      b.appendChild(n);

      // Nº de fichas del apartado: la rejilla que va justo después del título.
      let el = sec.nextElementSibling, grid = null;
      while(el && !el.classList.contains("hub-sec")){
        if(el.classList.contains("hub-grid")){ grid = el; break; }
        el = el.nextElementSibling;
      }
      const cuantas = grid ? grid.children.length : 0;
      if(cuantas){
        const c = document.createElement("span");
        c.className = "idx-c";
        c.textContent = String(cuantas);
        b.append(" "); // separa nombre y número en el texto leído (no cambia nada en el flex)
        b.appendChild(c);
      }
      // El nombre accesible empieza por lo que se ve («Superar miedos 12»): así
      // también funciona quien maneja el móvil con la voz diciendo lo que lee.
      b.setAttribute("aria-label", corto + (cuantas ? ", " + (cuantas===1 ? "1 ficha" : cuantas+" fichas") : ""));
      chips.appendChild(b);
    });
    if(!chips.children.length) return;

    chips.addEventListener("click", ev=>{
      const b = ev.target.closest(".idx-chip");
      if(!b) return;
      const sec = document.getElementById(b.dataset.sec);
      if(sec) irASeccion(sec);
    });
    nav.appendChild(tit); nav.appendChild(chips);
    // El índice va debajo del recorrido (lo principal), de las cuatro herramientas
    // básicas y de la bienvenida.
    const bienvenida = screen.querySelector(".basicas") || screen.querySelector(".rh-note") || screen.querySelector(".hub-welcome");
    if(bienvenida) bienvenida.insertAdjacentElement("afterend", nav);
    else screen.insertAdjacentElement("afterbegin", nav);
  }

  function renderHub(){
    if(window.AprensUso) AprensUso.cerrar();
    removeExportBar();
    screen.classList.remove("iframe-host");
    backBtn.style.display = "none";
    if(homeBtn) homeBtn.style.display = "none";
    document.body.classList.remove("en-tool");
    titleEl.textContent = "APRENS";
    const tools = window.APRENS_TOOLS || [];
    const byId = {}; tools.forEach(t=>{ byId[t.id]=t; });
    const usados = {};

    // Secciones por edades. «Para todos» (lo básico, abierto siempre) va arriba, con el recorrido y las
    // herramientas básicas; después Adultos, Adolescentes, Peques y Familias. Sin «edad», un grupo es de adultos.
    const EDADES = [
      { k:"todos",    id:"edad-todos",    t:"🤲 Para todos" },
      { k:"adultos",  id:"edad-adultos",  t:"🧑 Adultos" },
      { k:"adol",     id:"edad-adol",     t:"🎒 Adolescentes" },
      { k:"peques",   id:"edad-peques",   t:"🧸 Peques" },
      { k:"familias", id:"edad-familias", t:"🏡 Familias" }
    ];
    const edadDe = g => g.edad || "adultos";
    let secciones = "";
    const seccionesEdad = {};
    GRUPOS.forEach(g=>{
      const gtools = g.ids.map(id=>byId[id]).filter(Boolean);
      const gpdfs = g.pdfs || [];
      if(!gtools.length && !gpdfs.length) return;
      gtools.forEach(t=>{ usados[t.id]=1; });
      const cards = gtools.map(hubCard).join("") + gpdfs.map(pdfCard).join("");
      const secIco = g.img
        ? `<span class="hub-sec-thumb"><img src="${g.img}" alt="" loading="lazy"></span>`
        : `<span class="hub-sec-e">${g.emoji}</span>`;
      seccionesEdad[edadDe(g)] = (seccionesEdad[edadDe(g)]||"") + `<div class="hub-sec"${g.id ? ` id="${g.id}"` : ""}>${secIco}<span class="hub-sec-t">${g.label}</span></div>
        <div class="hub-sec-d">${g.desc}</div>
        <div class="hub-grid">${cards}</div>`;
    });
    const otras = tools.filter(t=>!usados[t.id] && !t.oculta);
    if(otras.length){
      seccionesEdad.adultos = (seccionesEdad.adultos||"") + `<div class="hub-sec"><span class="hub-sec-e">🧩</span><span class="hub-sec-t">Otras</span></div>
        <div class="hub-grid">${otras.map(hubCard).join("")}</div>`;
    }
    // Los grupos «para todos» siguen a lo básico; cada edad lleva su título (el de «Para todos» va arriba).
    secciones += seccionesEdad.todos || "";
    EDADES.slice(1).forEach(e=>{ if(seccionesEdad[e.k]) secciones += `<h2 class="hub-edad" id="${e.id}">${e.t}</h2>` + seccionesEdad[e.k]; });
    // Atajos por tema (Deporte, Trabajo…) junto a los de edad: llevan directos a su apartado.
    // También se pueden enlazar desde fuera: aprens-app.netlify.app/#/sec/sec-deporte
    const atajos = GRUPOS.filter(g=>g.atajo && g.id && g.ids.some(id=>byId[id])).map(g=>({ id:g.id, t:g.atajo }));
    const navEdades = `<nav class="hub-edades" aria-label="Secciones por edades y temas">${EDADES.filter(e=>e.k==="todos"||seccionesEdad[e.k]).concat(atajos).map(e=>`<a href="#${e.id}" data-edad="${e.id}">${e.t}</a>`).join("")}</nav>`;

    const focoBanner = focoPauta && ["L","D","C"].includes(focoPauta)
      ? `<div class="aviso" style="margin-bottom:16px">🎯 <b>Foco de esta semana:</b> ${({L:"Latencia",D:"Densidad",C:"Continuidad"})[focoPauta]}. Tu psicólogo/a te ha pautado prestar atención especial a este parámetro.</div>`
      : "";

    screen.innerHTML = `
      <div class="hub-welcome">
        <img src="tools-standalone/assets/editorial/acompanar-la-sensacion.webp" alt="" loading="eager">
        <div class="hub-welcome-copy">
          <div class="htitulo">Tu espacio APRENS</div>
          <div class="hsubt">Empieza por tu recorrido: te dice qué hacer cada día y en qué orden.</div>
        </div>
      </div>
      <section class="acc" id="acceso" aria-labelledby="accTit" hidden></section>
      ${navEdades}
      <h2 class="hub-edad" id="edad-todos">🤲 Para todos <span class="hub-edad-b">siempre abierto</span></h2>
      ${recorridoHoyHTML()}
      ${agendaHTML()}
      ${basicasHTML()}
      ${porqueHTML()}
      ${aisNucleoHTML()}
      ${vinetaHTML()}
      ${abrazoHTML()}
      ${honestidadHTML()}
      ${casaHTML()}
      ${puertasHTML()}
      ${continuidadHTML()}
      ${cvHoyHTML()}
      ${focoBanner}
      ${teoriaVideosHTML()}
      ${recorridoHTML()}
      ${historiaHTML()}
      ${secciones}
      <h2 class="hub-edad" id="edad-material">📚 Material de apoyo y libros</h2>
      ${docsHTML()}
      ${librosHTML()}
      ${avisoPrivacidadHTML()}`;
    wireAvisoPrivacidad();
    wireCont();
    wireCV();
    montarIndice();
    if(window.AprensAcceso) AprensAcceso.montar(document.getElementById("acceso"));
    // Los enlaces del índice por edades bajan al apartado sin cambiar la ruta (#/) de la app.
    screen.querySelectorAll(".hub-edades a").forEach(a=>a.addEventListener("click", e=>{
      e.preventDefault(); const d=document.getElementById(a.dataset.edad); if(d) irASeccion(d);
    }));
    montarNucleoAIS();
    montarVineta();
    montarAbrazo();
    montarHonestidad();
    montarCasa();
  }

  // «Para · respira · vuelve»: la parada de pensamiento (TEC 11.2 §1) en tres
  // viñetas, con la silueta AIS en la tercera. Componente compartido
  // (js/vineta-atencion.js), el mismo que usan las herramientas standalone.
  function vinetaHTML(){
    const byId = {}; (window.APRENS_TOOLS||[]).forEach(t=>{ byId[t.id]=t; });
    const chips = ["herramienta_diaria","agenda_atencional","salidas_paso_a_paso"].map(id=>byId[id]).filter(Boolean)
      .map(t=>`<a class="puerta-chip" href="#/tool/${t.id}">${t.emoji} ${t.nombre}</a>`).join("");
    return `<section class="vineta-sec">
      <div class="hub-sec"><span class="hub-sec-e">🎞️</span><span class="hub-sec-t">Para · respira · vuelve</span></div>
      <div class="hub-sec-d">La parada de pensamiento, en tres viñetas. <i>«Al darme cuenta de que me distraigo, sobrepienso o entro en piloto automático: digo STOP, hago una respiración y llevo la atención al estómago, pecho o cuello durante 4–5 segundos. Aunque no sienta nada, la mantengo ahí. Solo después, vuelvo a lo que estaba haciendo.»</i></div>
      <div id="vinetaHub" style="margin-top:10px"></div>
      ${chips?`<div class="puerta-chips" style="margin-top:10px">${chips}</div>`:""}
    </section>`;
  }
  // «Abrazo sentido»: la herramienta nuclear 4 (TEC 9.5) en cuatro viñetas —respira,
  // ánclate en la barriga, abraza a los tuyos, todo cabe en la manada—. Componente
  // compartido (js/vineta-abrazo.js), el mismo que usan las herramientas standalone.
  function abrazoHTML(){
    const byId = {}; (window.APRENS_TOOLS||[]).forEach(t=>{ byId[t.id]=t; });
    const chips = ["herramienta_diaria","tracker_tec","ais_basicas"].map(id=>byId[id]).filter(Boolean)
      .map(t=>`<a class="puerta-chip" href="#/tool/${t.id}">${t.emoji} ${t.nombre}</a>`).join("");
    return `<section class="vineta-sec">
      <div class="hub-sec"><span class="hub-sec-e">🤍</span><span class="hub-sec-t">Abrazo sentido · respira, ánclate y abraza</span></div>
      <div class="hub-sec-d">El abrazo sentido, en cuatro viñetas. <i>«Al llegar a casa o al reencontrarte con alguien querido: respira, identifica tu sensación interna durante unos segundos y desde ahí abraza con presencia. No es un abrazo automático.»</i></div>
      <div id="abrazoHub" style="margin-top:10px"></div>
      ${chips?`<div class="puerta-chips" style="margin-top:10px">${chips}</div>`:""}
    </section>`;
  }
  // «Honestidad emocional»: la frase honesta (TEC 8.6 y 9.6) en cinco viñetas —la
  // campana del «¿por qué?», anclarse, «no sé por qué», compartir, atención amplia—.
  function honestidadHTML(){
    const byId = {}; (window.APRENS_TOOLS||[]).forEach(t=>{ byId[t.id]=t; });
    const chips = ["honestidad_emocional","herramienta_diaria","tracker_tec"].map(id=>byId[id]).filter(Boolean)
      .map(t=>`<a class="puerta-chip" href="#/tool/${t.id}">${t.emoji} ${t.nombre}</a>`).join("");
    return `<section class="vineta-sec">
      <div class="hub-sec"><span class="hub-sec-e">💬</span><span class="hub-sec-t">Honestidad emocional · no sé por qué, pero lo noto aquí</span></div>
      <div class="hub-sec-d">La frase honesta, en cinco viñetas. <i>«No sé por qué, pero ahora noto una sensación aquí»</i>, con la mano señalando el lugar y un tono sereno: primero reconocer, después explicar.</div>
      <div id="honestidadHub" style="margin-top:10px"></div>
      ${chips?`<div class="puerta-chips" style="margin-top:10px">${chips}</div>`:""}
    </section>`;
  }
  // «La casa de nuestro vínculo»: cuatro pilares (comunicación, confianza, respeto y
  // honestidad emocional); la honestidad es transversal a los otros tres.
  function casaHTML(){
    if(!window.VinetaVinculo) return "";
    return `<section class="vineta-sec">
      <div class="hub-sec"><span class="hub-sec-e">🏠</span><span class="hub-sec-t">La casa de nuestro vínculo · cuatro pilares</span></div>
      <div class="hub-sec-d">Nuestra relación es una casa que sostienen cuatro pilares: comunicación, confianza, respeto y honestidad emocional. Si son fuertes, la casa no nos cae encima. Y la honestidad emocional es transversal: pasa por dentro de los otros tres.</div>
      <div id="casaHub" style="margin-top:10px"></div>
      <div class="puerta-chips" style="margin-top:10px"><a class="puerta-chip" href="#/tool/honestidad_emocional">🤍 Honestidad emocional</a></div>
    </section>`;
  }
  var hubCasa = null;
  function pararCasa(){ if(hubCasa){ try{ hubCasa.destroy(); }catch(e){} hubCasa = null; } }
  function montarCasa(){
    pararCasa();
    var box = document.getElementById("casaHub");
    if(box && window.VinetaVinculo){ hubCasa = VinetaVinculo.mount(box, { lang:"es", titulo:"", pie:true }); }
  }
  var hubHonestidad = null;
  function pararHonestidad(){ if(hubHonestidad){ try{ hubHonestidad.destroy(); }catch(e){} hubHonestidad = null; } }
  function montarHonestidad(){
    pararHonestidad();
    var box = document.getElementById("honestidadHub");
    if(box && window.VinetaHonestidad){ hubHonestidad = VinetaHonestidad.mount(box, { lang:"es", titulo:"", pie:true }); }
  }
  var hubAbrazo = null;
  function pararAbrazo(){ if(hubAbrazo){ try{ hubAbrazo.destroy(); }catch(e){} hubAbrazo = null; } }
  function montarAbrazo(){
    pararAbrazo();
    var box = document.getElementById("abrazoHub");
    if(box && window.VinetaAbrazo){ hubAbrazo = VinetaAbrazo.mount(box, { lang:"es", titulo:"", pie:true }); }
  }
  var hubVineta = null;
  function pararVineta(){ if(hubVineta){ try{ hubVineta.destroy(); }catch(e){} hubVineta = null; } }
  function montarVineta(){
    pararVineta();
    var box = document.getElementById("vinetaHub");
    if(box && window.VinetaAtencion){
      hubVineta = VinetaAtencion.mount(box, { silueta:true, titulo:"", pie:true });
    }
  }

  // Silueta viva del núcleo AIS en el hub (organismo realista, dos luces).
  var hubRespiro = null;
  function pararNucleoAIS(){ if(hubRespiro){ try{ hubRespiro.destroy(); }catch(e){} hubRespiro = null; } pararVineta(); pararAbrazo(); pararHonestidad(); pararCasa(); }
  function montarNucleoAIS(){
    pararNucleoAIS();
    var box = document.getElementById("aisNucleoBox");
    if(box && window.RespiroAIS){
      hubRespiro = RespiroAIS.mount(box, {
        lang:"es", figure:"organism", showControl:true, showZones:false,
        rhythm:{ inhale:4000, anchor:2000, exhale:6000, pause:1500 }
      });
    }
    // Acceso directo a las herramientas de respiración (apartado «Práctica AIS»).
    var goBtn = document.getElementById("aisGoRespira");
    if(goBtn){ goBtn.onclick = function(){
      var target = Array.from(screen.querySelectorAll(".hub-sec")).find(function(s){
        var t = s.querySelector(".hub-sec-t"); return t && t.textContent.trim().indexOf("Práctica AIS") === 0;
      });
      if(target) irASeccion(target);
    }; }
  }

  function renderTool(id, sub){
    const tool = (window.APRENS_TOOLS||[]).find(t=>t.id===id);
    // Las externas no tienen pantalla dentro de la app: si se llega por URL,
    // se vuelve al hub (desde el hub se abren con su enlace).
    if(!tool || !tool.migrada || tool.externa){ location.hash = "#/"; return; }
    if(!abierta(tool.id)){ pararNucleoAIS(); removeExportBar(); renderCerrada(tool); return; }
    if(tool.enlace){ location.href = tool.enlace; return; }
    if(window.AprensUso) AprensUso.abrir(id);
    pararNucleoAIS();
    registrarPractica();
    removeExportBar();
    backBtn.style.display = "inline-flex";
    if(homeBtn) homeBtn.style.display = "inline-flex";
    document.body.classList.add("en-tool");
    titleEl.textContent = tool.nombre;
    screen.innerHTML = "";
    screen._aprensRec = null;

    // Herramientas grandes/legacy integradas como standalone (iframe, mismo origen)
    if(tool.iframe){
      screen.classList.add("iframe-host");
      const f = document.createElement("iframe");
      f.className = "tool-frame";
      f.title = tool.nombre;
      // Enlace profundo #/tool/<id>/<seccion>: la herramienta lo recibe como #seccion.
      f.src = tool.iframe + (sub ? "#" + sub : "");
      screen.appendChild(f);
      return;
    }

    screen.classList.remove("iframe-host");
    const mod = window["APRENS_TOOL_"+id];
    if(!mod){ location.hash = "#/"; return; }
    mod.mount(screen);
  }

  // Posición en el historial de la app: cada entrada lleva su número (history.state.apPos),
  // así se distingue de verdad ir atrás, ir adelante o abrir algo nuevo.
  let apPos = 0;
  // ¿Se ha entrado desde Mi espacio? (sus enlaces llevan ?desde=espacio). Entonces, en el
  // principio, «← Atrás» vuelve a Mi espacio; si no, va al menú de la app.
  const desdeEspacio = new URLSearchParams(location.search).get("desde") === "espacio";
  function route(){
    const h = location.hash || "#/";
    // Cada navegación reinicia el gancho de "atrás interno"; la herramienta lo
    // vuelve a poner si tiene pantallas propias por las que retroceder.
    window.APRENS_toolBack = null;
    // Enlace del WhatsApp: #/codigo/APR-XXXX-XXXX → se activa el código y se queda en el menú.
    // (También #codigo=…, el formato de los enlaces antiguos de Mi espacio, que ahora redirige aquí.)
    const mc = h.match(/^#\/codigo\/([A-Za-z0-9-]{8,20})$/) || h.match(/^#codigo=([A-Za-z0-9-]{8,20})$/);
    if(mc){
      try{ history.replaceState(history.state, "", location.pathname + location.search + "#/"); }catch(e){}
      route();
      if(window.AprensAcceso){ AprensAcceso.activar(mc[1]); const c=document.getElementById("acceso"); if(c) c.scrollIntoView({block:"start"}); }
      return;
    }
    const st = history.state;
    if(st && typeof st.apPos === "number") apPos = st.apPos;            // atrás o adelante a una entrada conocida
    else {                                                              // entrada nueva
      if(route.yaHabia) apPos++;
      try{ history.replaceState({ apPos }, ""); }catch(e){}
    }
    route.yaHabia = true;
    const m = h.match(/^#\/tool\/([\w-]+)(?:\/([\w-]+))?/);
    const sec = h.match(/^#\/sec\/([\w-]+)/);
    if(m) renderTool(m[1], m[2]);
    else { renderHub(); if(sec) irAApartado(sec[1]); }
  }

  function marcoHerramienta(){ return screen.querySelector("iframe.tool-frame"); }
  // Al ir al inicio, antes se deshacen los pasos internos que haya dejado la herramienta en el
  // historial; si no, al volver atrás desde el menú se reabriría la herramienta en pantallas muertas.
  function goHome(){
    let d = 0;
    const fr = marcoHerramienta();
    try{ d = (fr && fr.contentWindow && fr.contentWindow.AprensAtras) ? fr.contentWindow.AprensAtras.profundidad() : 0; }catch(e){ d = 0; }
    const alMenu = () => { if((location.hash||"#/") !== "#/") location.hash = "#/"; };
    if(d > 0){
      let hecho = false;
      const fin = () => { if(!hecho){ hecho = true; alMenu(); } };
      try{ fr.contentWindow.addEventListener("popstate", () => setTimeout(fin, 0), { once:true }); }catch(e){}
      history.go(-d);
      setTimeout(fin, 500);
      return;
    }
    alMenu();
  }
  // El logo/título lleva siempre al inicio.
  const brand = document.querySelector(".header .hlogo");
  if(brand){ brand.style.cursor = "pointer"; brand.setAttribute("role","button"); brand.setAttribute("aria-label","ap · Inicio"); brand.onclick = goHome; }
  const brandTitle = document.getElementById("htitle");
  if(brandTitle){ brandTitle.style.cursor = "pointer"; brandTitle.onclick = goHome; }

  backBtn.onclick = () => {
    // 1) Herramienta como módulo en la ventana principal: que retroceda en sus pantallas.
    if(typeof window.APRENS_toolBack === "function" && window.APRENS_toolBack() === true) return;
    // 1b) Herramienta en iframe (mismo origen): consulta su gancho interno de "atrás".
    //     Así el botón de la cabecera retrocede paso a paso también dentro del iframe.
    const fr = marcoHerramienta();
    if(fr && fr.contentWindow){
      try{
        const h = fr.contentWindow.APRENS_toolBack;
        if(typeof h === "function" && h() === true) return;
      }catch(e){ /* si por lo que sea no es accesible, seguimos */ }
    }
    // 2) Si no, un paso atrás de verdad en la app; al principio, a Mi espacio si se vino de allí,
    //    y si no, al menú de la app.
    if(apPos > 0 || desdeEspacio) history.back();
    else location.hash = "#/";
  };
  if(homeBtn) homeBtn.onclick = goHome;
  window.addEventListener("hashchange", route);
  route();
})();
