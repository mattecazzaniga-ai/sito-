/**
 * Single source of truth for every editable string on the site.
 *
 * This is the one file the organizer should touch to update the site:
 * dates, numbers, participating companies, reviews, registration
 * inclusions/price, sponsor tiers, contacts and legal/billing details.
 *
 * Everything marked [DA COMPLETARE: ...] is a real gap, not a fabricated
 * value — fill it in as soon as the real detail is known. Facts about past
 * editions (Albo d'Oro, premi individuali, chi ha partecipato) must stay
 * accurate: do not add a name, a result or a number that isn't verified.
 *
 * Rule for every component reading from here: if an optional field below
 * is empty/undefined, the section or row that depends on it must not be
 * rendered at all — never show a fallback or an invented value.
 */

export const siteConfig = {
  name: "Aziende in Campo",
  shortName: "AiC",
  tagline: "Il calcio a 5 delle aziende.",
  description:
    "Il torneo di calcio a 5 tra aziende di Oristano: team building, networking e una giornata di sport per i tuoi colleghi. Iscrivi la tua squadra.",
  url: "https://www.aziendeincampo.it", // dominio definitivo, confermato
  // L'evento è organizzato privatamente per ora, non da una società (una
  // volta che ne verrà aperta una, valorizzare questo campo e legalEntity
  // sotto). Finché è undefined, nessuna sezione del sito nomina un
  // organizzatore inventato.
  organizer: undefined as string | undefined,
  locale: "it_IT",
};

/**
 * Dati legali del titolare del trattamento, richiesti da Privacy Policy e
 * footer. Tutti [DA COMPLETARE]: l'evento è organizzato privatamente per
 * ora, non da una società — finché mancano, Privacy Policy e footer
 * mostrano un avviso dedicato invece di un dato inventato.
 */
export const legalEntity = {
  ragioneSociale: undefined as string | undefined, // [DA COMPLETARE: ragione sociale, quando verrà aperta una società]
  sedeLegale: undefined as string | undefined, // [DA COMPLETARE: indirizzo sede legale]
  piva: undefined as string | undefined, // [DA COMPLETARE: partita IVA / codice fiscale]
};

export const contact = {
  email: "info@aziendeincampo.it",
  phone: "+39 333 579 3417",
  instagram: "https://instagram.com/aziendeincampo",
  tiktok: "https://www.tiktok.com/@aziendeincampo",
  // Casella interna dove arrivano le notifiche di iscrizione/contatto —
  // non è mostrata pubblicamente sul sito (quella è contact.email sopra).
  notificationRecipient: "orisoundevents@gmail.com",
};

/**
 * Struttura di navigazione: alcune voci sono link diretti, altre sono
 * gruppi con un menu a tendina (desktop) / accordion (mobile) di
 * sotto-voci correlate. Il pulsante di iscrizione non fa parte di
 * questo elenco: resta sempre visibile a parte nella navbar.
 */
export type NavLink =
  | { label: string; href: string; children?: undefined }
  | { label: string; href?: undefined; children: { label: string; href: string }[] };

export const navLinks: NavLink[] = [
  { label: "Home", href: "/#home" },
  {
    label: "Il torneo",
    children: [
      { label: "Il progetto", href: "/#il-progetto" },
      { label: "Come funziona", href: "/#come-funziona" },
      { label: "Albo d'oro", href: "/albo-doro" },
    ],
  },
  { label: "Eventi aziendali", href: "/eventi-aziendali" },
  { label: "Partner", href: "/#sponsor" },
  { label: "Contatti", href: "/contatti" },
];

export const eventInfo = {
  sport: "Calcio a 5",
  // Stato attuale della prossima edizione: non ancora una data precisa.
  // Quando sarà nota, sostituire con la data esatta (es. "17 maggio 2027").
  dateLabel: "Primavera 2027",
  isPreciseDate: false, // true quando dateLabel diventa una data esatta: abilita il JSON-LD SportsEvent
  preciseIsoDate: undefined as string | undefined, // es. "2027-05-15" — da impostare insieme a isPreciseDate
  registrationDeadline: undefined as string | undefined, // [DA COMPLETARE: scadenza iscrizioni, es. "28 febbraio 2027"]
  priorityDeadline: undefined as string | undefined, // [DA COMPLETARE: entro quando le aziende delle edizioni passate hanno la precedenza]
  location: "Via Ghilarza 1, Oristano", // sede: MC Sport Oristano
};

/**
 * Numeri reali comunicati dall'organizzatore: aggiornare a ogni nuova
 * edizione. Confermati: 2 edizioni, 9 aziende, 500+ persone in totale,
 * 200+ atleti in totale tra le 2 edizioni. "Squadre coinvolte" è stata
 * tolta: il numero non è confermato per questo giro.
 */
export const impactStats = [
  { value: 2, suffix: "", label: "Edizioni disputate" },
  { value: 9, suffix: "", label: "Aziende coinvolte" },
  { value: 500, suffix: "+", label: "Persone in totale" },
  { value: 200, suffix: "+", label: "Atleti in totale" },
];

