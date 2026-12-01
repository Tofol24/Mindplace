/* ============================================================================
   L'escut de la ironia · situacions en català (de Mallorca)
   ----------------------------------------------------------------------------
   Mateix ordre i mateixes claus que escenas.js: aquí només hi ha els textos.
   El resultat de cada opció (res, best) i el semàfor es prenen del castellà,
   així les dues versions no es poden desquadrar.
   ============================================================================ */
window.ESCUDO_CA = {
  lugares: {
    aula: "A classe", patio: "Al pati", amigos: "Amb els amics", comedor: "Al menjador"
  },
  miradas: {
    ojos: { t: "Als ulls del qui em pica, seriós.",
      deriva: "Es converteix en un duel: tu contra ell. Ara ell t'ha de contestar per no quedar malament, i la cosa puja." },
    suelo: { t: "A terra o a la taula.",
      deriva: "La frase era bona, però mirant avall sembla que t'ha fet mal. La ironia perd força." },
    grupo: { t: "Als altres, amb mig somriure, i torn al que feia.",
      deriva: "Això és! Mires els altres com dient «quina cosa, eh?». Els convides a riure amb tu. El qui pica es queda tot sol amb la seva broma." }
  },
  escenas: {
    boli: {
      titulo: "El boli que no s'atura",
      situacion: "Fas una fitxa de mates i estàs concentrat. El de la taula del costat comença a fer clic-clic-clic amb el boli, mirant-te de reüll i aguantant-se la rialla.",
      pica: "Clic, clic, clic, clic…",
      opciones: [
        { t: "«Atura't ja, que em molestes!»",
          deriva: "Li acabes d'ensenyar quin botó funciona. Ara sap que el clic et molesta i ho farà més fort. Els del voltant aixequen el cap: tenen espectacle." },
        { t: "Amb mig somriure: «Uf, quin ritme. Assages per a un concert?»",
          deriva: "Ho dius tranquil, sense enfadar-te. Els altres riuen de l'ocurrència, no de tu. Ell es queda amb el seu boli i sense públic: el que cercava (veure't enrabiat) no ha arribat." },
        { t: "«Ets un pesat i un idiota.»",
          deriva: "Ara qui insulta ets tu. Ell es fa la víctima, els altres diuen «uuuh» i, si la profe ho sent, el castigat pots ser tu." },
        { t: "Aixecar la mà: «Profe, li pot dir que s'aturi?»",
          deriva: "Pot funcionar aquella estona, i no està malament. Però a alguns els serveix per dir-te «xivato» al pati. Guarda-ho per quan la ironia no basti." }
      ],
      aprende: "El renou és l'ham. El que vol pescar és la teva enrabiada.",
      frases: ["M'encanta aquest renou, de veres. No t'aturis mai.", "Això és un concert? S'ha de pagar entrada?", "Quin talent amb el boli, eh."]
    },
    dato: {
      titulo: "La dada falsa",
      situacion: "A ciències, un company diu en veu alta, mirant-te a tu: «Les aranyes són insectes, oi?». Sap perfectament que tu ho saps. Es queda esperant.",
      pica: "«Les aranyes són insectes, a que sí?»",
      opciones: [
        { t: "Corregir-lo: «No. Són aràcnids: tenen vuit potes i el cos en dues parts…»",
          deriva: "Tens raó, però has picat. Riuen: «Ha parlat el professor!». Ell aconsegueix el que volia: que reaccionis. Aquí tenir raó no et fa guanyar; et fa mossegar l'ham." },
        { t: "Amb mig somriure: «Clar. I els pingüins volen.»",
          deriva: "Li tornes la beneitura amb una de més grossa, sense enfadar-te. Els altres agafen la broma i riuen amb tu. No has hagut de demostrar res." },
        { t: "«Ah, quina teoria tan interessant.» I continues amb el que feies.",
          deriva: "El deixes amb la seva teoria i sense discussió. Tothom sap que tu ho saps: no cal que ho diguis." },
        { t: "«Ets beneit, no saps res.»",
          deriva: "Ja no es parla d'aranyes: es parla que t'has enfadat. Just el que cercava." }
      ],
      aprende: "No ho has de corregir tot. Saber una cosa i no dir-la també és de llestos.",
      frases: ["Clar, i la Lluna és de formatge.", "Quina teoria tan interessant. Publica-la.", "Totalment. I l'aigua no banya."]
    },
    listillo: {
      titulo: "Ja ha parlat el set-ciències",
      situacion: "La profe fa una pregunta i tu la contestes bé. Des de darrere se sent: «Ja ha parlat el set-ciències…», i uns quants riuen.",
      pica: "«Ja ha parlat el set-ciències…»",
      opciones: [
        { t: "Girar-te: «Idò almenys jo sé qualque cosa!»",
          deriva: "Sona a baralla i a creguda. Ara tenen una excusa per continuar: «Ho veis? S'ho té molt cregut»." },
        { t: "Posar-te vermell i mirar la taula en silenci.",
          deriva: "No escala, però es nota que t'ha tocat. Ell aprèn que funciona i ho repetirà." },
        { t: "Tranquil: «Gràcies, m'ho diuen molt.»",
          deriva: "Converteixes l'atac en un compliment. És difícil continuar picant algú que et dona les gràcies." },
        { t: "Arronsant les espatlles: «És un do, què hi farem.»",
          deriva: "Ho dius sense donar-hi importància. Els altres riuen del comentari i ell es queda sense munició." }
      ],
      aprende: "Saber coses no és cap problema. El problema només apareix si et defenses enfadat.",
      frases: ["Gràcies, m'ho diuen molt.", "És un do. No ho puc evitar.", "Si vols, et faig classes."]
    },
    imitador: {
      titulo: "L'imitador",
      situacion: "Et toca llegir en veu alta. Algú t'imita la veu fluixet i els del voltant riuen.",
      pica: "(imitant la teva veu) «Bla, bla, blaaa…»",
      opciones: [
        { t: "Deixar de llegir i cridar: «Deixa d'imitar-me!»",
          deriva: "Tota la classe es gira. Ara hi ha espectacle i el protagonista ets tu, enfadat." },
        { t: "Acabar de llegir i després, tranquil: «Et surt molt bé. Hauries de fer càstings.»",
          deriva: "Primer acabes el que feies (això ja és guanyar). Després li dones un «premi» que el deixa en evidència. Els altres riuen d'ell, no de tu." },
        { t: "Imitar-lo tu a ell, exagerant molt, perquè tothom se'n rigui.",
          deriva: "Es converteix en una guerra de burles. Demà en vendrà amb una de pitjor, i tu ja ets dins el joc." },
        { t: "Continuar llegint sense aturar-te, com si res.",
          deriva: "Molt ben aguantat: no li has donat res. Si et surt, en acabar pots rematar amb una frase tranquil·la." }
      ],
      aprende: "Acabar el que feies ja és una resposta: no t'ha tret del teu lloc.",
      frases: ["Et surt molt bé. Hauries de fer càstings.", "Cobres per les imitacions?", "M'encanta la teva versió."]
    },
    futbol: {
      titulo: "Tu no hi jugues",
      situacion: "Al pati vas a jugar a futbol. Un diu davant de tothom: «Tu no, que ets malíssim», i els altres riuen.",
      pica: "«Tu no, que ets malíssim.»",
      opciones: [
        { t: "«Idò quin fàstic de joc, sou tots uns trampossos!»",
          deriva: "Ara tenen l'excusa perfecta: «Ho veis? Per això no hi juga». Et quedes fora i, a més, enfadat." },
        { t: "Suplicar: «Per favor, deixa'm jugar, em pos de porter.»",
          deriva: "A vegades funciona, però li dones a ell el poder de decidir si vals. I això no s'ho mereix." },
        { t: "Amb un somriure: «Tranquil, no vull que passeu vergonya.» I te'n vas a cercar algú amb qui estar.",
          deriva: "Te'n vas pel teu propi peu, sense el cap baix. I cerques qui sí que vol estar amb tu: allà hi ha el teu lloc, no on et fan fora." },
        { t: "Anar-te'n a un racó, tot sol i trist.",
          deriva: "Està bé no quedar-te on no et volen. Però si te'n vas enfonsat, ell s'apunta el gol. Prova d'anar-te'n amb el cap alt i cap a algú." }
      ],
      aprende: "El teu lloc no és on et fan fora: és on t'estimen. Cerca els teus aliats.",
      frases: ["Tranquil, no vull que passeu vergonya.", "Bé, us deix guanyar sense mi.", "Ho entenc: és dur competir amb un crack."]
    },
    trampa: {
      titulo: "La trampa (una injustícia)",
      situacion: "Jugant, un fa una trampa claríssima. Tu ho dius i et contesta: «Ploramiques, vés a plorar a la profe». Els altres riuen.",
      pica: "«Ploramiques, vés a plorar a la profe.»",
      opciones: [
        { t: "Explicar les regles una vegada i una altra, cada vegada més fort.",
          deriva: "Com més expliques, més riuen. La discussió ja no va de la trampa: va de veure't enfadat." },
        { t: "Amb mig somriure: «Bé, bé, campió. Quina victòria tan merescuda.» I continues jugant.",
          deriva: "Deixes clar que ho has vist, sense barallar-te. Els que també ho han vist es miren amb tu: ja no estàs tot sol." },
        { t: "Empènyer-lo.",
          deriva: "Ara el problema ets tu. La trampa queda oblidada i qui acaba parlant amb la profe, castigat, ets tu." },
        { t: "«D'acord, vosaltres guanyau.» I te'n vas.",
          deriva: "T'apartes sense barallar-te, que ja és molt. Però ho pots fer amb més estil i sense sortir del joc." }
      ],
      aprende: "No totes les injustícies les has d'arreglar tu, ni en aquell moment. Si és important de veres, ho contes després a un adult amb calma.",
      frases: ["Bé, bé, campió. Quina victòria tan merescuda.", "Impressionant. Així qualsevol guanya.", "Apuntat: rècord mundial de trampes."]
    },
    zumbido: {
      titulo: "El brunzit",
      situacion: "A la fila per entrar, algú et fa un renouet agut devora l'orella: «mmmmiiii». Sap que aquests renous et molesten molt.",
      pica: "«Mmmmmiiiiiii…»",
      opciones: [
        { t: "Tapar-te les orelles i cridar: «Atura't jaaa!»",
          deriva: "Tothom es gira. Ara el renou és el més divertit del dia i el repetiran demà." },
        { t: "Mirant els altres: «Quina cançó tan bonica. L'has composta tu?»",
          deriva: "La gràcia ja no és la teva enrabiada, és el teu comentari. Ell es queda brunzint tot sol." },
        { t: "Canviar-te de lloc a la fila, amb calma.",
          deriva: "Allunyar-te d'un renou que et molesta de veres és cuidar-te, no fugir. Sense drama no hi ha espectacle." },
        { t: "Fer-li tu un renou més fort a l'orella.",
          deriva: "Comença la batalla de renous. Tu ho passes pitjor que ell, perquè a tu et molesten més." }
      ],
      aprende: "Si un renou et molesta de veres (no només et pica), allunyar-te també és una resposta amb estil.",
      frases: ["Quina cançó tan bonica. L'has composta tu?", "Uf, com m'encanta aquest renou que fas.", "Això és un idioma nou?"]
    },
    quienviene: {
      titulo: "Mirau qui ve",
      situacion: "Passes a prop d'un grup i un diu en veu alta: «Ui, mirau qui ve…». Riuen.",
      pica: "«Ui, mirau qui ve…»",
      opciones: [
        { t: "Aturar-te: «Què passa? Què us fa tanta gràcia?»",
          deriva: "T'atures al seu terreny i els fas preguntes. Ara t'han de contestar una cosa encara més graciosa." },
        { t: "Sense aturar-te: «Sí, el famós. Avui no firm autògrafs.»",
          deriva: "Passes, deixes anar la frase i continues caminant. No t'has quedat a escoltar la següent." },
        { t: "Fer mitja volta i evitar aquell lloc a partir d'ara.",
          deriva: "Avui t'estalvies el mal moment, però si sempre els evites, el pati se't fa cada vegada més petit." },
        { t: "«Idò tu, amb aquesta cara…»",
          deriva: "Passes a ser el qui ataca. Ara tenen excusa per continuar: «S'ha ficat amb ell»." }
      ],
      aprende: "Una frase i continues caminant. No et quedis a veure què passa.",
      frases: ["Sí, el famós. Avui no firm autògrafs.", "Ho sé, se'm nota la fama.", "Gràcies per la benvinguda."]
    },
    pelo: {
      titulo: "Un comentari sobre tu",
      situacion: "Un et mira i diu: «Què duus als cabells? Sembles una granera». Els del voltant riuen.",
      pica: "«Sembles una granera.»",
      opciones: [
        { t: "«I tu ets lleig!»",
          deriva: "Comença la batalla d'insults. I en aquesta batalla guanya a qui menys li importa, no el més llest." },
        { t: "«Gràcies, és la darrera moda. Ja hi arribareu.»",
          deriva: "T'ho prens com un compliment. No hi ha ferida per ensenyar, així que no hi ha res per continuar punxant." },
        { t: "Posar-te la caputxa i no sortir del teu racó en tot el pati.",
          deriva: "Es nota que t'ha afectat i t'has perdut el pati. Ell no ha perdut res." },
        { t: "Arronsant les espatlles: «Ho sé. Som una icona.»",
          deriva: "Seguretat i humor. És molt difícil burlar-se d'algú que riu amb tanta calma." }
      ],
      aprende: "El que diuen de tu parla d'ells, no del que tu vals.",
      frases: ["Gràcies, és la darrera moda.", "Ho sé. Som una icona.", "Ah, jo també t'estim."]
    },
    amigo: {
      titulo: "El meu amic, davant de tothom",
      situacion: "Ets amb el teu grup. El teu amic, per fer riure els altres, diu: «Aquest és un rar, sempre amb les seves coses». Tothom riu.",
      pica: "«Aquest és un rar.»",
      opciones: [
        { t: "«Idò tu ets un traïdor! Ja no ets el meu amic.»",
          deriva: "Davant de tothom queda com un drama. Ell es posa a la defensiva i és més difícil arreglar-ho després." },
        { t: "Amb un somriure al grup: «Ah, jo també t'estim, eh.» I després, a soles amb ell: «Abans em va saber greu el que vares dir.»",
          deriva: "En el moment, ironia i calma. Després, a soles, la veritat. Així cuides l'amistat i li ensenyes on és el límit." },
        { t: "Riure tu també, encara que et faci mal.",
          deriva: "Passa el moment, però t'empasses una cosa que fa mal. Amb un amic de veres, val la pena dir-li-ho a soles." },
        { t: "No parlar-li en tota la setmana, sense explicar-li per què.",
          deriva: "Ell potser ni sap què ha passat. Tu ho passes malament tota la setmana i no s'arregla res." }
      ],
      aprende: "Amb un amic, la ironia és per al moment. El que és important es parla després, a soles.",
      frases: ["Ah, jo també t'estim, eh.", "Gràcies, amic. Sempre tan carinyós.", "Rar i orgullós."]
    },
    invitado: {
      titulo: "És broma… o no?",
      situacion: "Demanes al grup a quina hora quedau aquest horabaixa. Un contesta: «Tu no estàs convidat… jaja, és broma… o no?».",
      pica: "«Tu no estàs convidat… és broma… o no?»",
      opciones: [
        { t: "«Per què sempre em feis el mateix? Mai no m'estimau.»",
          deriva: "El que sents és ver i fa mal. Però dit allà, davant de tothom, li dones a ell el poder del moment. Això es parla amb un amic de confiança, a soles." },
        { t: "«Quin humor tan fi. Ets el rei de l'humor.» I li demanes a un altre: «A quina hora, al final?»",
          deriva: "Li lleves el focus i parles amb qui sí que et contesta normal. Ell es queda amb la seva broma i tu, amb el teu pla." },
        { t: "Insultar-lo.",
          deriva: "Ara sí que té excusa per no convidar-te: «Veis com es posa?»." },
        { t: "Anar-te'n sense dir res i no anar al pla.",
          deriva: "Et perds el pla per una broma seva. Ell no perd res." }
      ],
      aprende: "Si una broma et deixa fora, parla amb qui et deixa dins.",
      frases: ["Quin humor tan fi. Ets el rei de l'humor.", "Jaja. Quina gràcia. Bé, a quina hora?", "Tranquil, ja em convid jo."]
    },
    estuche: {
      titulo: "L'estoig desaparegut",
      situacion: "Tornes del pati i el teu estoig no hi és. Dos companys fan cara d'aguantar-se la rialla.",
      pica: "(rialletes) «Has perdut qualque cosa?»",
      opciones: [
        { t: "Cridar: «Heu estat vosaltres, lladres!»",
          deriva: "Et veuen esclatar, que era el pla. I l'estoig continua amagat." },
        { t: "Tranquil, mirant el grup: «Molt graciós. Quan acabi la funció, me'l tornau.» I si no apareix, ho dius a la profe.",
          deriva: "Primer, calma i ironia: el joc perd la gràcia. Si no el tornen, ja no és broma: tocar les teves coses és cosa d'un adult." },
        { t: "Quedar-te bloquejat, a punt de plorar.",
          deriva: "És normal que et faci ràbia o pena. Fes una respiració i passa al pla: frase tranquil·la i, si cal, a la profe." },
        { t: "Amagar-los tu qualque cosa seva.",
          deriva: "Ara hi ha dos «lladres» i l'embull és de tots. Perds la raó que tenies." }
      ],
      aprende: "Quan toquen les teves coses, primer calma; si no s'arregla, un adult. Això no és acusar.",
      frases: ["Molt graciós. Quan acabi la funció, me'l tornau.", "Quin truc de màgia tan bo. Ara, el de fer-lo aparèixer.", "Aplaudiments. Ja me'l podeu donar."]
    },
    postre: {
      titulo: "Les postres voladores",
      situacion: "Al menjador, algú et lleva les postres de la safata «de broma» i les passa als altres.",
      pica: "«Ui! On són les teves postres? Jajaja.»",
      opciones: [
        { t: "Perseguir-lo pel menjador.",
          deriva: "Ara és un joc d'agafar i tu ets el qui corre. El monitor et veu a tu corrent." },
        { t: "«Que generosos, repartint les meves postres. Quan acabeu el truc, me les tornau.» I si no, al monitor.",
          deriva: "Sense perseguir ningú, sense crits. Si no tornen, el monitor ho arregla, i tu no has perdut la calma." },
        { t: "Quedar-te sense postres, callat.",
          deriva: "No hi ha baralla, però aprenen que et poden llevar coses sense que passi res." },
        { t: "Llevar-li tu qualque cosa de la seva safata.",
          deriva: "Ara és una guerra de safates i tots dos acabau castigats." }
      ],
      aprende: "Les teves coses són teves. Calma, frase i, si cal, un adult.",
      frases: ["Que generosos, repartint les meves postres.", "Gràcies pel servei de repartiment.", "Quan acabi el truc, me les tornau."]
    },
    insiste: {
      titulo: "Segona ronda: insisteix",
      situacion: "Vares fer servir la teva frase irònica i els altres varen riure amb tu. Però el qui et picava no ho suporta i puja: «No té gràcia, pallasso! Pallasso!».",
      pica: "«No té gràcia, pallasso! Pallasso!»",
      opciones: [
        { t: "Cercar una frase encara més dura per guanyar-lo.",
          deriva: "Ja no és ironia, és un duel. I en un duel tots dos acabau enfadats." },
        { t: "Tranquil, una sola vegada: «Bé, bé. El que tu diguis.» I tornes al que feies.",
          deriva: "És el «disc ratllat»: no cal guanyar la ronda. La teva calma és la resposta. Sense benzina, el foc s'apaga." },
        { t: "Ara sí, enfadar-te: «El pallasso ets tu!»",
          deriva: "Al final ha aconseguit el que cercava des del principi. I ho tornarà a provar." },
        { t: "Si continua i continua, dir-ho a la profe.",
          deriva: "Ja ho has provat amb calma. Si no s'atura, demanar ajuda és el correcte. No és acusar." }
      ],
      aprende: "Quan insisteix, no cal guanyar. Una frase tranquil·la i al que feies. Si no s'atura, un adult.",
      frases: ["Bé, bé. El que tu diguis.", "Apuntat.", "Molt bé. Res més?"]
    },
    empujon: {
      titulo: "Empentes «sense voler»",
      situacion: "Un company t'empeny «sense voler» per tercera vegada aquesta setmana. Aquesta vegada et fa caure. Alguns riuen.",
      pica: "«Ui, perdó… sense voler, jaja.»",
      opciones: [
        { t: "Ironia: «Ui, que n'ets de maldestre, campió.»",
          deriva: "La ironia no serveix per a tot. Quan hi ha cops o empentes, ja no és una broma: és una cosa que un adult ha de saber." },
        { t: "Tornar-li l'empenta.",
          deriva: "Ara hi ha una baralla, i a les baralles sempre hi ha dos castigats." },
        { t: "Aixecar-te, allunyar-te amb calma i contar-ho al mestre de pati o al tutor.",
          deriva: "Això no és acusar: és demanar ajuda. Els adults hi són per a això, i tu no ho has d'arreglar tot sol." },
        { t: "No dir res a ningú, per no semblar dèbil.",
          deriva: "Aguantar-ho tot sol no et fa més fort; fa que continuï passant. Contar-ho és de valents." }
      ],
      aprende: "Semàfor vermell: si et toquen, et fan mal, t'amenacen o passa cada dia, no és una broma. Ho contes a un adult. Sempre.",
      frases: []
    }
  }
};
