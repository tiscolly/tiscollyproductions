import type { TranslationSchema } from './types';

export const it: TranslationSchema = {
  meta: {
    siteName: 'Tiscolly Productions',
    home: {
      title: 'Tiscollyproductions | Agenzia creativa',
      description:
        'Tiscolly Productions è un’agenzia creativa in Italia specializzata in video cinematografici, design visionario e storytelling immersivo.',
    },
    portfolio: {
      allTitle: 'Portfolio | Tiscolly Productions',
      allDescription:
        'Esplora il nostro portfolio di film cinematografici, editing, motion graphics e fotografia.',
      categoryTitle: 'Portfolio {category} | Tiscolly Productions',
      categoryDescription:
        'Scopri i nostri progetti di {category} realizzati da Tiscolly Productions.',
    },
    about: {
      title: 'Chi Siamo | Tiscolly Productions',
      description:
        'Scopri di più su Tiscolly Productions, la nostra storia e la nostra filosofia cinematografica.',
    },
    contact: {
      title: 'Contatti | Tiscolly Productions',
      description:
        'Contatta Tiscolly Productions per il tuo prossimo progetto di produzione video in Italia.',
    },
    cookies: {
      title: 'Cookie Policy | Tiscolly Productions',
      description:
        'Leggi la nostra cookie policy per scoprire come utilizziamo i cookie sul nostro sito.',
    },
    terms: {
      title: 'Termini e Condizioni | Tiscolly Productions',
      description:
        'Leggi i termini e condizioni per l’utilizzo dei servizi di Tiscolly Productions.',
    },
    notFound: {
      title: '404 - Pagina non trovata | Tiscolly Productions',
      description: 'La pagina richiesta non esiste.',
    },
    projectTitleSuffix: 'Tiscolly Productions',
  },
  langSwitcher: {
    groupAriaLabel: 'Selettore lingua',
    enLabel: 'EN',
    itLabel: 'IT',
    switchToEnAria: 'Switch language to English',
    switchToItAria: 'Passa alla lingua italiana',
  },
  nav: {
    logoAria: 'Tiscolly Productions - Home',
    home: 'Home',
    portfolio: 'Portfolio',
    about: 'Chi siamo',
    contacts: 'Contatti',
    openMenuAria: 'Apri menu',
    closeMenuAria: 'Chiudi menu',
  },
  cookie: {
    badge: 'Preferenze Privacy',
    titlePrefix: 'Cookie &',
    titleHighlight: 'Esperienza',
    body: 'Utilizziamo i cookie per migliorare la tua esperienza cinematografica. Cliccando "Accetta", acconsenti all’uso dei cookie per analisi e contenuti personalizzati.',
    accept: 'Accetta',
    decline: 'Rifiuta',
    policyLink: 'Leggi l’informativa completa',
  },
  footer: {
    tagline:
      'Diamo valore alle storie attraverso movimento cinematografico e design visionario. Nati nel cuore dell’Italia, lavoriamo in tutto il mondo.',
    legalHeading: 'Legale',
    cookiePolicy: 'Cookie Policy',
    terms: 'Termini e Condizioni',
    socialHeading: 'Social',
    copyright: '© 2026 Tiscolly Productions. Tutti i diritti riservati.',
    craftedIn: 'Realizzato con passione in Italia',
  },
  hero: {
    line1: 'ACCENDI',
    line2: 'IL TUO',
    line3: 'VORTICE',
    subtitle:
      'Libera la forza dello storytelling cinematografico. Trasformiamo la tua visione in un vortice di impatto visivo capace di catturare l’attenzione del mondo.',
    cta: 'Esplora il Portfolio',
    videoTitle: 'Video di sfondo Tiscolly Productions',
  },
  aboutSection: {
    headingLine1: 'NON CI LIMITIAMO A FILMARE.',
    headingLine2: 'CREIAMO VORTICI.',
    body: 'Siamo un’agenzia creativa dedicata alla produzione di contenuti visivi che spingono oltre i confini dell’immaginazione. Nata dalla passione per lo storytelling cinematografico, Tiscolly Productions unisce tecnologia all’avanguardia e visione artistica per creare esperienze indimenticabili.',
    learnMore: 'Scopri di più',
    workWithUs: 'Lavora con noi',
    imageAlt: 'Visione creativa',
  },
  floatingCards: {
    basedLabel: 'Sedi',
    basedLine1: 'Roma,',
    basedLine2: 'Napoli',
    contactsLabel: 'Contatti',
    emailAriaPrefix: 'Scrivi a',
    followUsLabel: 'Seguici',
    liveBadge: 'LIVE',
  },
  aboutPage: {
    eyebrow: 'La nostra storia',
    headingLine1: 'Non ci limitiamo a filmare.',
    headingPrefix: 'Creiamo',
    headingHighlight: 'Vortici',
    paragraph1:
      'Fondata nel cuore dell’Italia, Tiscolly Productions nasce da una visione precisa: trasformare l’esperienza cinematografica tradizionale in una forza potente e immersiva. Non crediamo nel racconto statico; crediamo nel "Vortice", una convergenza dinamica di emozione, tecnologia e sperimentazione artistica.',
    paragraph2:
      'Il nostro percorso è iniziato tra le strade vive di Roma e Napoli, dove il contrasto tra storia antica e caos contemporaneo ha offerto la tela perfetta per il nostro approccio. Negli anni abbiamo affinato uno stile crudo e curato allo stesso tempo, unendo l’immediatezza del documentario alla precisione del motion design.',
    cta: 'Avvia un progetto',
    imageAlt: 'Visione creativa',
    philosophy: [
      {
        title: 'Innovazione',
        desc: 'Esploriamo costantemente nuovi linguaggi nel motion design e nelle tecniche cinematografiche.',
        icon: '✨',
      },
      {
        title: 'Emozione',
        desc: 'Ogni inquadratura deve avere uno scopo. Mettiamo sempre al centro il battito emotivo di ogni storia.',
        icon: '❤️',
      },
      {
        title: 'Impatto',
        desc: 'Creiamo immagini che restano. I nostri lavori sono pensati per lasciare un segno duraturo nello spettatore.',
        icon: '💥',
      },
    ],
  },
  showreel: {
    eyebrow: 'Showreel',
    headingPrefix: 'Vivi il Vortice',
    headingHighlight: 'Cinematografico',
    iframeTitle: 'Showreel Tiscolly Productions',
  },
  homePortfolio: {
    eyebrow: 'Ultimi lavori',
    heading: 'Creazioni Recenti',
    cta: 'Vedi tutto il portfolio',
  },
  portfolioPage: {
    eyebrow: 'Lavori selezionati',
    heading: 'Portfolio',
    filterNavAria: 'Filtra i progetti per categoria',
    filters: {
      all: 'Tutti',
      film: 'Film',
      'editing-and-motion': 'Editing e Motion',
      graphics: 'Grafica',
      photo: 'Foto',
    },
    categories: {
      FILM: 'FILM',
      'EDITING AND MOTION': 'EDITING E MOTION',
      GRAPHICS: 'GRAFICA',
      PHOTO: 'FOTO',
    },
  },
  projectDetail: {
    backToPortfolio: 'Torna al Portfolio',
    playVideoAriaPrefix: 'Riproduci video',
    viewProject: 'Vedi progetto',
    creditsAria: 'Crediti del progetto',
    credits: {
      premiere: 'USCITA',
      director: 'REGIA',
      directorAndMotion: 'REGIA & MOTION DESIGNER',
      graphicDesigner: 'GRAPHIC DESIGNER',
      photographer: 'FOTOGRAFIA',
      productionBy: 'PRODUZIONE',
      genre: 'GENERE',
      cast: 'CAST',
    },
    stillsHeading: 'Still',
    stillsAria: 'Galleria still',
    stillAltSuffix: 'still',
    adjacentNavAria: 'Progetti adiacenti',
    previousProject: 'Progetto precedente',
    nextProject: 'Progetto successivo',
  },
  contact: {
    heading: 'Contatti',
    phoneLabel: 'Telefono',
    emailLabel: 'E-mail',
    socialLabel: 'Social',
    getInTouch: 'Mettiamoci in contatto',
    writeToUs: 'Scrivici',
  },
  cookiesPage: {
    titlePrefix: 'Cookie',
    titleHighlight: 'Policy',
    sections: [
      {
        heading: '1. Introduzione',
        body: 'La presente Cookie Policy spiega come Tiscolly Productions utilizza i cookie e tecnologie simili per riconoscerti quando visiti il nostro sito web. Descrive cosa sono queste tecnologie, perché le usiamo e quali sono i tuoi diritti per controllarne l’utilizzo.',
      },
      {
        heading: '2. Cosa sono i cookie?',
        body: 'I cookie sono piccoli file di dati che vengono salvati sul tuo computer o dispositivo mobile quando visiti un sito web. Sono ampiamente utilizzati per far funzionare i siti in modo più efficiente e per fornire informazioni statistiche.',
      },
      {
        heading: '3. Perché utilizziamo i cookie?',
        body: 'Utilizziamo cookie di prima e terza parte per diversi motivi. Alcuni cookie sono necessari per motivi tecnici al funzionamento del sito e sono definiti "essenziali" o "strettamente necessari". Altri ci aiutano a migliorare l’esperienza d’uso e ad analizzare le prestazioni del sito.',
      },
      {
        heading: '4. Come posso controllare i cookie?',
        body: 'Hai il diritto di decidere se accettare o rifiutare i cookie. Puoi impostare o modificare i controlli del tuo browser per accettarli o bloccarli. Se scegli di rifiutarli, potrai comunque navigare sul sito, ma alcune funzionalità potrebbero risultare limitate.',
      },
    ],
  },
  termsPage: {
    titlePrefix: 'Termini e',
    titleHighlight: 'Condizioni',
    sections: [
      {
        heading: '1. Accettazione dei Termini',
        body: 'Accedendo e utilizzando questo sito web, accetti di essere vincolato ai termini e alle disposizioni del presente accordo. Inoltre, utilizzando specifici servizi, sarai soggetto alle linee guida o regole pubblicate applicabili a tali servizi.',
      },
      {
        heading: '2. Proprietà Intellettuale',
        body: 'Il Sito e i suoi contenuti originali, funzionalità e caratteristiche sono di proprietà di Tiscolly Productions e sono protetti dalle leggi internazionali sul diritto d’autore, marchi, brevetti, segreti commerciali e proprietà intellettuale.',
      },
      {
        heading: '3. Responsabilità dell’Utente',
        body: 'Sei responsabile delle tue comunicazioni e di ogni eventuale conseguenza derivante. L’utilizzo dei Servizi è subordinato all’accettazione e al rispetto del presente Accordo.',
      },
      {
        heading: '4. Limitazione di Responsabilità',
        body: 'In nessun caso Tiscolly Productions, né i suoi amministratori, collaboratori, partner, agenti o fornitori, potrà essere ritenuta responsabile per danni indiretti, incidentali, speciali, consequenziali o punitivi, inclusi perdita di profitti, dati, utilizzo o avviamento.',
      },
    ],
  },
  notFound: {
    eyebrow: 'Errore 404',
    code: '404',
    message: 'Questa inquadratura non esiste. Torna alla home o esplora il nostro portfolio.',
    homeCta: 'Home',
    portfolioCta: 'Portfolio',
  },
  social: {
    instagram: 'Instagram',
    youtube: 'YouTube',
    tiktok: 'TikTok',
    behance: 'Behance',
    linkedin: 'LinkedIn',
  },
  projects: {
    'come-stai-eduardo-de-felice': {
      description:
        'Ambientato nell’atmosfera nostalgica dei primi anni Duemila, il videoclip di "Come stai" accompagna il brano in un viaggio visivo intimo fatto di luoghi evocativi, gesti sottili e dettagli d’epoca. Invece di svelare tutto subito, il racconto si compone pezzo dopo pezzo, lasciando allo spettatore il piacere di scoprire progressivamente la storia non detta e il legame tra i suoi protagonisti.',
      premiere: '25 NOVEMBRE 2026',
      genre: 'NARRATIVO E VIDEOCLIP',
    },
    'vocali-visuals-walo': {
      description:
        'Un’esplorazione visiva intima e senza filtri del desiderio, della vulnerabilità e delle relazioni moderne. Nato dall’onestà cruda dei messaggi vocali notturni, il visualizer cattura le sfumature viscerali della connessione umana e dell’attrazione, avvolgendo la scrittura diretta di Walo in immagini ipnotiche e atmosferiche.',
      premiere: '26 GIUGNO 2026',
      genre: 'VISUALS RAP',
    },
    'lacrimosa-unplugged-edition-walo': {
      description:
        'Una performance in studio intima e cruda di "Lacrimosa", spogliata fino alla sua essenza acustica. Il viaggio emotivo e la rinascita spirituale di Leonardo emergono senza filtri, trasformando melodie intense e parole dirette in arte pura che racconta la profondità della sua nuova identità come Walo.',
      premiere: '29 MAGGIO 2026',
      genre: 'VIDEOCLIP',
    },
    'lacrimosa-walo': {
      description:
        'Leonardo, segnato da una realtà familiare violenta e dal proprio vuoto interiore, tocca il fondo durante una notte di eccessi e smarrimento a Roma. Attraverso uno scontro doloroso con sé stesso e la forza della musica, riesce a reagire, allontanando l’aggressore di sua madre e trasformando il dolore in arte. Il conflitto si scioglie in un abbraccio liberatorio che segna la sua rinascita spirituale e la nascita di Walo.',
      premiere: '16 MARZO 2026',
      genre: 'VIDEOCLIP ED EMOZIONALE',
    },
    'leuphorie-dune-rose': {
      description:
        'Una collaborazione creativa che esplora l’essenza delicata della bellezza e delle emozioni attraverso lo storytelling visivo.',
      premiere: '20 DICEMBRE 2025',
      genre: 'ADV ED EMOZIONALE',
      actors: ['STUDENTI IED'],
    },
    'il-piu-silenzioso-spec-ad-folletto': {
      description:
        'Quando arriva l’imprevisto, Folletto risolve. Silenzioso, preciso, invisibile.\nUn gesto silenzioso, quasi impercettibile.\nUn attimo di caos, risolto con eleganza.\nLa forza della tecnologia Folletto, che trasforma un contrattempo in una soluzione impeccabile.\nDiscrezione, efficienza, semplicità.',
      premiere: '5 MAGGIO 2025',
      genre: 'ADV E COMMEDIA',
    },
    'debonart-grand-hotel-telese': {
      description:
        'Dall’energia vibrante e dirompente di Debonart all’eleganza storica e ricercata del Grand Hotel Telese. Due brand iconici, due anime completamente diverse, entrambe raccontate attraverso un design su misura e la passione per lo storytelling.',
      premiere: '15 LUGLIO 2023',
      genre: 'SOCIAL POST HOTEL',
    },
    'ss-25-alessandro-enriquez': {
      description:
        'Una gioia per gli occhi. 🍋✨ Abbiamo catturato l’anima della collezione Estate 2025 di Alessandro Enriquez: una celebrazione vibrante di amore, colori e sole mediterraneo. Tra stampe grafiche audaci ed eleganza pop, questo shooting è una lettera d’amore visiva all’estate italiana.',
      premiere: '28 OTTOBRE 2025',
      genre: 'FASHION SHOOTING',
    },
    'the-clock': {
      description:
        'In una città che non si ferma mai, un portiere solitario nota ciò che a tutti sfugge. Agatha, Teodoro e Antonio non sono solo inquilini: sono battiti vivi. Attraverso i loro orologi unici che pulsano di emozione e carattere, l’osservatore silenzioso scopre che il tempo non si misura solo in minuti, ma in sentimenti. Una storia sugli ingranaggi invisibili che ci uniscono.',
      premiere: '28 FEBBRAIO 2024',
      genre: 'MOTION E PSICOLOGICO',
    },
    'quattro-inverni-ariete-fan-videoclip': {
      description:
        '"Quattro Inverni" di Ariete racconta una relazione spezzata e la difficoltà di comunicare. L’inverno diventa metafora della solitudine e del dolore emotivo. Ariete esprime attesa, incomprensione e distanza affettiva, avvolte in un sound malinconico.',
      premiere: '13 MAGGIO 2024',
      genre: 'VIDEOCLIP, EMOZIONALE',
    },
    'fuil-the-artisan': {
      description:
        'Dai vicoli storici del Borgo Orefici di Napoli alla scena globale. Seguiamo un maestro artigiano che sfida l’era della produzione di massa, unendo tradizioni secolari a un design contemporaneo. Padroneggiando TikTok, trasforma ogni gioiello in un racconto virale.',
      premiere: '15 LUGLIO 2023',
      genre: 'DOCUMENTARIO E VITA NAPOLETANA',
    },
    'il-trionfo-non-ha-sensi': {
      description:
        'Alessandro Coppola è un modello con una missione. Nato sordo e diagnosticato a 16 anni con la sindrome di Usher — una rara condizione che porta alla cecità — vive una corsa contro il tempo. Invece di rallentare, sceglie i riflettori: dagli shooting d’alta moda agli incontri nelle scuole, la storia di un sogno che rifiuta di spegnersi.',
      premiere: '15 APRILE 2023',
      genre: 'MOCKUMENTARY ED EMOZIONALE',
    },
    'fan-tutti-pazzi-per-cinema-e-serie': {
      description:
        'Cosa significa davvero essere fan? "FAN. Tutti pazzi per cinema e serie" entra nel cuore delle passioni per film e serie TV. Una docu-serie che va oltre lo schermo per raccontare la community e le storie di chi vive per i propri personaggi preferiti. Realizzata in collaborazione con IED Roma e Ottoemezzo Movie Factory.',
      premiere: '29 SETTEMBRE 2025',
      genre: 'DOCUMENTARIO E COMMEDIA',
    },
    'futuroroma-blue-jeans': {
      description:
        'Più di un semplice capo, un simbolo di identità. "Blue Jeans" esplora l’evoluzione del denim: da abito da lavoro a metafora di libertà e resistenza. I danzatori decostruiscono la tradizione in uno spazio immersivo in cui ogni movimento genera visual e suoni dal vivo.',
      premiere: '8 MAGGIO 2025',
      genre: 'EVENTO E DANZA',
    },
    'wake-up-now': {
      description:
        'Wake Up Now non è solo un nome, è una chiamata all’azione. Un invito a risvegliarsi, connettersi e trasformare la propria vita: uno spazio di ispirazione, supporto e nuove prospettive attraverso eventi motivazionali e percorsi di crescita personale.',
      premiere: '15 APRILE 2025',
      genre: 'EVENTI MOTIVAZIONALI',
    },
  },
};