/**
 * Sezione "Il progetto" in homepage: presenta in breve cos'è Aziende in
 * Campo prima di entrare nel dettaglio delle altre sezioni. Il link in
 * fondo porta a /storia, dove la narrazione completa è già raccontata.
 */
export const projectIntro = {
  eyebrow: "Il progetto",
  title: "Non è solo calcio. È qualcosa che resta.",
  paragraphs: [
    "Aziende in Campo nasce per dare alle aziende del territorio un'occasione che normalmente non hanno: incontrarsi fuori dall'ufficio, su un campo da gioco, senza ruoli né gerarchie.",
    "Al centro ci sono le persone che ogni giorno lavorano in quelle aziende: colleghi che diventano compagni di squadra per una giornata, e un'azienda che per una volta si racconta attraverso lo sport invece che attraverso il lavoro.",
  ],
  photo: {
    src: "/images/azione-parata-diesa.jpg",
    alt: "Il portiere si tuffa in presa bassa durante una partita di Aziende in Campo",
  },
  secondaryPhoto: {
    src: "/images/azione-contrasto-palla.jpg",
    alt: "Due giocatori si contendono il pallone durante una partita di Aziende in Campo",
  },
};

export const whyParticipate = {
  eyebrow: "Perché partecipare",
  title: "Le giornate migliori non si vivono dietro una scrivania.",
  description:
    "Ci sono momenti in cui le gerarchie lasciano spazio al gioco, i colleghi diventano compagni di squadra e anche chi normalmente lavora in un altro reparto si ritrova a festeggiare lo stesso gol. Aziende in Campo nasce proprio per questo: offrire alle persone l'occasione di incontrarsi fuori dalla routine quotidiana, condividere nuove emozioni e creare ricordi che continuano anche dopo il fischio finale.",
  benefits: [
    {
      icon: "award",
      pillar: "Team building",
      title: "Una squadra, oltre il lavoro",
      description: "La maglia è la stessa per tutti. In campo non conta il ruolo in azienda, ma la voglia di giocare insieme.",
    },
    {
      icon: "coffee",
      pillar: "Networking",
      title: "Incontri che nascono naturalmente",
      description: "Tra una partita e l'altra ci si incontra, si conversa e si conoscono persone di altre realtà: lo sport diventa un'occasione di networking sul territorio.",
    },
    {
      icon: "camera",
      pillar: "Appartenenza",
      title: "I colori della propria azienda",
      description: "Si scende in campo con la maglia dell'azienda, rappresentandola con orgoglio davanti a colleghi e ad altre realtà del territorio.",
    },
    {
      icon: "sparkles",
      pillar: "Esperienza",
      title: "Una giornata diversa dal solito",
      description: "C'è chi punta alla vittoria, chi vuole divertirsi e chi non vede l'ora di vivere una giornata diversa dalla quotidianità lavorativa: qualunque sia la motivazione, c'è un posto in squadra.",
    },
  ] as const,
};

export type Testimonial = {
  quote: string;
  author: string;
  role?: string;
  company?: string;
  logo?: string;
};

/**
 * Recensioni. Quelle sotto sono anonime (fornite così dall'organizzatore) e
 * restano finché non arrivano recensioni con nome, ruolo e azienda reali.
 * "Dipendente partecipante" come author basta a segnalare l'anonimato,
 * quindi role resta vuoto per non ripetere lo stesso avviso tre volte.
 * [DA COMPLETARE: recensioni con nome, ruolo e azienda] — quando disponibili,
 * sostituire author (e aggiungere role/company/logo) con i dati reali:
 * il componente le mostra automaticamente con lo stesso layout.
 */
export const testimonials: Testimonial[] = [
  {
    quote: "È stata un'iniziativa molto bella. Mi sono divertito tantissimo e spero di ripeterla anche l'anno prossimo.",
    author: "Dipendente partecipante",
  },
  {
    quote:
      "L'unica cosa che posso dire, avendo partecipato a diverse iniziative analoghe, è che sono rimasto davvero sorpreso dalla riuscita in toto di questa giornata: pur essendo solo la prima edizione, posso solo fare i complimenti. Sono rimasto molto colpito dall'evento.",
    author: "Dipendente partecipante",
  },
  {
    quote: "Impressioni positivissime: tempi celeri, organizzazione puntuale, arbitri professionali e capaci.",
    author: "Dipendente partecipante",
  },
];

export type GalleryPhoto = {
  src: string;
  alt: string;
};

/**
 * Libreria fotografica del torneo: qui raccogliamo ogni foto disponibile
 * (azione, premiazioni, momenti di squadra), incluse quelle già usate altrove
 * nel sito — questa è la raccolta completa, i duplicati sono voluti.
 */
