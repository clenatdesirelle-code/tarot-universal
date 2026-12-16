const STRIPE_URL = 'https://buy.stripe.com/00w14gfSQ8Je75fbuDg7e09';
const DRIVE_URL = 'https://drive.google.com/drive/folders/1W-VprcuPH0AihEVFtYR3d3zIJM50iQdz';

// Add paths to public reading screenshots here; static hosting cannot scan folders at runtime.
const readingImages = [
  './Reading full, public.png',
  './Example public reading.png',
  './Full reading example.png',
  './Full reading example 2.png',
  // './images/full-public-reading.jpg',
  // './images/reading-1.jpg',
  // './images/reading-2.jpg',
];

const translations = {
  en: {
    brandSub: 'TAROT & ENERGY', headerNote: 'A LITTLE LESS MAGIC. A LOT MORE TRUTH.', languageLabel: 'Choose language', home: 'Daisy B — home',
    orbitLabel: 'THE PRESENT IS EVERYTHING', artCaption: 'AS ABOVE, SO WITHIN', heroSide: 'CLARITY · NOT COMFORT · DAISY B', tickerTruth: 'TRUTH OVER COMFORT', tickerNow: 'THE POWER OF NOW', tickerPromises: 'NO FALSE PROMISES', tickerCome: 'COME AS YOU ARE', manifestoIndex: 'THE MANIFESTO / 01', dialogHub: '/ THE LUNAR HUB',
    heroEyebrow: 'FOR THE WILDLY SELF-AWARE', heroTitle1: 'The truth is', heroTitle2: 'your power.',
    heroDescription: 'No predictions. No sugarcoating. Just honest readings that bring you back to the one place you can change anything: right here, right now.',
    request: 'Request a reading / Donate', explore: 'Explore the lunar hub', heroSignature: 'LONG-TIME PRACTITIONER\nDIRECT. INTUITIVE. UNFILTERED.',
    hubEyebrow: 'YOUR JOURNEY STARTS HERE', hubTitle: 'Enter the', hubTitleEm: 'lunar hub.', hubDescription: 'Six doorways. One honest conversation.\nChoose what calls to you.',
    manifesto: "90% of tarot readers tell you what you want to hear. Here, I tell you what you DON'T want to hear.",
    closingEyebrow: 'YOUR NEXT CHAPTER STARTS NOW', closingTitle: 'Ready for the', closingEm: 'real thing?', closingText: "Clarity isn't always comfortable. But it changes everything.",
    footer: 'Tarot, energy & the courage to see clearly.', footerNote: 'MADE FOR THE PRESENT MOMENT', close: 'Close', zoom: 'Zoom image', zoomOut: 'Zoom out',
    chatTitle: 'The lunar assistant', chatStatus: 'A little clarity, right now.', chatToggle: 'NEED CLARITY?', chatInputLabel: 'Ask a question', chatPlaceholder: 'Ask me something...', send: 'Send message',
    portalLabel: 'Open portal', readingImage: 'Public reading', archive: 'Consult full readings archive', archiveLong: 'Consult full readings archive (Google Drive)',
    proofCta: 'Be the next one to get real clarity', donationNote: 'The available payment amounts and options are shown securely at Stripe checkout. A free contribution may not be available there.',
    guideNote: 'These resources are for reflection and relaxation, not medical treatment. Frequency claims are not established medical benefits.',
    cards: [
      { category: 'THE PHILOSOPHY', title: 'The honest truth', desc: 'A different kind of reading starts here.', icon: '✳', lead: "You don't need another beautiful lie.", paragraphs: ["Many readers tell you what you want to hear. Daisy B is a long-time practitioner who chooses honesty over reassurance, even when the truth is uncomfortable.", "Claims of predicting the future sell certainty that no one can have. A promise that you will meet a rich man is a fantasy, not a fact."], quote: 'Clarity is more useful than comfort.' },
      { category: 'THE METHODOLOGY', title: 'The way I read', desc: 'Tarot, oracle & direct energy.', icon: '☾', lead: 'Three ways in. One intention: clarity.', paragraphs: ['Every reading meets you where you are, with a direct look at the patterns and energy present now.'], methods: [['01', 'Tarot', 'A surgical tool for uncovering hidden dynamics, unspoken truths and what is blocked beneath the surface.'], ['02', 'Oracle cards', 'A way to identify alignment, find clarity and explore practical next steps.'], ['03', 'Direct energy', "Don't like cards? Choose a direct energy reading without cards: pure intuition focused on your current energetic state."]] },
      { category: 'THE PRESENT', title: 'The future isn’t written', desc: 'Your power lives in the present.', icon: '◐', lead: 'The future does not exist yet.', paragraphs: ["Readers who claim to predict the future are lying to you, selling you a certainty they cannot have. The future is built by your present actions and blocks—not by someone else's promises.", 'My approach stays strictly in the present: exposing blind spots, unspoken truths and current energetic blockages so you can act right now.'], quote: 'The only moment you can move is this one.' },
      { category: 'THE PROOF', title: 'Real readings', desc: 'See the work for yourself.', icon: '✧', lead: 'No smoke and mirrors. Just real readings.', paragraphs: ['Explore public examples of the work. Open an image to look closer, or visit the full public archive.'] },
      { category: 'THE EXCHANGE', title: 'Give what feels right', desc: 'A different approach to donation.', icon: '◇', lead: 'A gift should not come with a rigid price tag.', paragraphs: ['A true gift or donation should never be monetized with rigid prices. Because of the high volume of requests, I use a structured donation system: pay what you can, or what you feel the reading is worth, starting from €0 / any amount.', 'Your support makes it possible to continue this work. Give from a place that feels honest to you.'], quote: 'An exchange rooted in trust.' },
      { category: 'THE SANCTUARY', title: 'Care for your soul', desc: 'Free resources for your own journey.', icon: '✺', lead: 'A little space to return to yourself.', paragraphs: ['Learn about the history of the cards, or take a quiet moment with audio chosen for grounding and reflection. These resources are free to explore.'] }
    ],
    resources: [
      ['HISTORY', 'The origins of tarot', 'Explore the 15th-century Visconti-Sforza decks and tarot’s history as a card game and later a tool for psychological and energetic reflection.', 'https://www.metmuseum.org/perspectives/tarot-2'],
      ['LISTEN', '432 Hz soundscapes', 'A singing-bowl sound bath for a moment of stillness.', 'https://www.youtube.com/watch?v=TSocDw9Pwno'],
      ['LISTEN', '528 Hz soundscapes', 'Explore music for quiet reflection.', 'https://www.youtube.com/watch?v=gMKdMmpK1T8'],
      ['CHAKRAS', 'Root to crown', 'Explore music for seven-chakra reflection.', 'https://www.youtube.com/watch?v=7zPhj7gmlyc'],
      ['LISTEN', 'Positive subliminals', 'Explore positive affirmations and subliminal audio.', 'https://www.youtube.com/results?search_query=positive+subliminal+affirmations']
    ],
    chat: {
      welcome: "Hello, I'm your lunar assistant. Ask me about the readings, explore the archive, or draw a reality check.",
      how: 'How does it work?', future: 'Why no predictions?', energy: 'Energy or cards?', donate: 'How do I donate?', draw: 'Draw a reality check', stripe: 'Donate / request', proofs: 'View real readings',
      howAnswer: 'Daisy uses tarot, oracle cards or direct energy to explore what is happening now: blind spots, blocks and practical ways forward. Use the request button to visit the donation page.',
      futureAnswer: 'The future does not exist yet. Your actions and present circumstances shape what comes next; no reader can promise a fixed outcome.',
      energyAnswer: 'Tarot explores hidden dynamics; oracle cards support clarity and alignment. Direct energy readings use intuition without any cards.',
      donateAnswer: 'Give what you can or what the reading feels worth. Open the secure Stripe page to see its available payment options.',
      fallback: 'I can help with how readings work, the present-only approach, cards versus energy, or donations. Choose a question below.',
      drawIntro: 'Your one-card reality check:\n',
      reflections: ['The Mirror — What truth have you been avoiding because it asks you to change?', 'The Crossroads — Indecision is still a choice. What is one step you can take today?', 'The Boundary — Being available to everyone is not the same as being honest with yourself.', 'The Lantern — Look at the pattern, not the promise. What is actually happening now?', 'The Anchor — You cannot control their actions. Bring your energy back to yours.', 'The Key — Clarity without action is just another way to stay stuck.']
    }
  },
  fr: {
    brandSub: 'TAROT & ÉNERGIE', headerNote: 'UN PEU MOINS DE MAGIE. BEAUCOUP PLUS DE VÉRITÉ.', languageLabel: 'Choisir la langue', home: 'Daisy B — accueil',
    orbitLabel: 'LE PRÉSENT EST ESSENTIEL', artCaption: 'LE CIEL EN SOI', heroSide: 'CLARTÉ · PAS COMPLAISANCE · DAISY B', tickerTruth: 'LA VÉRITÉ AVANT LE CONFORT', tickerNow: 'LE POUVOIR DU PRÉSENT', tickerPromises: 'SANS FAUSSES PROMESSES', tickerCome: 'VENEZ COMME VOUS ÊTES', manifestoIndex: 'LE MANIFESTE / 01', dialogHub: '/ LE PORTAIL LUNAIRE',
    heroEyebrow: 'POUR LES ÂMES QUI VEULENT SE COMPRENDRE', heroTitle1: 'La vérité est', heroTitle2: 'votre pouvoir.',
    heroDescription: "Pas de prédictions. Pas de complaisance. Des lectures sincères qui vous ramènent au seul endroit où vous pouvez agir : ici et maintenant.",
    request: 'Demander une lecture / Faire un don', explore: 'Explorer le portail lunaire', heroSignature: 'PRATICIENNE DE LONGUE DATE\nDIRECTE. INTUITIVE. SANS FILTRE.',
    hubEyebrow: 'VOTRE VOYAGE COMMENCE ICI', hubTitle: 'Entrez dans le', hubTitleEm: 'portail lunaire.', hubDescription: 'Six portes. Une conversation sincère.\nChoisissez celle qui vous appelle.',
    manifesto: "90 % des tarologues vous disent ce que vous voulez entendre. Ici, je vous dis ce que vous ne voulez PAS entendre.",
    closingEyebrow: "VOTRE PROCHAIN CHAPITRE COMMENCE MAINTENANT", closingTitle: 'Prête à voir', closingEm: 'la vérité ?', closingText: "La clarté n'est pas toujours confortable. Mais elle change tout.",
    footer: 'Tarot, énergie et courage de voir clair.', footerNote: 'CRÉÉ POUR LE MOMENT PRÉSENT', close: 'Fermer', zoom: "Agrandir l’image", zoomOut: "Réduire l’image",
    chatTitle: "L'assistant lunaire", chatStatus: 'Un peu de clarté, maintenant.', chatToggle: 'BESOIN DE CLARTÉ ?', chatInputLabel: 'Poser une question', chatPlaceholder: 'Posez-moi une question...', send: 'Envoyer le message',
    portalLabel: 'Ouvrir le portail', readingImage: 'Lecture publique', archive: "Consulter les archives des lectures", archiveLong: 'Consulter toutes les archives des lectures (Google Drive)',
    proofCta: 'À votre tour de trouver une vraie clarté', donationNote: "Les montants et options disponibles sont indiqués sur la page sécurisée Stripe. Une contribution gratuite peut ne pas y être proposée.",
    guideNote: "Ces ressources invitent à la réflexion et à la détente ; elles ne sont pas un traitement médical. Les bienfaits médicaux attribués aux fréquences ne sont pas établis.",
    cards: [
      { category: 'LA PHILOSOPHIE', title: 'La vérité sans filtre', desc: 'Une autre façon de lire commence ici.', icon: '✳', lead: "Vous n'avez pas besoin d'un autre beau mensonge.", paragraphs: ["Beaucoup de tarologues vous disent ce que vous voulez entendre. Daisy B, praticienne de longue date, choisit la sincérité plutôt que les paroles rassurantes, même lorsque la vérité dérange.", "Prétendre prédire l'avenir revient à vendre une certitude que personne ne possède. Promettre que vous rencontrerez un homme riche est une fantaisie, pas un fait."], quote: 'La clarté est plus utile que le confort.' },
      { category: 'LA MÉTHODE', title: 'Ma façon de lire', desc: 'Tarot, oracle et énergie directe.', icon: '☾', lead: 'Trois approches. Une intention : la clarté.', paragraphs: ["Chaque lecture part de là où vous êtes et regarde directement les schémas et l'énergie présents."], methods: [['01', 'Tarot', 'Un outil chirurgical pour révéler les dynamiques cachées, les non-dits et les blocages sous la surface.'], ['02', 'Cartes oracle', "Pour identifier l'alignement, trouver de la clarté et explorer des pistes concrètes."], ['03', 'Énergie directe', "Vous n'aimez pas les cartes ? Choisissez une lecture énergétique directe sans cartes : une intuition pure centrée sur votre état énergétique actuel."]] },
      { category: 'LE PRÉSENT', title: "L'avenir n'est pas écrit", desc: 'Votre pouvoir est dans le présent.', icon: '◐', lead: "L'avenir n'existe pas encore.", paragraphs: ["Les personnes qui prétendent prédire l'avenir vous mentent et vous vendent une certitude qu'elles ne peuvent pas avoir. L'avenir se construit à partir de vos actions et de vos blocages présents, pas des promesses des autres.", "Mon approche se concentre uniquement sur le présent : révéler les angles morts, les vérités non dites et les blocages énergétiques actuels pour vous permettre d'agir maintenant."], quote: "Le seul moment où vous pouvez agir, c'est celui-ci." },
      { category: 'LES PREUVES', title: 'De vraies lectures', desc: 'Découvrez le travail par vous-même.', icon: '✧', lead: 'Pas de poudre aux yeux. De vraies lectures.', paragraphs: ["Découvrez des exemples publics de mon travail. Ouvrez une image pour l'agrandir ou consultez les archives publiques complètes."] },
      { category: "L'ÉCHANGE", title: 'Donnez selon votre ressenti', desc: 'Une autre approche du don.', icon: '◇', lead: "Un cadeau ne devrait pas avoir de prix imposé.", paragraphs: ["Un véritable cadeau ou don ne devrait jamais être monétisé avec des tarifs rigides. En raison du grand nombre de demandes, j'ai mis en place un système de don structuré : donnez ce que vous pouvez ou ce que la lecture vaut à vos yeux, à partir de 0 € / du montant de votre choix.", "Votre soutien permet de poursuivre ce travail. Donnez d'une manière qui vous semble juste."], quote: 'Un échange fondé sur la confiance.' },
      { category: 'LE SANCTUAIRE', title: 'Prenez soin de votre âme', desc: 'Des ressources gratuites pour votre chemin.', icon: '✺', lead: 'Un espace pour revenir à soi.', paragraphs: ["Découvrez l'histoire des cartes ou prenez un moment de calme avec des audios choisis pour l'ancrage et la réflexion. Ces ressources sont gratuites."] }
    ],
    resources: [
      ['HISTOIRE', 'Les origines du tarot', "Découvrez les jeux Visconti-Sforza du XVe siècle et l'histoire du tarot, jeu de cartes devenu outil de réflexion psychologique et énergétique.", 'https://www.metmuseum.org/perspectives/tarot-2'],
      ['ÉCOUTER', 'Ambiances à 432 Hz', 'Un bain sonore aux bols chantants pour un moment de calme.', 'https://www.youtube.com/watch?v=TSocDw9Pwno'],
      ['ÉCOUTER', 'Ambiances à 528 Hz', 'Explorez des musiques pour un moment de réflexion.', 'https://www.youtube.com/watch?v=gMKdMmpK1T8'],
      ['CHAKRAS', 'De la racine à la couronne', 'Une musique pour méditer sur les sept chakras.', 'https://www.youtube.com/watch?v=7zPhj7gmlyc'],
      ['ÉCOUTER', 'Subliminaux positifs', 'Explorez les affirmations positives et les audios subliminaux.', 'https://www.youtube.com/results?search_query=subliminaux+positifs']
    ],
    chat: {
      welcome: "Bonjour, je suis votre assistant lunaire. Posez-moi une question sur les lectures, explorez les archives ou tirez une carte de vérité.",
      how: 'Comment ça marche ?', future: 'Pourquoi pas de prédictions ?', energy: 'Énergie ou cartes ?', donate: 'Comment donner ?', draw: 'Tirer une carte de vérité', stripe: 'Donner / demander', proofs: 'Voir les lectures',
      howAnswer: "Daisy utilise le tarot, les cartes oracle ou l'énergie directe pour explorer le présent : angles morts, blocages et pistes concrètes. Le bouton de demande mène à la page de don.",
      futureAnswer: "L'avenir n'existe pas encore. Vos actions et vos circonstances présentes façonnent la suite ; personne ne peut promettre un résultat fixé.",
      energyAnswer: "Le tarot explore les dynamiques cachées ; l'oracle favorise la clarté et l'alignement. La lecture énergétique directe utilise l'intuition sans cartes.",
      donateAnswer: "Donnez ce que vous pouvez ou ce que la lecture vaut à vos yeux. Ouvrez la page Stripe sécurisée pour voir les options de paiement disponibles.",
      fallback: "Je peux vous renseigner sur les lectures, l'approche centrée sur le présent, les cartes et l'énergie ou les dons. Choisissez une question ci-dessous.",
      drawIntro: 'Votre carte de vérité :\n',
      reflections: ["Le miroir — Quelle vérité évitez-vous parce qu'elle vous demande de changer ?", "Le carrefour — Ne pas décider est aussi un choix. Quel pas pouvez-vous faire aujourd'hui ?", "La limite — Être disponible pour tout le monde ne signifie pas être honnête envers soi-même.", "La lanterne — Regardez le schéma, pas la promesse. Que se passe-t-il vraiment maintenant ?", "L'ancre — Vous ne contrôlez pas les actions des autres. Ramenez votre énergie vers les vôtres.", "La clé — La clarté sans action est une autre façon de rester bloqué."]
    }
  },
  es: {
    brandSub: 'TAROT Y ENERGÍA', headerNote: 'UN POCO MENOS DE MAGIA. MUCHA MÁS VERDAD.', languageLabel: 'Elegir idioma', home: 'Daisy B — inicio',
    orbitLabel: 'EL PRESENTE LO ES TODO', artCaption: 'COMO ARRIBA, ASÍ ADENTRO', heroSide: 'CLARIDAD · NO COMODIDAD · DAISY B', tickerTruth: 'LA VERDAD ANTES QUE LA COMODIDAD', tickerNow: 'EL PODER DEL AHORA', tickerPromises: 'SIN FALSAS PROMESAS', tickerCome: 'VEN TAL COMO ERES', manifestoIndex: 'EL MANIFIESTO / 01', dialogHub: '/ EL PORTAL LUNAR',
    heroEyebrow: 'PARA QUIENES QUIEREN CONOCERSE', heroTitle1: 'La verdad es', heroTitle2: 'tu poder.',
    heroDescription: 'Sin predicciones. Sin endulzar la realidad. Lecturas honestas que te devuelven al único lugar donde puedes cambiar algo: aquí y ahora.',
    request: 'Solicitar una lectura / Donar', explore: 'Explorar el portal lunar', heroSignature: 'PRACTICANTE DE LARGA TRAYECTORIA\nDIRECTA. INTUITIVA. SIN FILTROS.',
    hubEyebrow: 'TU VIAJE COMIENZA AQUÍ', hubTitle: 'Entra en el', hubTitleEm: 'portal lunar.', hubDescription: 'Seis puertas. Una conversación honesta.\nElige la que te llame.',
    manifesto: 'El 90 % de los lectores de tarot te dicen lo que quieres oír. Aquí te digo lo que NO quieres oír.',
    closingEyebrow: 'TU PRÓXIMO CAPÍTULO EMPIEZA AHORA', closingTitle: '¿Lista para', closingEm: 'la verdad?', closingText: 'La claridad no siempre es cómoda. Pero lo cambia todo.',
    footer: 'Tarot, energía y el valor de ver con claridad.', footerNote: 'HECHO PARA EL MOMENTO PRESENTE', close: 'Cerrar', zoom: 'Ampliar imagen', zoomOut: 'Reducir imagen',
    chatTitle: 'El asistente lunar', chatStatus: 'Un poco de claridad, ahora.', chatToggle: '¿NECESITAS CLARIDAD?', chatInputLabel: 'Haz una pregunta', chatPlaceholder: 'Pregúntame algo...', send: 'Enviar mensaje',
    portalLabel: 'Abrir portal', readingImage: 'Lectura pública', archive: 'Consultar archivo de lecturas', archiveLong: 'Consultar el archivo completo de lecturas (Google Drive)',
    proofCta: 'Sé la próxima persona en encontrar claridad real', donationNote: 'Los importes y opciones disponibles aparecen en la página segura de Stripe. Es posible que allí no se ofrezca una contribución gratuita.',
    guideNote: 'Estos recursos son para la reflexión y la relajación, no son un tratamiento médico. Los beneficios médicos atribuidos a las frecuencias no están establecidos.',
    cards: [
      { category: 'LA FILOSOFÍA', title: 'La verdad sin filtros', desc: 'Una forma diferente de leer empieza aquí.', icon: '✳', lead: 'No necesitas otra bonita mentira.', paragraphs: ['Muchos lectores te dicen lo que quieres oír. Daisy B, practicante de larga trayectoria, elige la honestidad antes que las palabras tranquilizadoras, incluso cuando la verdad incomoda.', 'Quienes dicen predecir el futuro venden una certeza que nadie puede tener. Prometer que conocerás a un hombre rico es una fantasía, no un hecho.'], quote: 'La claridad es más útil que la comodidad.' },
      { category: 'LA METODOLOGÍA', title: 'Mi forma de leer', desc: 'Tarot, oráculo y energía directa.', icon: '☾', lead: 'Tres caminos. Una intención: claridad.', paragraphs: ['Cada lectura parte de donde estás y observa directamente los patrones y la energía presentes.'], methods: [['01', 'Tarot', 'Una herramienta quirúrgica para descubrir dinámicas ocultas, verdades no dichas y bloqueos bajo la superficie.'], ['02', 'Cartas de oráculo', 'Para identificar la alineación, encontrar claridad y explorar pasos concretos.'], ['03', 'Energía directa', '¿No te gustan las cartas? Elige una lectura de energía directa sin cartas: intuición pura centrada en tu estado energético actual.']] },
      { category: 'EL PRESENTE', title: 'El futuro no está escrito', desc: 'Tu poder vive en el presente.', icon: '◐', lead: 'El futuro aún no existe.', paragraphs: ['Quienes afirman predecir el futuro te mienten y venden una certeza que no pueden tener. El futuro se construye con tus acciones y bloqueos presentes, no con las promesas de otra persona.', 'Mi enfoque se limita al presente: revelar puntos ciegos, verdades no dichas y bloqueos energéticos actuales para que puedas actuar ahora.'], quote: 'El único momento en el que puedes actuar es este.' },
      { category: 'LAS PRUEBAS', title: 'Lecturas reales', desc: 'Descubre el trabajo por ti.', icon: '✧', lead: 'Sin trucos. Solo lecturas reales.', paragraphs: ['Explora ejemplos públicos del trabajo. Abre una imagen para verla de cerca o visita el archivo público completo.'] },
      { category: 'EL INTERCAMBIO', title: 'Da lo que sientas justo', desc: 'Otra forma de entender la donación.', icon: '◇', lead: 'Un regalo no debería tener un precio rígido.', paragraphs: ['Un verdadero regalo o donación nunca debería monetizarse con precios rígidos. Debido al gran volumen de solicitudes, he creado un sistema de donación estructurado: aporta lo que puedas o lo que sientas que vale la lectura, desde 0 € / cualquier cantidad.', 'Tu apoyo permite que este trabajo continúe. Aporta desde un lugar que te resulte honesto.'], quote: 'Un intercambio basado en la confianza.' },
      { category: 'EL SANTUARIO', title: 'Cuida tu alma', desc: 'Recursos gratuitos para tu camino.', icon: '✺', lead: 'Un espacio para volver a ti.', paragraphs: ['Descubre la historia de las cartas o disfruta de un momento de calma con audios elegidos para conectar contigo y reflexionar. Estos recursos son gratuitos.'] }
    ],
    resources: [
      ['HISTORIA', 'Los orígenes del tarot', 'Descubre las barajas Visconti-Sforza del siglo XV y la historia del tarot como juego de cartas y luego como herramienta de reflexión psicológica y energética.', 'https://www.metmuseum.org/perspectives/tarot-2'],
      ['ESCUCHAR', 'Ambientes de 432 Hz', 'Un baño de sonido con cuencos para un momento de calma.', 'https://www.youtube.com/watch?v=TSocDw9Pwno'],
      ['ESCUCHAR', 'Ambientes de 528 Hz', 'Explora música para un momento de reflexión.', 'https://www.youtube.com/watch?v=gMKdMmpK1T8'],
      ['CHAKRAS', 'De la raíz a la corona', 'Explora música para reflexionar sobre los siete chakras.', 'https://www.youtube.com/watch?v=7zPhj7gmlyc'],
      ['ESCUCHAR', 'Subliminales positivos', 'Explora afirmaciones positivas y audios subliminales.', 'https://www.youtube.com/results?search_query=subliminales+positivos']
    ],
    chat: {
      welcome: 'Hola, soy tu asistente lunar. Pregúntame sobre las lecturas, explora el archivo o saca una carta de realidad.',
      how: '¿Cómo funciona?', future: '¿Por qué no predicciones?', energy: '¿Energía o cartas?', donate: '¿Cómo donar?', draw: 'Sacar una carta de realidad', stripe: 'Donar / solicitar', proofs: 'Ver lecturas reales',
      howAnswer: 'Daisy usa tarot, cartas de oráculo o energía directa para explorar lo que ocurre ahora: puntos ciegos, bloqueos y pasos prácticos. Usa el botón de solicitud para visitar la página de donación.',
      futureAnswer: 'El futuro aún no existe. Tus acciones y circunstancias actuales dan forma a lo que viene; nadie puede prometer un resultado fijo.',
      energyAnswer: 'El tarot explora dinámicas ocultas; el oráculo ayuda a encontrar claridad y alineación. La lectura de energía directa usa la intuición sin cartas.',
      donateAnswer: 'Aporta lo que puedas o lo que sientas que vale la lectura. Abre la página segura de Stripe para ver las opciones de pago disponibles.',
      fallback: 'Puedo ayudarte con las lecturas, el enfoque en el presente, las cartas y la energía o las donaciones. Elige una pregunta abajo.',
      drawIntro: 'Tu carta de realidad:\n',
      reflections: ['El espejo — ¿Qué verdad evitas porque te pide cambiar?', 'La encrucijada — No decidir también es una elección. ¿Qué paso puedes dar hoy?', 'El límite — Estar disponible para todos no es lo mismo que ser honesto contigo.', 'La linterna — Mira el patrón, no la promesa. ¿Qué está pasando realmente ahora?', 'El ancla — No puedes controlar las acciones de otros. Devuelve tu energía a las tuyas.', 'La llave — La claridad sin acción es otra forma de seguir estancado.']
    }
  }
};

