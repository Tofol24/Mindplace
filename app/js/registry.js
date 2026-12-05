/* ============================================================
   APRENS · Registro de herramientas (MVP1)
   ------------------------------------------------------------
   Fuente única de verdad para el hub y el router.
   - migrada:true  → tiene módulo en /js/tools/<id>.js con export mount()
   - migrada:false → aparece en el hub como "próximamente" (pendiente de portar)

   Para migrar una herramienta: crea /js/tools/<id>.js siguiendo el patrón de
   cuestionario-tec.js (reutiliza su CFG actual tal cual) y pon migrada:true.
   ============================================================ */
window.APRENS_TOOLS = [
  // oculta:true → no sale en el inicio (ni en «otras»), pero sigue abriéndose por su
  // enlace directo (#/tool/cuestionario_tec) y el panel lee sus registros antiguos.
  // Se retira del inicio porque se solapa con el seguimiento del Screening TEC/AIS.
  { id:"cuestionario_tec", emoji:"📝", nombre:"Cuestionario TEC",
    desc:"Cómo va tu presencia interna esta semana (L/D/C).", migrada:true, oculta:true },
  { id:"estado_mono", emoji:"🐒", nombre:"Estado del mono",
    desc:"Ya sabes cómo estás: márcalo y practica el AIS ahí mismo (respiración de 60 s y seguimiento del día a día).", migrada:true },
  { id:"donde_esta_mono", emoji:"🔍", nombre:"¿Dónde está el mono?",
    desc:"¿No sabes cómo estás? Cuéntalo con tus palabras y el detective deduce dónde llevas al mono y qué herramienta usar.", migrada:true },
  { id:"agenda_atencional", emoji:"🗓️", nombre:"Agenda atencional",
    desc:"Tu día línea a línea, con sentido y acompañándote, o tu semana franja a franja: foco, sobrepensamiento y valores.",
    migrada:true, iframe:"tools-standalone/agenda-atencional.html" },
  { id:"ais_curiosidad", emoji:"🌱", nombre:"AIS curiosidad",
    desc:"Explorar el cuerpo por dentro con curiosidad (linterna interior).",
    migrada:true, iframe:"tools-standalone/ais-curiosidad.html" },
  { id:"bajar_alerta", emoji:"🫁", nombre:"Bajar la alerta",
    desc:"4 pasos para volver al aquí y ahora cuando te notas en alerta.",
    migrada:true, iframe:"tools-standalone/bajar-alerta.html" },
  { id:"juegos_ais", emoji:"🎮", nombre:"Juegos AIS",
    desc:"Juegos cortos para entrenar la atención hacia dentro (adultos y peques): Sonar, con los ojos cerrados y avisos suaves, y Globo de quietud, que sube mientras sostienes. No se gana por estar tranquilo: se gana dándote cuenta de que te has ido y volviendo.",
    migrada:true, iframe:"tools-standalone/juegos-ais.html" },
  { id:"juegos_exposicion", emoji:"🛎️", nombre:"Juegos de exposición imaginada",
    desc:"Cinco juegos para interiorizar la TEC jugando: el laboratorio de Pavlov (por qué el «¿por qué?» se vuelve una campana), La campana (honestidad emocional), El carrusel (parada de pensamiento ante la rumiación), Llegar a casa (abrazo sentido, también en pareja o familia) y Puertas (respiración curiosa al entrar y salir). Las escenas que activan se abren tras unos días de práctica o con el código de tu psicólogo/a.",
    migrada:true, iframe:"tools-standalone/juegos-exposicion.html" },
  { id:"respiro_ais", emoji:"💛", nombre:"Respiro · dos luces",
    desc:"Respirar viendo dos luces: el aire (el cebo) y tu conciencia, que baja y se queda en el vientre.",
    migrada:true, iframe:"tools-standalone/respiro-ais.html" },
  { id:"brujula_valores", emoji:"🧭", nombre:"Brújula de valores",
    desc:"Tus áreas vitales: qué te importa y con qué forma estás ahí (ACT).",
    migrada:true, iframe:"tools-standalone/brujula-valores.html" },
  { id:"acompanar_sensacion", emoji:"🤝", nombre:"Acompañar la sensación",
    desc:"Paradas AIS: estar con lo que sientes sin luchar ni comprobar.",
    migrada:true, iframe:"tools-standalone/acompanar-sensacion.html" },
  { id:"ais_basicas", emoji:"🧰", nombre:"Herramientas AIS básicas",
    desc:"Las 6 herramientas base y las 3 anclas (cuello, pecho, barriga) para entrenar tu presencia cada día.",
    migrada:true, iframe:"tools-standalone/ais-basicas.html" },
  { id:"ais_amor", emoji:"🤍", nombre:"AIS desde el amor",
    desc:"Ejercicios cotidianos para acompañarte, no para controlarte.",
    migrada:true, iframe:"tools-standalone/ais-amor.html" },
  { id:"ais_muscular", emoji:"💪", nombre:"AIS muscular",
    desc:"Tensar y soltar (Jacobson): anclar la atención en el músculo, de la tensión a la distensión.",
    migrada:true, iframe:"tools-standalone/ais-muscular.html" },
  { id:"herramienta_diaria", emoji:"🌿", nombre:"Herramienta diaria",
    desc:"Tu práctica diaria de respiración, anclaje y presencia (vía respiración).",
    migrada:true, iframe:"tools-standalone/herramienta-diaria.html" },
  { id:"protocolo_ais", emoji:"🎧", nombre:"Protocolo AIS (audio)",
    desc:"Entrenar la atención hacia dentro por el oído: protocolo progresivo en 6 fases (vía auditiva).",
    migrada:true, iframe:"tools-standalone/protocolo-ais.html" },
  { id:"control_ira", emoji:"🔥", nombre:"Control de ira",
    desc:"Autorregistro posterior a un episodio de enfado o impulso. Para parar en caliente, «Bajar la alerta».",
    migrada:true, iframe:"tools-standalone/control-ira.html" },
  { id:"retorno_trabajo", emoji:"💼", nombre:"Retorno al trabajo",
    desc:"Volver al trabajo tras una baja, paso a paso y desde tus valores.",
    migrada:true, iframe:"tools-standalone/retorno-trabajo.html" },
  { id:"tracker_ais", emoji:"🧰", nombre:"Tracker AIS",
    desc:"Tu caja de herramientas AIS de la semana: seguimiento de prácticas.",
    migrada:true, iframe:"tools-standalone/tracker-ais.html" },
  { id:"tracker_tec", emoji:"📊", nombre:"Tracker TEC",
    desc:"Tu seguimiento de paradas y rutina diaria (TEC).",
    migrada:true, iframe:"tools-standalone/tracker-tec.html" },

  { id:"screening_tec", emoji:"🧪", nombre:"Screening TEC/AIS",
    desc:"Tu autoevaluación inicial y, después, los registros cortos de seguimiento para tu psicólogo/a.",
    migrada:true, iframe:"tools-standalone/screening-tec.html" },

  { id:"evaluacion_trauma", emoji:"🧭", nombre:"Evaluación de trauma",
    desc:"Cribado y seguimiento de estrés postraumático (LEC-5 + PCL-5): el paciente responde desde el móvil y devuelve un código; el profesional obtiene el informe con criterios DSM-5 y propuesta de plan.",
    migrada:true, iframe:"tools-standalone/evaluacion-trauma.html" },

  { id:"mapa_atencion_interna", emoji:"🫀", nombre:"Mapa interno",
    desc:"El cuerpo como mapa: cuello, pecho y barriga (interocepción AIS).",
    migrada:true, iframe:"tools-standalone/mapa-interno.html" },

  { id:"ancla_interna", emoji:"⚓", nombre:"Ancla interna",
    desc:"Notar el cuerpo por dentro para que lo de fuera pese menos: respiración curiosa, dentro y fuera, el latido, volumen de fuera, termómetro y el cuento de Nil (neurodivergencia e hipersensibilidad).",
    migrada:true, iframe:"tools-standalone/ancla-interna.html" },

  { id:"honestidad_emocional", emoji:"🤍", nombre:"Honestidad emocional",
    desc:"Acompañar lo que sientes antes de explicarlo: sentir, describir, suspender el porqué, compartir y elegir (AIS).",
    migrada:true, iframe:"honestidad/index.html" },

  { id:"escalera_exposicion", emoji:"🪜", nombre:"La escalera (exposición)",
    desc:"Exposición en vivo gradual: tu escalera de peldaños y dos llaves en cada exposición, el QUÉ (conductual) y el CÓMO (acompañamiento interno AIS).",
    migrada:true, iframe:"exposicion/index.html" },
  { id:"escalera_exposicion_ar", emoji:"🚗", nombre:"السُّلَّم · La escalera para conducir (árabe)",
    desc:"La escalera en árabe, solo para la conducción y ya configurada: primera semana con trayectos cortos dentro del pueblo, con la pareja al lado y el hijo detrás, y subida gradual, con peldaños en que conduce ella para aceptar ser acompañado. Mismas dos llaves (QUÉ y CÓMO), registro de cada exposición y resumen al psicólogo en castellano.",
    migrada:true, iframe:"exposicion-ar/index.html" },

  { id:"exploradora_valiente", emoji:"🗺️", nombre:"La exploradora valiente",
    desc:"Juego infantil de exposición gradual para la ansiedad de separación (para madres y padres): escalera de misiones de valiente y dos llaves, el QUÉ y el CÓMO (co-regulación AIS).",
    migrada:true, iframe:"exploradora/index.html" },

  { id:"mision_barrio", emoji:"🏙️", nombre:"Misión Barrio",
    desc:"Para chicos y chicas de 9 a 12 años con miedo a salir solos: volver a salir con los amigos nivel a nivel. Mapa de niveles desbloqueables, superpoderes (balón, radar, comentarista, detective), predicción de la alarma y comprobación al volver, XP, cromos y tienda de premios pactados, con pautas para la familia. En castellano o catalán (selector ES/CA; enlace directo en catalán: #/tool/mision_barrio/ca).",
    migrada:true, iframe:"mision-barrio/index.html" },

  { id:"escudo_ironia", emoji:"🛡️", nombre:"El escudo de la ironía",
    desc:"Para chicos y chicas de 9 a 12 años a los que los compañeros pican (ruidos, mentiras para que corrijan, comentarios): 15 situaciones de clase, patio, amigos y comedor para entrenar la pausa, una frase irónica amable y la mirada al grupo, viendo hacia dónde deriva cada respuesta. Semáforo (rojo = adulto), colección de frases, registro de usos reales con aliados y pautas para la familia. En castellano o catalán (selector ES/CA; enlace directo en catalán: #/tool/escudo_ironia/ca).",
    migrada:true, iframe:"escudo-ironia/index.html" },

  { id:"escalera_comidas", emoji:"🍽️", nombre:"La escalera de las comidas",
    desc:"Para peques y familias: probar alimentos nuevos poco a poco. Escalera visual de alimento × porción (de lo que menos cuesta en porción pequeña a la ración de siempre), trato claro con el postre u otro refuerzo, purpurina y copas al conseguirlo, pauta compasiva y firme para mamá o papá y registro para el psicólogo/a.",
    migrada:true, iframe:"tools-standalone/escalera-comidas.html" },

  { id:"ritual_calma", emoji:"🌙", nombre:"Ritual diario · calma y atención",
    desc:"Pauta parental para regulación y rabietas: ritual diario de audios AIS, 3 normas y refuerzo, parada de pensamiento con respiración y grounding 5-4-3-2-1.",
    migrada:true, iframe:"ritual/index.html" },

  { id:"rincon_calma", emoji:"🧸", nombre:"Rincón de calma",
    desc:"Juegos infantiles cortos, visuales y lúdicos para practicar estar con lo que siento: la flor y la vela (respiración), el abrazo sentido y el detective de sensaciones.",
    migrada:true, iframe:"rincon/index.html" },

  { id:"identidad_sin_prisa", emoji:"🌱", nombre:"Quién soy, sin prisa",
    desc:"Psicoeducación para acompañar a niñas y niños de 8 a 12 años con preguntas sobre su identidad de género: una guía para madres y padres (ni adelantarse ni frenar, qué decir, preguntas frecuentes y cuándo pedir ayuda) y un rincón para el niño o la niña, con sus gustos, su tiempo interior y una respiración. En castellano y en català. No guarda nada.",
    migrada:true, iframe:"identidad/index.html" },

  { id:"pedalea_desde_dentro", emoji:"🚵", nombre:"Pedalea desde dentro",
    desc:"Ciclismo de competición desde la tarea y el amor a la bici, no el látigo: pirámide de rendimiento (atención→…→resultado), entreno de montaña y continuidad, AIS hacia el dolor, látigo vs amor firme, banco de autoverbalizaciones para acompañar a tu cuerpo, modo prueba, revisión semanal y ICE. Nombre y diminutivo editables.",
    migrada:true, iframe:"tools-standalone/pedalea_desde_dentro_aprens.html" },

  { id:"entre_punto_y_punto", emoji:"🎾", nombre:"Entre punto y punto",
    desc:"Tenis de competición (adolescente): mapa atencional del juego (saque, resto, error no forzado, bucle, punto clave, cambio de lado, miradas de fuera, cansancio), autorregistro al salir de la pista con los tres parámetros TEC, exposición en imaginación para sostener la tensión y verse jugando bien con ella dentro, y escalera progresiva de mirada hacia adentro (AIS) hasta la pista con la raqueta.",
    migrada:true, iframe:"tools-standalone/entre_punto_y_punto_aprens.html" },

  { id:"me_activo_yo", emoji:"🎯", nombre:"Me activo yo · fútbol",
    desc:"Para jugadores jóvenes que solo se activan cuando el partido o el entreno les exige: un Antes de dos minutos (qué toca, mi listón, un foco técnico, táctico, físico y de actitud con su estímulo relevante, «a qué miro», un gesto con el equipo y un ritual de activación) y un Después (dónde estuvo mi atención, cuánto me exigí yo frente a lo que me exigió el contexto, conexión, disfrute y qué me llevo). Desde la pirámide del rendimiento (la base es la atención a la tarea): pasar de termómetro a termostato, compararse con uno mismo y liderar desde la humildad en cualquier equipo.",
    migrada:true, iframe:"tools-standalone/me_activo_yo_aprens.html" },

  { id:"pares_tambien_juegan", emoji:"⚽", nombre:"Els pares també juguen · deporte base",
    desc:"Para familias, entrenadores y clubes de deporte base: prepararse antes del partido, una pausa breve cuando el partido nos activa y acompañar al jugador después. Incluye «la piña de las familias» y el espacio propio del club. En castellano y en catalán.",
    migrada:true, enlace:"esport-base/?lang=es" },

  { id:"estoy_aqui_conmigo", emoji:"🤍", nombre:"Estoy aquí conmigo",
    desc:"Para adolescentes: entrenar la presencia interna y el apego seguro con una misma tras una ruptura o cuando cuesta sostener la soledad. STOP, respiración de presencia, ¿deseo o alivio?, apego sano vs dependencia, registro y plan de apoyo (TEC–AIS).",
    migrada:true, iframe:"tools-standalone/estoy_aqui_conmigo_ais.html" },

  { id:"toco_desde_dentro", emoji:"🚪", nombre:"Toco desde dentro",
    desc:"Para trabajo comercial de puerta fría: respiración AIS antes de tocar, acompañar el cuerpo (no arrastrarlo), reencuadrar amenaza→reto, soltar los «no» y cerrar el día antes de llegar a casa para no arrastrar fatiga a la familia.",
    migrada:true, iframe:"tools-standalone/toco_desde_dentro_aprens.html" },

  { id:"cuento_familia", emoji:"🐨", nombre:"La familia de Koa (cuento)",
    desc:"Cuento ilustrado e interactivo para dormir (3 años, familia monoparental): muchas formas de familia y todas con amor, desde el apego seguro. Cada página con pregunta y gesto de apego, y una guía completa para mamá.",
    migrada:true, iframe:"tools-standalone/cuento_familia_aprens.html" },

  { id:"tiempo_limite", emoji:"⏱️", nombre:"El tiempo límite (peques)",
    desc:"Para madres y padres: enseñar a tu peque a empezar por sí mismo. Primero la honestidad emocional (compartir la sensación y pedir un abrazo, desde la complicidad y no la culpa), luego el entrenamiento del tiempo límite de 2 minutos, la tolerancia a la frustración sin ser rescatado y los límites claros. Bilingüe castellano/català.",
    migrada:true, iframe:"tools-standalone/tiempo_limite_peques.html" },

  { id:"peques_desbordamiento", emoji:"🌊", nombre:"Cuando todo se hace demasiado",
    desc:"Para familias con perfil TEA (9–12 años): acompañar el desbordamiento ante la frustración y los cambios, no «parar rabietas». Semáforo de capacidad, «primero yo» (regulación del adulto), qué necesita / qué le digo / hablo o espero, fuera de casa, entrenar en calma, entender lo que pasó y un plan familiar. Doble entrada niño/adulto. Modo tranquilo. Todo se guarda solo en el dispositivo.",
    migrada:true, iframe:"tools-standalone/cuando-todo-demasiado.html" },

  { id:"cuentos_nil", emoji:"📖", nombre:"Los cuentos de Nil",
    desc:"Tres cuentos visuales para peques (9–12) con perfil TEA: reconocer cuánto espacio (capacidad) queda por dentro, no «portarse bien». «No era así como tenía que pasar» (cambios), «Hoy todo pesaba más» (acumulación y fuera de casa) y «No salió como yo pensaba» (frustración social). Incluye «¿Y a mí qué me pasa?» para hacer tu propio mapa. Se lee en calma, no durante una crisis. Todo se guarda solo en el dispositivo.",
    migrada:true, iframe:"tools-standalone/cuentos/index.html" },

  { id:"fondos_frases", emoji:"🖼️", nombre:"Fondos de frases",
    desc:"Convierte una frase que te acompañe (de tus herramientas o la tuya) en el fondo de pantalla de tu móvil: elige frase y fondo, y guarda la imagen.",
    migrada:true, iframe:"tools-standalone/fondos_frases_aprens.html" },

  { id:"quien_conduce", emoji:"🧭", nombre:"¿Quién conduce tu vida?",
    desc:"La metáfora base de todo el trabajo: el mono y el coche. Quién es el mono y quién eres tú, las cuatro formas de conducir, y qué herramienta usar. Con audio guiado y versión animada.",
    migrada:true, iframe:"tools-standalone/quien-conduce.html" },
  { id:"la_manada", emoji:"🐾", nombre:"La manada (el porqué)",
    desc:"Por qué respiras: la metáfora base. Tu mono es un mamífero de manada; el AIS es el canal por el que tu conciencia se vuelve perceptible para él. Respirar no es relajarte: es volver a aparecer para tu mono, construir apego seguro y salir al mundo acompañado.",
    migrada:true, iframe:"tools-standalone/la_manada_aprens.html" },
  { id:"modelo_atencional", emoji:"🧠", nombre:"El control y la presencia",
    desc:"El mapa del malestar: por qué buscar el control (sobrepensar) sin espacio-tiempo deriva en ansiedad y depresión, y cómo la conciencia —parar y llevar la atención al cuerpo— abre la conducta asertiva. El porqué de entrenar el AIS.",
    migrada:true, iframe:"tools-standalone/modelo-atencional.html" },
  { id:"recorrido_tec", emoji:"🧭", nombre:"Mi recorrido · paso a paso",
    desc:"Tu orden de trabajo diario según la Teoría del Efecto Consciente: autoevaluación, etapas (entender, aparecer, permanecer, elegir, consolidar) y, cada día, qué hacer y en qué orden.",
    migrada:true, iframe:"tools-standalone/recorrido-tec.html" },
  { id:"laboratorio_tec", emoji:"🔬", nombre:"Laboratorio TEC",
    desc:"El libro de la Teoría del Efecto Consciente hecho laboratorio: los cuatro pilares, el vector atencional, la cadena del malestar y la afección interna segura; práctica AIS guiada, tus L·D·C, hoja ICE digital, diseño N=1 con CSV (Anexo E) y un mapa que enlaza cada concepto con su herramienta APRENS.",
    migrada:true, iframe:"tools-standalone/laboratorio-tec.html" },
  { id:"historia_animada", emoji:"🎬", nombre:"La historia del mono · animada",
    desc:"El cuento del mono y el coche en versión animada y narrada (voz del dispositivo), en un minuto.",
    migrada:true, iframe:"tools-standalone/historia-animada.html" },
  { id:"historia_manada", emoji:"🎬", nombre:"La manada · animada",
    desc:"El porqué de la respiración en versión animada y narrada (voz del dispositivo): tu mono es un mamífero de manada y respirar es volver a aparecer para él.",
    migrada:true, iframe:"tools-standalone/historia-manada.html" },
  { id:"historia_control", emoji:"🎬", nombre:"El control y la presencia · animada",
    desc:"El mapa del malestar en versión animada y narrada (voz del dispositivo): buscar el control (sobrepensar) frente a parar y volver al cuerpo.",
    migrada:true, iframe:"tools-standalone/historia-control.html" },
  { id:"historia_nil", emoji:"🎬", nombre:"Nil, el mono que lo oía todo · animada",
    desc:"Neurotípicos y divergentes (TEA), en versión animada y narrada (voz del dispositivo): un cuerpo que no se nota por dentro vigila lo de fuera; no es falta de ganas de estar con los demás.",
    migrada:true, iframe:"tools-standalone/historia-nil.html" },

  { id:"llave_de_paso", emoji:"🔧", nombre:"La llave de paso",
    desc:"Para oficios autónomos que trabajan a domicilio (fontanería, instalaciones, reparaciones): entrenar el AIS en los momentos reales de la jornada, antes de bajar de la furgoneta y al volver a subir. Respiración curiosa con anclaje en la barriga, parada de pensamiento, el segundo de antes de contestar al cliente (límites), bandeja para la carga administrativa, y cierre del día antes de entrar en casa con honestidad emocional de tono sereno y abrazo sentido. Informe diario para el psicólogo por WhatsApp.",
    migrada:true, iframe:"llave/index.html" },

  { id:"cuerpo_en_alerta", emoji:"🌿", nombre:"Cuando el cuerpo sigue en alerta",
    desc:"Acompañamiento tras una experiencia traumática (accidente, agresión, amenaza): comprender la respuesta protectora, orientarse al presente, acompañar la activación con AIS, diferenciar recuerdo/alerta/peligro, recuperar territorio por valores, registro diario, mapa y plan de crisis. Botón «Necesito parar» siempre disponible (ACT · TEC · AIS).",
    migrada:true, iframe:"tools-standalone/cuerpo-en-alerta.html" },

  { id:"mapa_pareja", emoji:"\ud83d\udc9e", nombre:"Mapa de Pareja",
    desc:"Cuestionario para mirar tu relación desde dentro: contexto, lo que funciona, un conflicto reciente, tus formas de protegerte, cercanía y autonomía, confianza, intimidad y objetivos. Se responde individualmente, con el código de pareja que os da vuestro psicólogo/a, y se guarda solo en tu dispositivo.",
    migrada:true, iframe:"pareja/evaluacion.html" },

  { id:"dolor_cronico", emoji:"\ud83e\ude79", nombre:"Cuestionario de dolor crónico",
    desc:"Valoración del dolor crónico y del contexto psicosocial que lo acompaña, referida a las últimas cuatro semanas: cómo es el dolor, cómo condiciona tu día a día y qué te ayuda. Al terminar eliges tú si lo envías a tu psicólogo.",
    migrada:true, iframe:"tools-standalone/dolor-cronico.html" },

  { id:"salidas_paso_a_paso", emoji:"🚶", nombre:"Paso a paso · recuperar las salidas",
    desc:"Para agorafobia y evitación social: recuperar la calle poco a poco. Escalera de exposición gradual en vivo con las dos llaves (QUÉ conductual · CÓMO acompañamiento AIS) y registro antes/pico/después, exposición en imaginación, y las herramientas de dentro (respiración curiosa, parar la rumiación, abrazo sentido, estar con el sobresalto) más estructura del día. Registro diario para el psicólogo por WhatsApp.",
    migrada:true, iframe:"tools-standalone/salidas-paso-a-paso.html" },

  { id:"en_marcha", emoji:"☀️", nombre:"En marcha · mañanas y fuerza en casa",
    desc:"Activación conductual: rutina de mañana de lunes a viernes (levantarse, desayunar en compañía, una tarea de casa y después el rato libre) con plan de la tarde por si el desayuno no sale, y fuerza en casa de 15 a 20 minutos sin material, guiada con temporizador, voz y figuras animadas que hacen cada ejercicio. Banco de ejercicios en siete grupos, cada uno con su escalera de dificultad y variantes que se alternan; el plan se ajusta solo según lo que la paciente marca de cada ejercicio (fácil, bien, me ha costado, molesta), con consigna de atención AIS, ajuste por molestias y versión corta. Ánimo y energía antes y después de cada sesión, motivos propios para los días que cuesta y registro diario para el psicólogo por WhatsApp.",
    migrada:true, iframe:"tools-standalone/en-marcha.html" },

  { id:"escalera_conducir_ar", emoji:"🚗", nombre:"السُّلَّم · Conducir juntos (árabe)",
    desc:"Versión en árabe de la escalera de exposición a la conducción, pensada para hacerla en familia: la pareja como coterapeuta (guía de firmeza y compasión: qué hacer antes, durante y después, frases que ayudan y frases a evitar), escalera por niveles empezando la primera semana con trayectos cortos dentro del pueblo, pasos en que conduce ella para aceptar ser acompañado, herramientas AIS y parar la rumiación. Registro de cada salida y envío al psicólogo en castellano.",
    migrada:true, iframe:"tools-standalone/escalera-conducir-ar.html" },

  { id:"escalera_conducir_darija", emoji:"🚗", nombre:"السّلّوم · Conducir juntos (dariya marroquí)",
    desc:"La misma escalera de exposición a la conducción en familia, escrita en dariya marroquí (letra árabe) para quien no lee con soltura el árabe estándar: guía de la pareja como coterapeuta, escalera por niveles empezando dentro del pueblo, herramientas AIS y registro con envío al psicólogo en castellano. Comparte el registro con la versión en árabe estándar.",
    migrada:true, iframe:"tools-standalone/escalera-conducir-darija.html" },

  { id:"escalera_conducir_es", emoji:"🚗", nombre:"La escalera · Conducir juntos (castellano)",
    desc:"Traducción al castellano de la guía de exposición a la conducción en árabe y dariya: escalera por niveles, guía de la esposa como coterapeuta, herramientas de dentro y registro. Sirve al psicólogo para ver exactamente lo que tienen el paciente y su pareja.",
    migrada:true, iframe:"tools-standalone/escalera-conducir-es.html" }

  // --- Pendientes de portar (reutilizarán su CFG/lógica actual) ---
];