export const galleryPhotos: GalleryPhoto[] = [
  {
    src: "/images/azione-contrasto-ondulor-cellini.jpg",
    alt: "Contrasto per il pallone tra un giocatore Ondulor e un giocatore Cellini",
  },
  {
    src: "/images/azione-corsa-mcdonalds.jpg",
    alt: "Giocatore in corsa durante una partita di Aziende in Campo",
  },
  {
    src: "/images/azione-tiro-al-volo-ondulor.jpg",
    alt: "Un giocatore Ondulor calcia al volo davanti a un avversario Cellini",
  },
  {
    src: "/images/azione-portiere-doppia-marcatura.jpg",
    alt: "Il portiere si prepara a un tiro ravvicinato circondato da due attaccanti",
  },
  {
    src: "/images/azione-parata-diesa.jpg",
    alt: "Il portiere si tuffa in presa bassa mentre il pallone vola sopra la traversa",
  },
  {
    src: "/images/hero-calcio-a-5.jpg",
    alt: "Giocatori di calcio a 5 di Aziende in Campo si stringono la mano a fine partita",
  },
  {
    src: "/images/albo-doro-2025-fette-di-sole.jpg",
    alt: "Squadra vincitrice Fette di Sole — edizione 2025 di Aziende in Campo",
  },
  {
    src: "/images/albo-doro-2026-diesa-mcdonalds.jpg",
    alt: "Squadra vincitrice Diesa S.r.l. / McDonald's — edizione 2026 di Aziende in Campo",
  },
  {
    src: "/images/premio-2025-miglior-giocatore-sireus.jpg",
    alt: "Luca Sireus (Abbi Group) — Miglior giocatore, edizione 2025",
  },
  {
    src: "/images/premio-2025-miglior-portiere-zucca.jpg",
    alt: "Ivan Zucca (Fette di Sole) — Miglior portiere, edizione 2025",
  },
  {
    src: "/images/premio-2026-miglior-giocatore-delussu.jpg",
    alt: "Andrea Delussu (Diesa S.r.l. / McDonald's) — Miglior giocatore, edizione 2026",
  },
  {
    src: "/images/premio-2026-miglior-portiere-cossu.jpg",
    alt: "Gabriele Cossu (Consorzio UNO) — Miglior portiere, edizione 2026",
  },
  {
    src: "/images/azione-dribbling-uno-mcdonalds.jpg",
    alt: "Un giocatore Diesa/McDonald's dribbla un avversario del Consorzio UNO",
  },
  {
    src: "/images/azione-tiro-mcdonalds.jpg",
    alt: "Un giocatore Diesa/McDonald's calcia verso la porta",
  },
  {
    src: "/images/azione-portiere-ondulor.jpg",
    alt: "Portiere in azione durante una partita di Aziende in Campo",
  },
  {
    src: "/images/azione-contrasto-palla.jpg",
    alt: "Due giocatori si contendono il pallone durante una partita di Aziende in Campo",
  },
];

/**
 * "Come funziona la giornata": unisce il percorso di iscrizione e la
 * struttura della giornata (gironi + eliminazione diretta, pausa pranzo,
 * premiazione) in un unico elenco di 5 passaggi.
 */
export const howItWorksSteps = [
  {
    number: "01",
    title: "Iscrivi l'azienda",
    description: "Compili il modulo in 2 minuti, ti ricontattiamo entro 24 ore.",
  },
  {
    number: "02",
    title: "Forma la squadra",
    description: "Raccogli i colleghi e scegli chi indosserà la maglia: non servono atleti, bastano persone pronte a mettersi in gioco. Da 5 a 12 giocatori più 2 accompagnatori.",
  },
  {
    number: "03",
    title: "Fase a gironi",
    description: "Il torneo entra nel vivo: le aziende si affrontano, accumulano punti e inseguono la qualificazione alla fase finale.",
  },
  {
    number: "04",
    title: "Pausa pranzo",
    description: "La competizione lascia spazio alla convivialità: il pranzo diventa l'occasione per rilassarsi e conoscere le altre aziende.",
  },
  {
    number: "05",
    title: "Fase finale e premiazione",
    description: "Semifinali, finali e ultimi confronti: la giornata si chiude con le premiazioni, le coppe e i riconoscimenti individuali.",
  },
];

/**
 * Editorial origin story for /storia. Verbatim copy provided by the
 * organizer — do not paraphrase, shorten, or invent additional personal
 * details, names or dates beyond what's written here.
 */
export type StoryBeat =
  | { type: "lead"; text: string }
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string; highlight?: string; photo?: string }
  | { type: "pullquote"; lines: string[] };

/**
 * Fondatore del torneo: nome, foto e un breve testo in prima persona.
 * [DA COMPLETARE: nome, foto, testo del fondatore] — finché è vuoto, la
 * pagina Storia non mostra alcun blocco dedicato (il blocco è opzionale).
 */
export const founder = {
  name: undefined as string | undefined,
  photo: undefined as string | undefined,
  quote: undefined as string | undefined,
};