let language = 'en';
let activePortal = null;
let lightboxIndex = 0;
const chatHistory = [{ type: 'bot', key: 'welcome' }];
const $ = selector => document.querySelector(selector);
const portalDialog = $('#portal-dialog');
const lightbox = $('#lightbox');
const external = (url, label, className = 'button button-outline') => `<a class="${className}" href="${url}" target="_blank" rel="noopener noreferrer">${label} <span aria-hidden="true">↗</span></a>`;

function renderPortals() {
  const t = translations[language];
  $('#portal-grid').innerHTML = t.cards.map((card, i) => `
    <button class="portal-card" type="button" data-portal="${i}" aria-label="${t.portalLabel}: ${card.title}">
      <span class="portal-card-top"><span class="portal-number">0${i + 1} / 06</span><span class="portal-icon" aria-hidden="true">${card.icon}</span></span>
      <span class="portal-card-content"><span class="portal-category">${card.category}</span><span class="portal-card-title">${card.title}</span><span class="portal-card-desc">${card.desc}</span></span><span class="portal-arrow" aria-hidden="true">↗</span>
    </button>`).join('');
}

function renderPortal() {
  const t = translations[language];
  const card = t.cards[activePortal];
  let content = `<div class="dialog-intro"><p class="eyebrow"><span class="spark">✦</span> 0${activePortal + 1} / 06 &nbsp; ${card.category}</p><h2 id="portal-title">${card.title}</h2><p class="dialog-lead">${card.lead}</p></div><div class="dialog-body">${card.paragraphs.map(p => `<p>${p}</p>`).join('')}</div>`;
  if (card.quote) content += `<blockquote class="dialog-quote">“${card.quote}”</blockquote>`;
  if (card.methods) content += `<div class="method-grid">${card.methods.map(method => `<article class="method-card"><span>${method[0]} / ✦</span><h3>${method[1]}</h3><p>${method[2]}</p></article>`).join('')}</div>`;
  if (activePortal === 3) {
    content += `<div class="gallery">${readingImages.map((src, i) => `<button class="gallery-item" type="button" data-image="${i}"><img src="${src}" alt="" loading="lazy"><span>${t.readingImage} 0${i + 1}</span></button>`).join('')}</div>`;
    content += external(DRIVE_URL, t.archiveLong);
    content += `<div class="dialog-cta"><h3>${t.proofCta}</h3>${external(STRIPE_URL, t.request, 'button button-gold')}</div>`;
  }
  if (activePortal === 4) content += `<div class="dialog-actions">${external(STRIPE_URL, t.request, 'button button-gold')}</div><p class="small-note">${t.donationNote}</p>`;
  if (activePortal === 5) content += `<div class="resource-grid">${t.resources.map(resource => `<a class="resource-card" href="${resource[3]}" target="_blank" rel="noopener noreferrer"><span class="resource-label">${resource[0]}</span><h3>${resource[1]}</h3><p>${resource[2]}</p><span class="resource-arrow" aria-hidden="true">↗</span></a>`).join('')}</div><p class="small-note">${t.guideNote}</p>`;
  $('#portal-content').innerHTML = content;
}

