/* ============================================================================
   El escudo de la ironía · banco de situaciones
   ----------------------------------------------------------------------------
   Cada situación: dónde pasa, qué ocurre, la frase o gesto con que te pican y
   el semáforo (verde: ironía; amarillo: ironía + pedir/alejarse; rojo: adulto).
   Cada opción lleva:
     res   "sube"   el conflicto crece (enfado, corregir, devolver el ataque)
           "medio"  se apaga a medias o te lo tragas tú
           "estilo" lo desactivas con ironía tranquila
           "ayuda"  pides ayuda o te alejas (lo correcto cuando ya no es broma)
     best  true si es la respuesta que entrenamos
     deriva  hacia dónde va la situación si eliges eso
   ============================================================================ */
window.ESCUDO_ESCENAS = [
  {
    id: "boli", lugar: "aula", emoji: "🖊️", semaforo: "verde",
    titulo: "El boli que no para",
    situacion: "Estás haciendo una ficha de mates y te estás concentrando. El de la mesa de al lado empieza a hacer clic-clic-clic con el boli, mirándote de reojo y aguantándose la risa.",
    pica: "Clic, clic, clic, clic…",
    opciones: [
      { t: "«¡Para ya, que me molestas!»", res: "sube",
        deriva: "Acabas de enseñarle qué botón funciona. Ahora sabe que el clic te molesta y lo hará más fuerte. Los de alrededor levantan la cabeza: tienen espectáculo." },
      { t: "Con media sonrisa: «Uy, qué ritmo. ¿Estás ensayando para un concierto?»", res: "estilo", best: true,
        deriva: "Lo dices tranquilo, sin enfado. Los demás se ríen de la ocurrencia, no de ti. Él se queda con su boli y sin público: lo que buscaba (verte rabiar) no ha llegado." },
      { t: "«Eres un pesado y un idiota.»", res: "sube",
        deriva: "Ahora el que insulta eres tú. Él se hace la víctima, los demás dicen «uuuh» y, si la profe lo oye, el castigado puedes ser tú." },
      { t: "Levantar la mano: «Profe, ¿le puede pedir que pare?»", res: "medio",
        deriva: "Puede funcionar ese rato, y no está mal. Pero a algunos les sirve para llamarte chivato en el patio. Guárdalo para cuando la ironía no baste." }
    ],
    aprende: "El ruido es el anzuelo. Lo que él quiere pescar es tu enfado.",
    frases: ["Me encanta ese ruido, de verdad. No pares nunca.", "¿Esto es un concierto? ¿Hay que pagar entrada?", "Qué talento con el boli, eh."]
  },
  {
    id: "dato", lugar: "aula", emoji: "🕷️", semaforo: "verde",
    titulo: "El dato falso",
    situacion: "En ciencias, un compañero dice en voz alta, mirándote a ti: «Las arañas son insectos, ¿verdad?». Sabe perfectamente que tú lo sabes. Se queda esperando.",
    pica: "«Las arañas son insectos, ¿a que sí?»",
    opciones: [
      { t: "Corregirle: «No. Son arácnidos: tienen ocho patas y el cuerpo en dos partes…»", res: "sube",
        deriva: "Tienes razón, pero has picado. Se ríen: «¡Ha hablado el profesor!». Él consigue lo que quería: que reacciones. Aquí tener razón no te hace ganar; te hace morder el anzuelo." },
      { t: "Con media sonrisa: «Claro. Y los pingüinos vuelan.»", res: "estilo", best: true,
        deriva: "Le devuelves la tontería con otra más grande, sin enfado. Los demás pillan la broma y se ríen contigo. No has tenido que demostrar nada." },
      { t: "«Ah, qué teoría tan interesante.» Y sigues con lo tuyo.", res: "estilo", best: true,
        deriva: "Le dejas con su teoría y sin discusión. Todos saben que tú lo sabes: no necesitas decirlo." },
      { t: "«Eres tonto, no sabes nada.»", res: "sube",
        deriva: "Ya no se habla de arañas: se habla de que te has enfadado. Justo lo que buscaba." }
    ],
    aprende: "No tienes que corregir todo. Saber algo y no decirlo también es de listos.",
    frases: ["Claro, y la Luna es de queso.", "Qué teoría tan interesante. Publícala.", "Totalmente. Y el agua no moja."]
  },
  {
    id: "listillo", lugar: "aula", emoji: "🙋", semaforo: "verde",
    titulo: "Ya habló el listillo",
    situacion: "La profe pregunta y tú respondes bien. Desde atrás se oye: «Ya habló el sabelotodo…», y unos cuantos se ríen.",
    pica: "«Ya habló el sabelotodo…»",
    opciones: [
      { t: "Girarte: «¡Pues por lo menos yo sé algo!»", res: "sube",
        deriva: "Suena a pelea y a creído. Ahora tienen una excusa para seguir: «¿Lo veis? Se lo tiene creído»." },
      { t: "Ponerte rojo y mirar la mesa en silencio.", res: "medio",
        deriva: "No escala, pero se nota que te ha tocado. Él aprende que funciona y lo repetirá." },
      { t: "Tranquilo: «Gracias, me lo dicen mucho.»", res: "estilo", best: true,
        deriva: "Conviertes el ataque en un piropo. Es difícil seguir picando a alguien que te da las gracias." },
      { t: "Encogerte de hombros: «Es un don, qué le vamos a hacer.»", res: "estilo", best: true,
        deriva: "Lo dices sin darle importancia. Los demás se ríen del comentario, y él se queda sin munición." }
    ],
    aprende: "Saber cosas no es un problema. El problema solo aparece si te defiendes enfadado.",
    frases: ["Gracias, me lo dicen mucho.", "Es un don. No se puede evitar.", "Si quieres, te doy clases."]
  },
  {
    id: "imitador", lugar: "aula", emoji: "🎭", semaforo: "verde",
    titulo: "El imitador",
    situacion: "Te toca leer en voz alta. Alguien imita tu voz bajito y los de alrededor se ríen.",
    pica: "(imitando tu voz) «Bla, bla, blaaa…»",
    opciones: [
      { t: "Dejar de leer y gritar: «¡Deja de imitarme!»", res: "sube",
        deriva: "La clase entera se gira. Ahora hay espectáculo y el protagonista eres tú, enfadado." },
      { t: "Terminar de leer y luego, tranquilo: «Te sale genial. Deberías hacer castings.»", res: "estilo", best: true,
        deriva: "Primero acabas lo tuyo (eso ya es ganar). Luego le das un «premio» que lo deja en evidencia. Los demás se ríen de él, no de ti." },
      { t: "Imitarle tú a él, exagerando mucho, para que todos se rían de él.", res: "sube",
        deriva: "Se convierte en una guerra de burlas. Mañana vendrá con otra peor, y tú ya estás dentro del juego." },
      { t: "Seguir leyendo sin parar, como si nada.", res: "medio",
        deriva: "Muy bien aguantado: no le has dado nada. Si te sale, al terminar puedes rematar con una frase tranquila." }
    ],
    aprende: "Terminar lo que estabas haciendo ya es una respuesta: no te ha sacado de tu sitio.",
    frases: ["Te sale genial. Deberías hacer castings.", "¿Cobras por las imitaciones?", "Me encanta tu versión."]
  },
  {
    id: "futbol", lugar: "patio", emoji: "⚽", semaforo: "verde",
    titulo: "Tú no juegas",
    situacion: "En el patio vas a jugar a fútbol. Uno dice delante de todos: «Tú no, que eres malísimo», y los demás se ríen.",
    pica: "«Tú no, que eres malísimo.»",
    opciones: [
      { t: "«¡Pues vaya asco de juego, sois todos unos tramposos!»", res: "sube",
        deriva: "Ahora tienen la excusa perfecta: «¿Veis? Por eso no juega». Te quedas fuera y además enfadado." },
      { t: "Suplicar: «Porfa, déjame jugar, me pongo de portero.»", res: "medio",
        deriva: "A veces funciona, pero le das a él el poder de decidir si vales. Y eso no se lo merece." },
      { t: "Con una sonrisa: «Tranquilo, no quiero que paséis vergüenza.» Y te vas a buscar a alguien con quien estar.", res: "estilo", best: true,
        deriva: "Te vas por tu propio pie, sin cabeza baja. Y buscas a quien sí quiere estar contigo: ahí está tu sitio, no donde te echan." },
      { t: "Irte a un rincón, solo y triste.", res: "medio",
        deriva: "Está bien no quedarte donde no te quieren. Pero si te vas hundido, él se apunta el tanto. Prueba a irte con la cabeza alta y hacia alguien." }
    ],
    aprende: "Tu sitio no es donde te echan: es donde te quieren. Busca a tus aliados.",
    frases: ["Tranquilo, no quiero que paséis vergüenza.", "Vale, os dejo ganar sin mí.", "Lo entiendo: es duro competir con un crack."]
  },
  {
    id: "trampa", lugar: "patio", emoji: "⚖️", semaforo: "verde",
    titulo: "La trampa (una injusticia)",
    situacion: "Jugando, uno hace una trampa clarísima. Tú lo dices y te contesta: «Llorón, ve a llorarle a la profe». Los demás se ríen.",
    pica: "«Llorón, ve a llorarle a la profe.»",
    opciones: [
      { t: "Explicar las reglas una y otra vez, cada vez más fuerte.", res: "sube",
        deriva: "Cuanto más explicas, más se ríen. La discusión ya no va de la trampa: va de verte enfadado." },
      { t: "Con media sonrisa: «Vale, vale, campeón. Qué victoria tan merecida.» Y sigues jugando.", res: "estilo", best: true,
        deriva: "Dejas claro que lo has visto, sin pelear. Los que también lo vieron se miran contigo: ya no estás solo." },
      { t: "Empujarle.", res: "sube",
        deriva: "Ahora el problema eres tú. La trampa queda olvidada y el que acaba hablando con la profe, castigado, eres tú." },
      { t: "«Vale, vosotros ganáis.» Y te vas.", res: "medio",
        deriva: "Te quitas de en medio sin pelear, que ya es mucho. Pero puedes hacerlo con más estilo y sin irte del juego." }
    ],
    aprende: "No todas las injusticias las tienes que arreglar tú, ni en ese momento. Si es importante de verdad, se lo cuentas luego a un adulto con calma.",
    frases: ["Vale, vale, campeón. Qué victoria tan merecida.", "Impresionante. Así cualquiera gana.", "Apuntado: récord mundial de trampas."]
  },
  {
    id: "zumbido", lugar: "patio", emoji: "🐝", semaforo: "verde",
    titulo: "El zumbido",
    situacion: "En la fila para entrar, alguien te hace un ruidito agudo cerca de la oreja: «mmmmiiii». Sabe que esos ruidos te molestan mucho.",
    pica: "«Mmmmmiiiiiii…»",
    opciones: [
      { t: "Taparte los oídos y gritar: «¡¡Paraaaa!!»", res: "sube",
        deriva: "Todos se giran. Ahora el ruido es lo más divertido del día y lo repetirán mañana." },
      { t: "Mirando a los demás: «Qué canción tan bonita. ¿La has compuesto tú?»", res: "estilo", best: true,
        deriva: "La gracia ya no es tu enfado, es tu comentario. Él se queda zumbando solo." },
      { t: "Cambiarte de sitio en la fila, con calma.", res: "ayuda", best: true,
        deriva: "Alejarte de un ruido que te molesta de verdad es cuidarte, no huir. Sin drama no hay espectáculo." },
      { t: "Hacerle tú un ruido más fuerte en su oreja.", res: "sube",
        deriva: "Empieza la batalla de ruidos. Tú lo pasas peor que él, porque a ti te molestan más." }
    ],
    aprende: "Si un ruido te molesta de verdad (no solo te pica), alejarte también es una respuesta con estilo.",
    frases: ["Qué canción tan bonita. ¿La has compuesto tú?", "Uy, me encanta este ruido que haces.", "¿Eso es un nuevo idioma?"]
  },
  {
    id: "quienviene", lugar: "patio", emoji: "👀", semaforo: "verde",
    titulo: "Mira quién viene",
    situacion: "Pasas cerca de un grupo y uno dice en voz alta: «Uy, mirad quién viene…». Se ríen.",
    pica: "«Uy, mirad quién viene…»",
    opciones: [
      { t: "Pararte: «¿Qué pasa? ¿Qué os hace tanta gracia?»", res: "sube",
        deriva: "Te paras en su terreno y les preguntas. Ahora tienen que contestarte algo todavía más gracioso." },
      { t: "Sin pararte: «Sí, el famoso. Hoy no firmo autógrafos.»", res: "estilo", best: true,
        deriva: "Pasas, sueltas la frase y sigues caminando. No te has quedado a escuchar la siguiente." },
      { t: "Dar la vuelta y evitar ese sitio a partir de ahora.", res: "medio",
        deriva: "Hoy te ahorras el mal rato, pero si siempre los evitas, el patio se te hace cada vez más pequeño." },
      { t: "«Pues anda que tú, con esa cara…»", res: "sube",
        deriva: "Pasas a ser el que ataca. Ahora tienen excusa para seguir: «Se ha metido con él»." }
    ],
    aprende: "Una frase y sigues caminando. No te quedes a ver qué pasa.",
    frases: ["Sí, el famoso. Hoy no firmo autógrafos.", "Lo sé, se me nota la fama.", "Gracias por el recibimiento."]
  },
  {
    id: "pelo", lugar: "patio", emoji: "💇", semaforo: "verde",
    titulo: "Un comentario sobre ti",
    situacion: "Uno te mira y dice: «¿Qué llevas en el pelo? Pareces un cepillo». Los de alrededor se ríen.",
    pica: "«Pareces un cepillo.»",
    opciones: [
      { t: "«¡Y tú eres feo!»", res: "sube",
        deriva: "Empieza la batalla de insultos. Y en esa batalla gana el que menos le importa, no el más listo." },
      { t: "«Gracias, es la última moda. Ya llegaréis.»", res: "estilo", best: true,
        deriva: "Te lo tomas como un cumplido. No hay herida que enseñar, así que no hay nada que seguir pinchando." },
      { t: "Ponerte la capucha y no salir de tu rincón en todo el patio.", res: "medio",
        deriva: "Se nota que te ha afectado y te has perdido el patio. Él no ha perdido nada." },
      { t: "Encogerte de hombros: «Lo sé. Soy un icono.»", res: "estilo", best: true,
        deriva: "Seguridad y humor. Es muy difícil burlarse de alguien que se ríe con tanta calma." }
    ],
    aprende: "Lo que dicen de ti habla de ellos, no de lo que tú vales.",
    frases: ["Gracias, es la última moda.", "Lo sé. Soy un icono.", "Ah, yo también te quiero."]
  },
  {
    id: "amigo", lugar: "amigos", emoji: "🤝", semaforo: "amarillo",
    titulo: "Mi amigo, delante de todos",
    situacion: "Estás con tu grupo. Tu amigo, para hacer reír a los demás, dice: «Este es un rarito, siempre con sus cosas». Todos se ríen.",
    pica: "«Este es un rarito.»",
    opciones: [
      { t: "«¡Pues tú eres un traidor! Ya no eres mi amigo.»", res: "sube",
        deriva: "Delante de todos queda como un drama. Él se pone a la defensiva y es más difícil arreglarlo después." },
      { t: "Con una sonrisa al grupo: «Ah, yo también te quiero, eh.» Y luego, a solas: «Antes me sentó mal lo que dijiste.»", res: "estilo", best: true,
        deriva: "En el momento, ironía y calma. Después, a solas, la verdad. Así cuidas la amistad y le enseñas dónde está el límite." },
      { t: "Reírte tú también, aunque te duela.", res: "medio",
        deriva: "Pasa el momento, pero te tragas algo que duele. Con un amigo de verdad, vale la pena decírselo a solas." },
      { t: "No hablarle en toda la semana, sin explicarle por qué.", res: "medio",
        deriva: "Él quizá ni sabe qué ha pasado. Tú lo pasas mal toda la semana y no se arregla nada." }
    ],
    aprende: "Con un amigo, la ironía es para el momento. Lo importante se habla después, a solas.",
    frases: ["Ah, yo también te quiero, eh.", "Gracias, amigo. Siempre tan cariñoso.", "Rarito y orgulloso."]
  },
  {
    id: "invitado", lugar: "amigos", emoji: "📅", semaforo: "verde",
    titulo: "Es broma… ¿o no?",
    situacion: "Preguntas al grupo a qué hora quedáis esta tarde. Uno contesta: «Tú no estás invitado… jaja, es broma… ¿o no?».",
    pica: "«Tú no estás invitado… es broma… ¿o no?»",
    opciones: [
      { t: "«¿Por qué siempre me hacéis lo mismo? Nunca me queréis.»", res: "medio",
        deriva: "Lo que sientes es verdad y duele. Pero dicho ahí, delante de todos, le das a él el poder del momento. Eso se habla con un amigo de confianza, a solas." },
      { t: "«Qué humor tan fino. Eres el rey del humor.» Y le preguntas a otro: «¿A qué hora, al final?»", res: "estilo", best: true,
        deriva: "Le quitas el foco y hablas con quien sí te contesta normal. Él se queda con su broma y tú, con tu plan." },
      { t: "Insultarle.", res: "sube",
        deriva: "Ahora sí que tiene excusa para no invitarte: «¿Veis cómo se pone?»." },
      { t: "Irte sin decir nada y no ir al plan.", res: "medio",
        deriva: "Te pierdes el plan por una broma suya. Él no pierde nada." }
    ],
    aprende: "Si una broma te deja fuera, habla con quien sí te deja dentro.",
    frases: ["Qué humor tan fino. Eres el rey del humor.", "Jaja. Qué gracia. Bueno, ¿a qué hora?", "Tranquilo, ya me invito yo."]
  },
  {
    id: "estuche", lugar: "aula", emoji: "✏️", semaforo: "amarillo",
    titulo: "El estuche desaparecido",
    situacion: "Vuelves del recreo y tu estuche no está. Dos compañeros tienen cara de aguantarse la risa.",
    pica: "(risitas) «¿Has perdido algo?»",
    opciones: [
      { t: "Gritar: «¡Habéis sido vosotros, ladrones!»", res: "sube",
        deriva: "Te ven explotar, que era el plan. Y el estuche sigue escondido." },
      { t: "Tranquilo, mirando al grupo: «Muy gracioso. Cuando acabe la función, me lo devolvéis.» Y si no aparece, se lo dices a la profe.", res: "estilo", best: true,
        deriva: "Primero, calma e ironía: el juego pierde gracia. Si no lo devuelven, ya no es broma: tocar tus cosas es para un adulto." },
      { t: "Quedarte bloqueado, a punto de llorar.", res: "medio",
        deriva: "Es normal que te dé rabia o pena. Haz una respiración y pasa al plan: frase tranquila y, si hace falta, a la profe." },
      { t: "Esconderles tú algo suyo.", res: "sube",
        deriva: "Ahora hay dos «ladrones» y el lío es de todos. Pierdes la razón que tenías." }
    ],
    aprende: "Cuando tocan tus cosas, primero calma; si no se arregla, adulto. Eso no es chivarse.",
    frases: ["Muy gracioso. Cuando acabe la función, me lo devolvéis.", "Qué truco de magia tan bueno. Ahora, el de que aparezca.", "Aplausos. Ya me lo podéis dar."]
  },
  {
    id: "postre", lugar: "comedor", emoji: "🍮", semaforo: "amarillo",
    titulo: "El postre volador",
    situacion: "En el comedor, alguien te quita el postre de la bandeja «de broma» y se lo pasa a los demás.",
    pica: "«¡Uy! ¿Dónde está tu postre? Jajaja.»",
    opciones: [
      { t: "Perseguirle por el comedor.", res: "sube",
        deriva: "Ahora es un juego de pillar y tú eres el que corre. El monitor te ve a ti corriendo." },
      { t: "«Qué generosos, repartiendo mi postre. Cuando acabéis el truco, me lo devolvéis.» Y si no, al monitor.", res: "estilo", best: true,
        deriva: "Sin perseguir a nadie, sin gritos. Si no vuelve, el monitor lo arregla, y tú no has perdido la calma." },
      { t: "Quedarte sin postre, callado.", res: "medio",
        deriva: "No hay pelea, pero aprenden que pueden quitarte cosas sin que pase nada." },
      { t: "Quitarle tú algo de su bandeja.", res: "sube",
        deriva: "Ahora es una guerra de bandejas y los dos acabáis castigados." }
    ],
    aprende: "Tus cosas son tuyas. Calma, frase y, si hace falta, un adulto.",
    frases: ["Qué generosos, repartiendo mi postre.", "Gracias por el servicio de reparto.", "Cuando acabe el truco, me lo devolvéis."]
  },
  {
    id: "insiste", lugar: "aula", emoji: "🔁", semaforo: "amarillo",
    titulo: "Segunda ronda: insiste",
    situacion: "Usaste tu frase irónica y los demás se rieron contigo. Pero el que te picaba no lo soporta y sube: «¡No tiene gracia, payaso! ¡Payaso!».",
    pica: "«¡No tiene gracia, payaso! ¡Payaso!»",
    opciones: [
      { t: "Buscar una frase todavía más dura para ganarle.", res: "sube",
        deriva: "Ya no es ironía, es un duelo. Y en un duelo los dos acabáis enfadados." },
      { t: "Tranquilo, una sola vez: «Vale, vale. Lo que tú digas.» Y vuelves a lo tuyo.", res: "estilo", best: true,
        deriva: "Es el «disco rayado»: no necesitas ganar la ronda. Tu calma es la respuesta. Sin gasolina, el fuego se apaga." },
      { t: "Ahora sí, enfadarte: «¡El payaso eres tú!»", res: "sube",
        deriva: "Al final ha conseguido lo que buscaba desde el principio. Y lo intentará otra vez." },
      { t: "Si sigue y sigue, decírselo a la profe.", res: "ayuda", best: true,
        deriva: "Ya probaste con calma. Si no para, pedir ayuda es lo correcto. No es chivarse." }
    ],
    aprende: "Cuando insiste, no hace falta ganar. Una frase tranquila y a lo tuyo. Si no para, un adulto.",
    frases: ["Vale, vale. Lo que tú digas.", "Apuntado.", "Muy bien. ¿Algo más?"]
  },
  {
    id: "empujon", lugar: "patio", emoji: "🛑", semaforo: "rojo",
    titulo: "Empujones «sin querer»",
    situacion: "Un compañero te empuja «sin querer» por tercera vez esta semana. Esta vez te hace caer. Algunos se ríen.",
    pica: "«Uy, perdón… sin querer, jaja.»",
    opciones: [
      { t: "Ironía: «Uy, qué torpe eres, campeón.»", res: "medio",
        deriva: "La ironía no sirve para todo. Cuando hay golpes o empujones, ya no es una broma: es algo que un adulto tiene que saber." },
      { t: "Devolverle el empujón.", res: "sube",
        deriva: "Ahora hay una pelea, y en las peleas siempre hay dos castigados." },
      { t: "Levantarte, alejarte con calma y contárselo al profe de patio o al tutor.", res: "ayuda", best: true,
        deriva: "Esto no es chivarse: es pedir ayuda. Los adultos están para esto, y tú no tienes que arreglarlo solo." },
      { t: "No decir nada a nadie, para no parecer débil.", res: "medio",
        deriva: "Aguantarlo solo no te hace más fuerte; hace que siga pasando. Contarlo es de valientes." }
    ],
    aprende: "Semáforo rojo: si te tocan, te hacen daño, te amenazan o pasa cada día, no es una broma. Se lo cuentas a un adulto. Siempre.",
    frases: []
  }
];

window.ESCUDO_LUGARES = {
  aula: { nombre: "En clase", emoji: "🏫" },
  patio: { nombre: "En el patio", emoji: "🌳" },
  amigos: { nombre: "Con amigos", emoji: "🧑‍🤝‍🧑" },
  comedor: { nombre: "En el comedor", emoji: "🍽️" }
};

/* A quién miras después de tu frase. */
window.ESCUDO_MIRADAS = [
  { id: "ojos", t: "A los ojos del que me pica, serio.", ok: false,
    deriva: "Se convierte en un duelo: tú contra él. Ahora él tiene que contestarte para no quedar mal, y la cosa sube." },
  { id: "suelo", t: "Al suelo o a la mesa.", ok: false,
    deriva: "La frase era buena, pero mirando abajo parece que te ha dolido. La ironía pierde fuerza." },
  { id: "grupo", t: "A los demás, con media sonrisa, y vuelvo a lo mío.", ok: true,
    deriva: "¡Eso es! Miras a los demás como diciendo «vaya cosa, ¿eh?». Les invitas a reír contigo. El que pica se queda solo con su broma." }
];