export const storyNarrative = {
  eyebrow: "La storia",
  title: "Tutto nasce da un'idea semplice.",
  beats: [
    {
      type: "lead",
      text: "Le aziende fanno parte della vita di un territorio. Ogni giorno creano lavoro, costruiscono relazioni e contribuiscono alla sua crescita. Eppure, al di fuori dell'attività lavorativa, non sempre hanno occasioni per incontrarsi davvero.",
    },
    {
      type: "paragraph",
      text: "Aziende in Campo nasce per creare proprio quell'occasione: riunire le realtà imprenditoriali del territorio attraverso lo sport, ma anche regalare alle aziende un vero momento di team building, trasformando una semplice giornata di calcio a 5 in un'esperienza da vivere e ricordare.",
      highlight: "ricordare",
    },
    {
      type: "pullquote",
      lines: ["Ma questa storia", "non comincia oggi."],
    },
    {
      type: "heading",
      text: "Una tradizione che torna in campo.",
    },
    {
      type: "paragraph",
      text: "Già negli anni '80, in questo territorio, alcune aziende si ritrovavano per sfidarsi in un torneo di calcio a 5: tra queste, realtà come Ondulor, Cellino, 3A e Gra-Car. Era un appuntamento diverso dal solito, capace di portare le aziende fuori dai propri ambienti di lavoro e metterle una di fronte all'altra sul campo da gioco. Con il tempo quell'esperienza si è interrotta, ma non è mai stata dimenticata.",
      highlight: "non è mai stata dimenticata",
      photo: "/images/azione-contrasto-ondulor-cellini.jpg",
    },
    {
      type: "paragraph",
      text: "Aziende in Campo nasce anche da qui: dalla volontà di recuperare quello spirito e dargli una nuova forma. Non soltanto un torneo, ma una giornata aperta alla partecipazione, alla condivisione e all'incontro tra persone e imprese.",
      highlight: "nuova forma",
    },
    {
      type: "heading",
      text: "Molto più di una partita.",
    },
    {
      type: "paragraph",
      text: "Il calcio a 5 è il punto di partenza, ma ciò che rende speciale Aziende in Campo va ben oltre il risultato: è il collega che diventa compagno di squadra, il reparto che si ritrova a tifare per la stessa maglia, le aziende che si incontrano e scoprono di avere qualcosa in comune.",
      highlight: "compagno di squadra",
      photo: "/images/azione-tiro-mcdonalds.jpg",
    },
    {
      type: "paragraph",
      text: "Perché quando arriva il fischio finale, non rimane soltanto una classifica. Rimangono le persone, le fotografie, le emozioni e i ricordi di una giornata vissuta insieme.",
      highlight: "ricordi",
    },
    {
      type: "heading",
      text: "Da Oristano, con lo sguardo oltre.",
    },
    {
      type: "paragraph",
      text: "Oristano è il luogo in cui questa storia ha ritrovato vita, non necessariamente il luogo in cui deve fermarsi: l'obiettivo è far crescere Aziende in Campo edizione dopo edizione, coinvolgendo sempre più realtà e rendendolo un appuntamento riconoscibile per il territorio.",
      highlight: "non necessariamente il luogo in cui deve fermarsi",
      photo: "/images/azione-dribbling-uno-mcdonalds.jpg",
    },
    {
      type: "paragraph",
      text: "Crediamo che lo sport possa essere un linguaggio capace di avvicinare mondi diversi, creare nuove relazioni e rafforzare il senso di appartenenza — e vogliamo che questa esperienza possa arrivare anche oltre i suoi confini, mantenendo intatto lo spirito con cui è nata.",
      highlight: "senso di appartenenza",
    },
  ] as StoryBeat[],
  closing: {
    lead: "Perché una squadra non si costruisce soltanto sul campo.",
    final: "Si costruisce insieme.",
  },
};

/**
 * Project history. Ogni voce è un fatto verificato; la terza edizione
 * (2027) legge la data da eventInfo invece di una stringa fissa, perché non
 * è ancora precisa.
 */
export const history = [
  {
    year: "2025",
    title: "Il primo fischio",
    description:
      "Otto squadre, una prima giornata al MC Sport di Oristano e un'idea che finalmente diventa realtà. Vince Fette di Sole, 3-0 in finale su Abbi Group.",
    photo: "/images/albo-doro-2025-fette-di-sole.jpg",
  },
  {
    year: "2026",
    title: "Una nuova conferma",
    description:
      "Sette squadre tornano a incontrarsi per la seconda edizione. Vince Diesa S.r.l. (McDonald's), 3-0 in finale sul Consorzio UNO.",
    photo: "/images/albo-doro-2026-diesa-mcdonalds.jpg",
  },
  {
    year: "2027",
    title: "La storia continua",
    description: "", // generata dinamicamente dal componente a partire da eventInfo.dateLabel
    isNext: true,
  },
];

/**
 * Articoli pubblicati da testate locali su Aziende in Campo. Titolo, testata,
 * data e link sono presi parola per parola dagli articoli reali forniti
 * dall'organizzatore — non aggiungere voci senza un link verificato.
 */