function renderChat() {
  const t = translations[language].chat;
  const messages = $('#chat-messages');
  messages.replaceChildren();
  chatHistory.forEach(item => {
    const message = document.createElement('div');
    message.className = `message ${item.type === 'user' ? 'user' : 'bot'}`;
    message.textContent = item.type === 'user' ? item.text : item.key === 'reflection' ? t.drawIntro + t.reflections[item.index] : t[item.key];
    messages.append(message);
  });
  messages.scrollTop = messages.scrollHeight;
  $('#chat-options').innerHTML = ['how', 'future', 'energy', 'donate', 'draw'].map(key => `<button type="button" data-chat="${key}">${t[key]}</button>`).join('') + external(STRIPE_URL, t.stripe, '') + external(DRIVE_URL, t.proofs, '');
}

function setLanguage(lang) {
  language = lang;
  const t = translations[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t[el.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t[el.dataset.i18nAria]); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t[el.dataset.i18nPlaceholder]; });
  document.querySelectorAll('[data-lang]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.lang === lang)));
  renderPortals();
  if (activePortal !== null) renderPortal();
  if (lightbox.open) updateLightbox();
  renderChat();
}

function updateLightbox() {
  const t = translations[language];
  const label = `${t.readingImage} 0${lightboxIndex + 1}`;
  $('#lightbox-caption').textContent = label;
  $('#lightbox-img').src = readingImages[lightboxIndex];
  $('#lightbox-img').alt = label;
  lightbox.setAttribute('aria-label', label);
  $('#zoom-button').setAttribute('aria-label', $('#lightbox-img').classList.contains('zoomed') ? t.zoomOut : t.zoom);
}