export const pressArticles = [
  {
    outlet: "Giornale di Oristano",
    title: "Oristano lancia \u201cAziende in Campo\u201d, torneo aziendale di calcio a 5",
    date: "24 novembre 2025",
    url: "https://www.giornaledioristano.it/lancia-aziende-campo-torneo-aziendale-calcio-oristano-24-novembre-2025/",
    excerpt:
      "A Oristano prende il via la prima edizione di Aziende in Campo: otto squadre iscritte e circa 80 giocatori in campo ai Mc Sport di via Ghilarza.",
  },
  {
    outlet: "OrNews",
    title: "\u201cAziende in Campo\u201d. Fette di Sole trionfa alla prima edizione del torneo oristanese",
    date: "1 dicembre 2025",
    url: "https://www.ornews.it/aziende-in-campo-fette-di-sole-trionfa-alla-prima-edizione-del-torneo-oristanese/",
    excerpt:
      "\u201cFette di Sole\u201d (Gruppo Cellino) si aggiudica la prima edizione di Aziende in Campo: otto squadre in gara e oltre 300 persone tra giocatori, colleghi e famiglie.",
  },
  {
    outlet: "Giornale di Oristano",
    title: "Aziende in Campo, Diesa-McDonald\u2019s vince il torneo a Oristano",
    date: "5 maggio 2026",
    url: "https://www.giornaledioristano.it/aziende-campo-diesa-mc-donald-s-vince-torneo-oristano-5-maggio-2026/",
    excerpt:
      "La seconda edizione premia Diesa S.r.l. (McDonald\u2019s), davanti al Consorzio UNO, con Ondulor e Vestis a completare il podio.",
  },
  {
    outlet: "Giornale di Oristano",
    title: "Matteo Cazzaniga lancia \u201cAziende in Campo\u201d a Oristano",
    date: "6 maggio 2026",
    url: "https://www.giornaledioristano.it/matteo-cazzaniga-lancia-aziende-campo-oristano-6-maggio-2026/",
    excerpt:
      "Il racconto di come \u00e8 nato il torneo, dall\u2019idea alla seconda edizione, nelle parole del suo ideatore.",
  },
];

export type Participant = {
  name: string;
  logo?: string; // logo reale fornito dall'organizzatore — se assente, si mostra l'iniziale
  large?: boolean; // logo mostrato più grande nella striscia loghi
};

/**
 * Realtà che hanno effettivamente preso parte alle edizioni già disputate
 * di Aziende in Campo. Nessun anno, posizione o numero di squadre: solo il
 * nome, come richiesto per la sezione "Chi è già sceso in campo".
 *
 * Fonti: giornaledioristano.it e ornews.it (edizione 2026); ornews.it
 * (edizione 2025); organizzatore (F3DN, F.C. Fustellati, Bump Bar, Banda
 * Musicale Orfeo). Verificare prima di ogni modifica — non aggiungere un
 * nome che non abbia una fonte giornalistica o una conferma diretta
 * dell'organizzazione. [DA COMPLETARE: file dei loghi per le 4 aziende
 * aggiunte — finché manca, viene mostrata l'iniziale del nome]
 */
export const participants: Participant[] = [
  { name: "Fette di Sole", logo: "/images/logos/fette-di-sole.png", large: true },
  { name: "Abbi Group", logo: "/images/logos/abbi-group.png", large: true },
  { name: "Vestis", logo: "/images/logos/vestis.png", large: true },
  { name: "Ondulor", logo: "/images/logos/ondulor.png" },
  { name: "Catte Cup", logo: "/images/logos/catte-cup.png" },
  { name: "F.lli Cellino", logo: "/images/logos/fratelli-cellino.png" },
  { name: "Simec", logo: "/images/logos/simec.png" },
  { name: "Diesa S.r.l. (McDonald's)", logo: "/images/logos/mcdonalds.webp" },
  { name: "Consorzio UNO – Università di Oristano", logo: "/images/logos/consorzio-uno.png" },
  { name: "F3DN" },
  { name: "F.C. Fustellati" },
  { name: "Bump Bar" },
  { name: "Banda Musicale Orfeo" },
];

export type HallOfFameEntry = {
  year: string;
  date?: string;
  isoDate?: string; // formato ISO 8601 (YYYY-MM-DD), per i dati strutturati
  winner: string;
  opponent?: string;
  score?: string;
  note: string;
  verified: boolean;
  photo?: string;
};

/**
 * Solo i vincitori con primo posto verificato da fonte attendibile.
 * Se un anno non è verificato, "winner" resta vuoto e "verified" è false:
 * il componente mostra "Risultato da inserire" invece di un nome.
 */
export const hallOfFame: HallOfFameEntry[] = [
  {
    year: "2025",
    date: "30 novembre 2025",
    isoDate: "2025-11-30",
    winner: "Fette di Sole",
    opponent: "Abbi Group",
    score: "3-0",
    note: "La prima squadra a scrivere il proprio nome nell'Albo d'Oro. Fette di Sole conquista la prima edizione di Aziende in Campo, superando Abbi Group nella finalissima con il risultato di 3-0.",
    verified: true, // fonte: organizzatore — confermato dall'organizzatore
    photo: "/images/albo-doro-2025-fette-di-sole.jpg",
  },
  {
    year: "2026",
    date: "3 maggio 2026",
    isoDate: "2026-05-03",
    winner: "Diesa S.r.l. / McDonald's",
    opponent: "Consorzio UNO Oristano",
    score: "3-0",
    note: "Il secondo capitolo ha un nuovo protagonista. Diesa S.r.l. / McDonald's conquista il titolo, imponendosi per 3-0 in finale contro Consorzio UNO Oristano e portando a casa il trofeo della seconda edizione.",
    verified: true, // fonte: organizzatore + oristanonoi.it
    photo: "/images/albo-doro-2026-diesa-mcdonalds.jpg",
  },
];

export type IndividualAward = {
  year: string;
  award: string;
  name: string;
  photo?: string; // PLACEHOLDER — foto in arrivo, una per premio
};

// Solo premi individuali confermati da fonte attendibile.
export const individualAwards: IndividualAward[] = [
  {
    year: "2025",
    award: "Miglior giocatore",
    name: "Luca Sireus (Abbi Group)", // fonte: ornews.it — verificare
    photo: "/images/premio-2025-miglior-giocatore-sireus.jpg",
  },
  {
    year: "2025",
    award: "Miglior portiere",
    name: "Ivan Zucca (Fette di Sole)",
    photo: "/images/premio-2025-miglior-portiere-zucca.jpg",
  },
  {
    year: "2026",
    award: "Miglior giocatore",
    name: "Andrea Delussu (Diesa S.r.l. / McDonald's)", // fonte: oristanonoi.it
    photo: "/images/premio-2026-miglior-giocatore-delussu.jpg",
  },
  {
    year: "2026",
    award: "Miglior portiere",
    name: "Gabriele Cossu (Consorzio UNO)", // fonte: oristanonoi.it
    photo: "/images/premio-2026-miglior-portiere-cossu.jpg",
  },
];

export const hallOfFameCta = {
  title: "Il prossimo capitolo aspetta la tua squadra.",
  description: "Ogni edizione porta nuovi protagonisti. La prossima potrebbe essere quella della tua azienda. Il trofeo è pronto, la storia continua.",
};

export const individualAwardsHeading = {
  title: "Anche i singoli lasciano il segno.",
  description: "Vincere è una questione di squadra, ma ogni edizione regala anche prestazioni individuali che meritano un riconoscimento.",
};

export type SponsorTier = "main" | "gold" | "partner";

export type Sponsor = {
  name: string;
  tier: SponsorTier;
  logo?: string;
};

// Nessuno sponsor confermato al momento: la sezione pubblica mostra solo l'invito a diventare partner.
export const sponsors: Sponsor[] = [];

/**
 * Numeri usati nella sezione Sponsor per vendere la partnership.
 * attendees/companies confermati (500+ persone in totale, 9 aziende).
 * postViews/postViewsLabel sono opzionali: finché sono assenti, quella
 * terza statistica non compare (in attesa di decidere quale altro dato
 * mostrare al posto delle "visualizzazioni sul post").
 */
export const sponsorNumbers = {
  attendees: "500+",
  attendeesLabel: "persone in totale",
  postViews: undefined as string | undefined,
  postViewsLabel: undefined as string | undefined,
  companies: "9",
  companiesLabel: "aziende del territorio",
};

export type SponsorTierPlan = {
  name: string;
  price?: string; // es. "Da 300 € + IVA" — se assente, il prezzo non viene mostrato
  tagline?: string; // breve racconto del livello, mostrato sopra l'elenco vantaggi
  benefits: string[]; // se vuoto, la card invita a contattare per i dettagli
};

/**
 * Livelli di partnership, forniti dall'organizzatore. Ogni livello include
 * tutti i vantaggi del livello sotto, più i propri (quando un vantaggio
 * viene esplicitamente potenziato da un livello all'altro — es. il logo
 * sull'Interview Wall o sul sito che diventa "in posizione privilegiata",
 * o il post dedicato sostituito dal video — l'elenco riporta solo la
 * versione aggiornata, per non ripetere lo stesso vantaggio due volte).
 */
export const sponsorTiers: SponsorTierPlan[] = [
  {
    name: "Partner Bronzo",
    price: "150 €",
    tagline: "Una prima opportunità per far conoscere il proprio marchio e sostenere concretamente l'iniziativa.",
    benefits: [
      "Ringraziamento ufficiale come sponsor",
      "Banner pubblicitario personale sul campo",
      "Logo nella sezione sponsor a rotazione sul sito",
      "Post social collettivo di ringraziamento",
    ],
  },
  {
    name: "Partner Argento",
    price: "300 €",
    tagline: "Per le aziende che vogliono dare maggiore visibilità al proprio marchio e una presenza più riconoscibile durante l'evento.",
    benefits: [
      "Ringraziamento ufficiale come sponsor",
      "Banner pubblicitario personale sul campo",
      "Logo nella sezione sponsor a rotazione sul sito",
      "Post social collettivo di ringraziamento",
      "Post social dedicato allo sponsor",
      "Logo sull'Interview Wall",
      "Possibilità di distribuire materiale promozionale durante l'evento",
      "Logo a rotazione nelle stories e/o nelle grafiche dei post social",
    ],
  },
  {
    name: "Partner Oro",
    price: "600 €",
    tagline: "La partnership pensata per chi vuole essere protagonista dell'iniziativa e associare il proprio marchio ad Aziende in Campo in maniera distintiva.",
    benefits: [
      "Ringraziamento ufficiale come sponsor",
      "Banner pubblicitario personale sul campo",
      "Logo in posizione privilegiata sul sito",
      "Post social collettivo di ringraziamento",
      "Logo in posizione privilegiata sull'Interview Wall",
      "Possibilità di distribuire materiale promozionale durante l'evento",
      "Logo a rotazione nelle stories e/o nelle grafiche dei post social",
      "Video dedicato allo sponsor sui canali social, al posto del post dedicato",
      "Possibilità di associare il proprio nome a un premio speciale dell'evento",
      "Esclusività merceologica",
      "Presentazione come Gold Partner ufficiale di Aziende in Campo",
    ],
  },
];