function askChat(key, userText) {
  if (userText) chatHistory.push({ type: 'user', text: userText });
  else chatHistory.push({ type: 'bot', key });
  if (key === 'draw') chatHistory.push({ type: 'bot', key: 'reflection', index: Math.floor(Math.random() * translations.en.chat.reflections.length) });
  else chatHistory.push({ type: 'bot', key: ['how', 'future', 'energy', 'donate'].includes(key) ? `${key}Answer` : 'fallback' });
  renderChat();
}

document.addEventListener('click', event => {
  const lang = event.target.closest('[data-lang]');
  const portal = event.target.closest('[data-portal]');
  const image = event.target.closest('[data-image]');
  const chat = event.target.closest('[data-chat]');
  if (lang) setLanguage(lang.dataset.lang);
  if (portal) { activePortal = Number(portal.dataset.portal); renderPortal(); portalDialog.showModal(); }
  if (image) { lightboxIndex = Number(image.dataset.image); $('#lightbox-img').classList.remove('zoomed'); updateLightbox(); lightbox.showModal(); }
  if (chat) askChat(chat.dataset.chat);
});
$('.close-dialog').addEventListener('click', () => portalDialog.close());
$('.close-lightbox').addEventListener('click', () => lightbox.close());
portalDialog.addEventListener('close', () => {
  const index = activePortal;
  activePortal = null;
  document.querySelector(`[data-portal="${index}"]`)?.focus();
});
$('#zoom-button').addEventListener('click', () => { $('#lightbox-img').classList.toggle('zoomed'); updateLightbox(); });
$('#lightbox-img').addEventListener('click', () => { if ($('#lightbox-img').classList.contains('zoomed')) { $('#lightbox-img').classList.remove('zoomed'); updateLightbox(); } });
$('#chat-toggle').addEventListener('click', () => {
  const panel = $('#chat-panel');
  panel.hidden = !panel.hidden;
  $('#chat-toggle').setAttribute('aria-expanded', String(!panel.hidden));
  if (!panel.hidden) $('#chat-input').focus();
});
$('#chat-close').addEventListener('click', () => { $('#chat-panel').hidden = true; $('#chat-toggle').setAttribute('aria-expanded', 'false'); $('#chat-toggle').focus(); });
$('#chat-form').addEventListener('submit', event => {
  event.preventDefault();
  const input = $('#chat-input');
  const text = input.value.trim();
  if (!text) return;
  const normalized = text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  let key = 'fallback';
  if (/draw|card pull|tirer|tire|sacar|carta de realidad|carte de verite/.test(normalized)) key = 'draw';
  else if (/future|predict|avenir|futur|predic/.test(normalized)) key = 'future';
  else if (/donat|donate|donar|donner|don |prix|price|precio|stripe|pago|pay|payer/.test(normalized)) key = 'donate';
  else if (/energy|energie|energia|oracle|tarot|card|carte|carta/.test(normalized)) key = 'energy';
  else if (/how|work|comment|marche|fonctionne|como|funciona|lectura|reading|lecture/.test(normalized)) key = 'how';
  input.value = '';
  askChat(key, text);
});