export const mediaKitUrl: string | undefined = undefined; // [DA COMPLETARE: link PDF media kit, se disponibile]

/**
 * Sezione "Per le aziende" / eventi personalizzati: Aziende in Campo può
 * organizzare anche giornate sportive dedicate a una singola azienda, non
 * solo il torneo multi-azienda. Nessun prezzo o dettaglio organizzativo
 * specifico: il form di contatto raccoglie le richieste caso per caso.
 */
export const customEvents = {
  eyebrow: "Per le aziende",
  title: "Il tuo prossimo evento aziendale, a modo tuo.",
  description:
    "Progettiamo esperienze aziendali su misura per coinvolgere dipendenti, collaboratori, clienti e partner: non solo tornei sportivi, ma anche giornate di team building, networking e momenti di incontro, costruiti in base agli obiettivi, al numero di partecipanti e alle esigenze dell'azienda.",
  photo: {
    src: "/images/azione-portiere-doppia-marcatura.jpg",
    alt: "Il portiere affronta un attacco con due giocatori durante una partita di Aziende in Campo",
  },
};

/**
 * Le tre aree in cui si può declinare un evento aziendale su misura,
 * mostrate nella pagina dedicata /eventi-aziendali. Restano descrizioni
 * generiche dell'offerta (non promettono format specifici già realizzati
 * che non abbiamo documentato).
 */
export const customEventFormats = [
  {
    title: "Tornei aziendali",
    description:
      "Lo stesso format di Aziende in Campo — squadre, gironi e fase finale — organizzato in esclusiva per la tua azienda, in una giornata dedicata.",
  },
  {
    title: "Giornate sportive e team building",
    description:
      "Un'attività sportiva pensata per far lavorare la squadra fuori dall'ufficio, costruita sugli obiettivi di team building della tua azienda.",
  },
  {
    title: "Eventi personalizzati",
    description:
      "Un'esperienza su misura per dipendenti, clienti o partner: ci confrontiamo con te per costruirla insieme, dal numero di partecipanti al tipo di attività.",
  },
];

/**
 * Cosa include l'iscrizione. [DA COMPLETARE: confermare o modificare le
 * voci] — elenco indicativo da verificare con l'organizzatore prima della
 * pubblicazione. Il pranzo NON è incluso di default: varia in base al
 * pacchetto scelto, quindi non va elencato qui finché non si decide come
 * mostrarlo. price è opzionale: se assente non viene mostrato alcun prezzo.
 */
export const registrationIncludes = {
  items: [
    "Torneo completo: fase a gironi e fase finale",
    "Squadra fino a 12 giocatori + 2 accompagnatori",
    "Arbitri per tutte le partite",
    "Copertura assicurativa",
    "Foto e video della giornata, pronti per i canali aziendali",
    "Premiazione: coppe per le squadre e premi individuali",
  ],
  price: undefined as string | undefined, // [DA COMPLETARE: es. "180 € + IVA a squadra"]
};

export const closingCta = {
  title: "La prossima squadra potrebbe essere la tua.",
  description: "Bastano una maglia e la voglia di scendere in campo: al resto pensiamo noi.",
  cta: "Porta la tua azienda in campo",
};

export const faqCategories = [
  "Partecipazione e squadra",
  "Iscrizione, costi e partnership",
  "Il giorno dell'evento",
] as const;