setLanguage('en');

const canvas = $('#stars');
const context = canvas.getContext('2d');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let stars = [];
let animationFrame;
function resizeStars() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  stars = Array.from({ length: Math.min(100, Math.floor(window.innerWidth * window.innerHeight / 10000)) }, () => ({ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight, r: Math.random() * .8 + .2, phase: Math.random() * 6 }));
  drawStars(0);
}
function drawStars(time) {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  stars.forEach(star => {
    context.globalAlpha = reducedMotion.matches ? .35 : .2 + (Math.sin(time / 1800 + star.phase) + 1) * .18;
    context.fillStyle = '#e7d6b3';
    context.beginPath(); context.arc(star.x, star.y, star.r, 0, Math.PI * 2); context.fill();
  });
  context.globalAlpha = 1;
}
function animateStars(time) {
  drawStars(time);
  animationFrame = requestAnimationFrame(animateStars);
}
function updateAnimation() {
  cancelAnimationFrame(animationFrame);
  if (!reducedMotion.matches && !document.hidden) animationFrame = requestAnimationFrame(animateStars);
  else drawStars(0);
}
window.addEventListener('resize', resizeStars);
document.addEventListener('visibilitychange', updateAnimation);
reducedMotion.addEventListener('change', updateAnimation);
resizeStars();
updateAnimation();