export const faqItems = [
  {
    category: "Partecipazione e squadra",
    question: "Chi può partecipare?",
    answer:
      "Qualsiasi attività, di qualsiasi dimensione e settore: grandi aziende, ma anche bar, ristoranti, parrucchieri, negozi, studi professionali. Non serve un settore specifico, solo la voglia di scendere in campo. Se la tua attività è piccola e da sola non riesce a formare una squadra, puoi unirti a un'altra realtà del territorio e iscrivervi insieme.",
  },
  {
    category: "Partecipazione e squadra",
    question: "Chi può giocare nella squadra?",
    answer:
      "La squadra può essere composta dai dipendenti dell'azienda. Sono ammessi fino a due giocatori non dipendenti, purché strettamente legati alla realtà aziendale (ad esempio clienti abituali, parenti, partner): di questi due, al massimo uno alla volta può essere in campo.",
  },
  {
    category: "Partecipazione e squadra",
    question: "Quante persone servono per formare una squadra?",
    answer:
      "Ogni squadra è formata da un minimo di 5 a un massimo di 12 giocatori, più 2 accompagnatori/allenatori.",
  },
  {
    category: "Partecipazione e squadra",
    question: "È necessario essere sportivi?",
    answer:
      "No. Aziende in Campo è pensato per il divertimento e il networking prima ancora che per la competizione agonistica: contano squadra e spirito di gruppo.",
  },
  {
    category: "Partecipazione e squadra",
    question: "C'è un'età minima o massima per partecipare?",
    answer:
      "L'età minima per giocare è 16 anni; non c'è un'età massima — abbiamo avuto in campo giocatori anche di 60 anni. Chiediamo solo di scendere in campo con un certificato medico o comunque in buone condizioni di salute, senza patologie gravi.",
  },
  {
    category: "Partecipazione e squadra",
    question: "Possono partecipare anche i colleghi che non giocano?",
    answer:
      "Sì: l'evento è pensato anche per colleghi, accompagnatori e famiglie, che possono vivere la giornata insieme alla squadra, tifando e condividendo il team building e il networking.",
  },
  {
    category: "Iscrizione, costi e partnership",
    question: "Entro quando bisogna iscriversi?",
    answer:
      `Le iscrizioni si chiudono${eventInfo.registrationDeadline ? ` il ${eventInfo.registrationDeadline}` : ""}, oppure al raggiungimento del numero massimo di squadre disponibili. Le aziende delle edizioni passate hanno la precedenza` +
      (eventInfo.priorityDeadline ? ` fino al ${eventInfo.priorityDeadline}.` : "."),
  },
  {
    category: "Iscrizione, costi e partnership",
    question: "Emettete fattura?",
    answer: "Sì, emettiamo regolare fattura all'azienda.",
  },
  {
    category: "Iscrizione, costi e partnership",
    question: "Un'azienda può iscrivere più di una squadra?",
    answer:
      "Sì: alcune aziende hanno già partecipato con più squadre. Se vuoi iscriverne più di una, indicalo nel campo note del form di iscrizione.",
  },
  {
    category: "Iscrizione, costi e partnership",
    question: "Possiamo organizzare un'edizione dedicata alla nostra azienda?",
    answer:
      "Sì: puoi parlare direttamente con gli organizzatori per costruire un team building completamente dedicato alla tua azienda.",
  },
  {
    category: "Iscrizione, costi e partnership",
    question: "Come posso diventare sponsor?",
    answer:
      "Scrivici tramite la sezione Contatti o clicca su \"Diventa partner\": ti risponderemo per illustrarti le opportunità di partnership disponibili.",
  },
  {
    category: "Il giorno dell'evento",
    question: "C'è un'assicurazione?",
    answer: "Sì, tutti i partecipanti sono coperti da assicurazione per la durata dell'evento.",
  },
  {
    category: "Il giorno dell'evento",
    question: "Dove si svolge l'evento?",
    answer:
      "Il torneo si svolge in via Ghilarza 1 a Oristano, presso il centro sportivo MC Sport.",
  },
  {
    category: "Il giorno dell'evento",
    question: "L'evento si svolge anche in caso di maltempo?",
    answer:
      "In caso di maltempo verrà individuata un'altra data, comunicata a tutte le squadre iscritte.",
  },
  {
    category: "Il giorno dell'evento",
    question: "Ci sono premi?",
    answer:
      "Sì: alla squadra vincitrice e ai migliori giocatori vengono assegnati riconoscimenti a fine giornata, come nell'Albo d'Oro delle edizioni passate.",
  },
];

export const footerLinks = {
  columns: [
    {
      title: "Naviga",
      links: [
        { label: "Home", href: "/#home" },
        { label: "La nostra storia", href: "/storia" },
        { label: "Albo d'oro", href: "/albo-doro" },
        { label: "Come funziona", href: "/#come-funziona" },
        { label: "Eventi aziendali", href: "/eventi-aziendali" },
        { label: "Sponsor", href: "/#sponsor" },
        { label: "FAQ", href: "/#faq" },
        { label: "Iscrizioni", href: "/#iscrizione" },
      ],
    },
    {
      title: "Informazioni",
      links: [
        { label: "Contatti", href: "/contatti" },
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Cookie Policy", href: "/cookie-policy" },
      ],
    },
  ],
};

/**
 * Placeholder shape for the future admin dashboard nav (see /app/admin).
 * Not authenticated yet — this only documents the intended information
 * architecture so the real implementation can slot in later.
 */
export const adminNavSections = [
  { label: "Overview", href: "/admin" },
  { label: "Aziende", href: "/admin/aziende" },
  { label: "Partecipanti", href: "/admin/partecipanti" },
  { label: "Squadre", href: "/admin/squadre" },
  { label: "Partite", href: "/admin/partite" },
  { label: "Risultati", href: "/admin/risultati" },
  { label: "Albo d'oro", href: "/admin/albo-doro" },
  { label: "Sponsor", href: "/admin/sponsor" },
  { label: "Iscrizioni", href: "/admin/iscrizioni" },
  { label: "Comunicazioni", href: "/admin/comunicazioni" },
];
