import type { LocaleData } from './types';

export const de: LocaleData = {
  langName: 'Deutsch',
  seo: {
    title: 'BeardCue — Bart, Schnurrbart & Frisur nach Gesichtsform | Männer-Grooming',
    description:
      'Finde den besten Bart, Schnurrbart und Haarschnitt für deine Gesichtsform, Haarstruktur und Bartdichte. Statisches SVG-Schema, Pflegetipps und WhatsApp-Style-Challenge.',
    keywords:
      'bart schnurrbart frisur gesichtsform männer ratgeber, bester haarschnitt und bart gesichtsform, bart kontur halslinie tipps, whatsapp style vergleich',
    howToName: 'So passen Bart, Schnurrbart und Haarschnitt zu deiner Gesichtsform',
    howToDescription:
      'Bestimme Gesichtsproportionen, stimme Bartdichte und Haartyp ab, wende Pflegeregeln an und teile per WhatsApp.',
    howToSteps: [
      {
        name: 'Gesichtsform bestimmen',
        text: 'Wähle Oval, Rund, Eckig, Länglich, Diamant oder Herz anhand von Stirn, Wangenknochen und Kieferlinie.',
      },
      {
        name: 'Haartyp und Bartdichte wählen',
        text: 'Kombiniere glattes, welliges, lockiges oder feines Haar mit Vollbart, Dreitagebart, Schnurrbart/Kinnbart oder glatter Rasur.',
      },
      {
        name: 'SVG-Proportionen und Pflegeregeln prüfen',
        text: 'Prüfe Deckhaarvolumen, Seiten-Fade, Zwei-Finger-Halslinie über dem Kehlkopf, Augenbrauen und Hautpflege.',
      },
      {
        name: 'Per WhatsApp teilen oder herausfordern',
        text: 'Erzeuge einen #c=-Link ohne Foto-Upload zum direkten Vergleich mit Freunden oder dem Barber.',
      },
    ],
    faqs: [
      {
        q: 'Welcher Bart und Haarschnitt passt zu meiner Gesichtsform?',
        a: 'Proportionen ausgleichen: Runde Gesichter profitieren von Höhe am Oberkopf und markanten Kanten; längliche Gesichter brauchen moderate Seitenfülle; Diamant- und Herzformen gewinnen durch Kinn- und Kiefervolumen.',
      },
      {
        q: 'Wo sitzt die optimale Bart-Halslinie?',
        a: 'Lege zwei Finger über den Kehlkopf und ziehe eine weiche U-Kurve zu den Ohrläppchen. Alles darunter sauber rasieren.',
      },
      {
        q: 'Lädt BeardCue Fotos hoch oder nutzt kostenpflichtige KI-APIs?',
        a: 'Nein. Alles läuft zu 100 % deterministisch lokal im Browser mit SVG-Grafik, localStorage und #c=-URL-Codierung.',
      },
      {
        q: 'Wie funktioniert die WhatsApp-Style-Challenge?',
        a: 'Beim Teilen wird dein Profil inklusive Harmonie-Index direkt im #c=-Link gespeichert, sodass Empfänger sofort vergleichen können.',
      },
    ],
  },
  nav: {
    studio: 'Studio',
    grooming: 'Pflege-Regeln',
    saved: 'Gespeichert',
    guide: 'Ratgeber',
    printCard: 'Drucken',
  },
  hero: {
    kicker: 'Gesichtsproportionen & Männer-Grooming',
    title: 'Finde den perfekten Bart, Schnurrbart und Haarschnitt für dein Gesicht',
    subtitle:
      'Wähle Gesichtsform, Haarstruktur und Bartdichte für eine präzise SVG-Proportionsansicht, abgestimmte Pflege-Tipps und direkte WhatsApp-Vergleiche.',
    clientSideBadge: '100 % lokal im Browser · Kein Foto-Upload · WhatsApp-Link im URL-Hash',
  },
  controls: {
    faceShapeLabel: 'Gesichtsform',
    hairTypeLabel: 'Haartyp',
    densityLabel: 'Bartdichte',
    focusLabel: 'Stil-Fokus',
    resetDefaults: 'Zurücksetzen',
    toggleGrid: 'Hilfslinien',
    gridOn: 'Linien an',
    gridOff: 'Linien aus',
  },
  faceShapes: {
    oval: {
      label: 'Oval',
      trait: 'Ausgewogene Länge und weiche Kieferlinie',
      avoidTip: 'Vermeide extrem hohe Pompadours zusammen mit sehr langen Kinnbärten.',
    },
    round: {
      label: 'Rund',
      trait: 'Volle Wangen und ähnliche Breite wie Länge',
      avoidTip: 'Vermeide buschige Bartseiten und gerade Ponys, die das Gesicht verbreitern.',
    },
    square: {
      label: 'Eckig',
      trait: 'Markanter Kiefer und breite Stirn',
      avoidTip: 'Vermeide klobige Bartseiten, die deine natürliche Knochenstruktur verdecken.',
    },
    oblong: {
      label: 'Länglich',
      trait: 'Deutlich länger als breit mit schmalen Schläfen',
      avoidTip: 'Vermeide viel Deckhaarhöhe kombiniert mit langen Spitzbärten.',
    },
    diamond: {
      label: 'Diamant',
      trait: 'Betonte Wangenknochen bei schmaler Stirn und spitzem Kinn',
      avoidTip: 'Vermeide hohe Skin-Fades mit glatt rasiertem Kinn.',
    },
    heart: {
      label: 'Herz',
      trait: 'Breitere Stirn und schmal zulaufendes Kinn',
      avoidTip: 'Vermeide maximales Deckhaarvolumen bei völlig glatten Wangen.',
    },
  },
  hairTypes: {
    straight: 'Glatt',
    wavy: 'Wellig',
    curly: 'Lockig',
    fine: 'Fein',
  },
  densities: {
    full_beard: 'Vollbart',
    stubble: 'Dreitagebart',
    mustache_goatee: 'Schnurrbart / Kinnbart',
    clean_shaven: 'Glatt rasiert',
  },
  focuses: {
    balanced_classic: 'Klassisch ausgewogen',
    sharpen_jawline: 'Kiefer definieren',
    add_height: 'Mehr Höhe',
    low_maintenance: 'Pflegeleicht',
  },
  metrics: {
    harmonyIndex: 'Harmonie-Index',
    proportionBalance: 'Proportions-Balance',
    dailyRoutine: 'Tägliche Routine',
    trimCadence: 'Trimmen alle',
    minutesUnit: 'Min.',
    daysUnit: 'Tage',
    guardLabel: 'Aufsatz',
    topPick: 'Top-Treffer',
    selected: 'Aktiv',
    selectStyle: 'Wählen',
  },
  svg: {
    title: 'Proportionsschema & Pflegezonen',
    forehead: 'Stirn',
    cheekbones: 'Wangenknochen',
    jawline: 'Kieferlinie',
    neckline: 'Halslinie (2 Finger)',
    cheekline: 'Wangenlinie',
    topVolume: 'Deckhaar-Volumen',
    sideTaper: 'Seiten-Taper',
  },
  sections: {
    beardsTitle: 'Empfohlene Bartstile',
    mustachesTitle: 'Schnurrbart-Stile',
    hairstylesTitle: 'Empfohlene Haarschnitte',
    highlightsLabel: 'Betont',
    balancesLabel: 'Gleicht aus',
    avoidLabel: 'Vermeiden',
    groomingTitle: 'Abgestimmte Männerpflege-Regeln',
    groomingSubtitle: 'Hals- und Wangenkontur, Koteletten, natürliche Brauen, Haut-/Bartpflege und Taktung.',
    necklineTitle: 'Halslinie',
    cheeklineTitle: 'Wangenlinie',
    sideburnsTitle: 'Koteletten & Fade',
    eyebrowsTitle: 'Natürliche Augenbrauen',
    skinBeardTitle: 'Haut- & Bartpflege',
    avoidProfileTitle: 'Proportions-Hinweis',
  },
  beards: {
    boxed_beard: {
      name: 'Kurzer Boxed Beard',
      highlights: 'Klare Kinnkontur und definierte Kieferwinkel',
      balances: 'Verleiht schmalen Kinnpartien Substanz und rahmt Wangen sauber ein',
      avoid: 'Zu hoch wachsende Wangenkonturen oder unsaubere Halsbereiche',
    },
    short_stubble: {
      name: 'Dreitagebart (Stubble)',
      highlights: 'Natürliche Knochenstruktur und klarer Kieferschatten',
      balances: 'Nimmt breiten oder sehr eckigen Gesichtern Härte ohne Volumen aufzutragen',
      avoid: 'Halskontur länger als 3 Tage ungepflegt lassen',
    },
    corporate_tapered: {
      name: 'Gepflegter Business-Bart',
      highlights: 'Volle Kinnpartie mit sauberem Übergang an den Schläfen',
      balances: 'Stärkt das untere Gesichtsdrittel bei Herz- und Diamantformen',
      avoid: 'Dicke Koteletten direkt vor den Ohren',
    },
    extended_goatee: {
      name: 'Verlängerter Kinnbart',
      highlights: 'Betontes Kinn und gestreckte Vertikale',
      balances: 'Verschlankt runde Wangen bei sauberer Unterkante',
      avoid: 'Zu dünne oder unsymmetrische Kieferlinien',
    },
    anchor_beard: {
      name: 'Ankerbart',
      highlights: 'Präzises Kinn und markanter Oberlippenrahmen',
      balances: 'Zieht den Blick vertikal bei runden Proportionen',
      avoid: 'Ungenau rasierte Kanten ohne regelmäßige Detailpflege',
    },
    clean_jawline: {
      name: 'Glatt rasierter Kiefer',
      highlights: 'Freie Gesichtszüge und makelloser Hemdkragen-Look',
      balances: 'Lenkt den Fokus auf Haarschnitt und gepflegtes Hautbild',
      avoid: 'Trockenrasur ohne beruhigenden Balsam am Hals',
    },
  },
  mustaches: {
    classic_chevron: {
      name: 'Klassischer Chevron',
      highlights: 'Kräftige Oberlippen-Balance und zeitloser Charakter',
      balances: 'Unterbricht lange Vertikalen bei länglichen Gesichtern',
      avoid: 'Ungleichmäßig über die Lippenkante hängende Haare',
    },
    sculpted_natural: {
      name: 'Natürlicher getrimmter Schnurrbart',
      highlights: 'Saubere Mundrahmung im Einklang mit Bart oder Stubble',
      balances: 'Funktioniert harmonisch bei Eckig, Oval und Diamant',
      avoid: 'Zu kurzes Ausdünnen direkt unter dem Nasensteg',
    },
    short_beardstache: {
      name: 'Kurzer Beardstache',
      highlights: 'Kontrast aus vollerem Schnurrbart und kürzerem Stoppelbart',
      balances: 'Zieht die Aufmerksamkeit Richtung Augen und Wangenknochen',
      avoid: 'Gleiche Schnittlänge überall, wodurch der Kontrast verschwindet',
    },
    subtle_handlebar: {
      name: 'Dezenter Zwirbelbart',
      highlights: 'Charakterstarker Rahmen mit leicht geformten Spitzen',
      balances: 'Bringt horizontale Breite in schmale Kinnpartien',
      avoid: 'Übermäßig harte Wachsspitzen im Alltag',
    },
    clean_lip: {
      name: 'Glatte Oberlippe',
      highlights: 'Minimalistischer Ausdruck ohne Oberlippen-Styling',
      balances: 'Passt ideal zu frischen Fades und glatter Pflege',
      avoid: 'Fehlende Feuchtigkeit nach der Rasur',
    },
  },
  hairstyles: {
    textured_crop_fade: {
      name: 'Textured Crop mit Mid Fade',
      highlights: 'Matte Struktur oben und saubere Schläfen',
      balances: 'Rahmt Stirnpartien bei Eckig, Oval und Diamant sauber ein',
      avoid: 'Nasse Gele, die feines oder lockiges Haar verkleben',
    },
    classic_side_part: {
      name: 'Klassischer Seitenscheitel mit Taper',
      highlights: 'Elegante diagonale Symmetrie und natürlicher Fall',
      balances: 'Mildert vertikale Länge bei länglichen Gesichtern',
      avoid: 'Breit ausrasierte Scheitellinien',
    },
    volume_quiff_taper: {
      name: 'Strukturierter Quiff & Taper',
      highlights: 'Höhe am Haaransatz bei schlanken Seiten',
      balances: 'Streckt runde und kompakte Gesichter optisch',
      avoid: 'Zu viel Seitenfülle über den Ohren',
    },
    brushed_crew_cut: {
      name: 'Hochgekämmter Crew Cut',
      highlights: 'Sportliche Kontur mit leichtem Front-Lift',
      balances: 'Ideal für feines Haar und unkomplizierte Routine',
      avoid: 'Seiten über 9 mm herauswachsen lassen',
    },
    medium_wavy_flow: {
      name: 'Mittellanger Stufenschnitt (Flow)',
      highlights: 'Natürliche Wellenbewegung und weiche Schläfen',
      balances: 'Mildert markante Diamant-Wangenknochen und lange Profile',
      avoid: 'Verzicht auf leichte matte Styling-Creme gegen Frizz',
    },
    sharp_buzz_lineup: {
      name: 'Präziser Buzz Cut & Taper',
      highlights: 'Kieferwinkel, Brauen und klare Gesichtssymmetrie',
      balances: 'Stark in Kombination mit Dreitagebart bei eckigen und ovalen Typen',
      avoid: 'Konturen länger als 10 Tage nicht nachziehen',
    },
  },
  protocolRules: {
    neckline: {
      two_finger_sharp: 'Zwei Finger über dem Kehlkopf ansetzen, sauberes U zu den Ohrläppchen ziehen und darunter rasieren.',
      natural_gradual: 'Basislinie zwei Finger über dem Kehlkopf setzen und den unteren Zentimeter weich auslaufen lassen.',
      clean_under_jaw: 'Erst mit dem Strich rasieren, kühl abspülen und alkoholfreien Balsam auftragen.',
    },
    cheekline: {
      crisp_diagonal: 'Klare Diagonale vom Ohransatz Richtung Schnurrbartwinkel ziehen, um Wangen zu schärfen.',
      natural_high: 'Wangenlinie etwas höher und natürlich belassen, um schmale Wangen optisch zu füllen.',
      soft_blended: 'Nur einzelne Ausreißer auf den oberen Wangen entfernen.',
      clean_cheek: 'Wangen täglich mild reinigen und mit matter SPF-Pflege schützen.',
    },
    sideburns: {
      mid_taper_blend: 'Koteletten auf Ohrhöhe mit 3 mm nahtlos in den Haarschnitt überführen.',
      high_skin_taper: 'Schläfen kurz halten (1,5–3 mm), damit die obere Gesichtsbreite schlank bleibt.',
      classic_temple_trim: 'An den Schläfen etwas mehr Scherenlänge belassen, um Länge auszugleichen.',
    },
    eyebrows: {
      natural_center_clean: 'Nur vereinzelte Härchen zwischen den Brauen entfernen; natürliche Form bewahren.',
      structured_arch_trim: 'Lange Brauenhaare mit 5-mm-Aufsatz kürzen und die Nasenwurzel sauber halten.',
    },
    skinCare: {
      oil_balm_spf: 'Bart 3×/Woche mild waschen, 3–4 Tropfen Bartöl einmassieren, mit Balsam formen und SPF 30+ nutzen.',
      exfoliate_hydrate_spf: '2×/Woche sanft peelen gegen eingewachsene Haare und täglich leichte SPF-Feuchtigkeit auftragen.',
      matte_gel_spf: 'Morgens und abends mild reinigen, nach der Rasur beruhigen und mit mattem SPF 30+ schützen.',
    },
  },
  share: {
    cardTitle: 'Per WhatsApp teilen oder herausfordern',
    yourNamePlaceholder: 'Dein Name (optional)',
    shareWhatsApp: 'Auf WhatsApp teilen',
    copyLink: 'Link kopieren',
    copied: 'Link kopiert',
    printSheet: 'Style-Blatt drucken',
    whatsAppTemplate:
      'Mein BeardCue-Profil ({face} Gesicht · {harmony}% Harmonie): {beard}, {mustache} & {haircut}. Vergleiche deines: {url}',
    challengeBannerTitle: 'Eingehende Style-Challenge',
    challengeFrom: 'Von',
    challengeTheirScore: 'Deren Harmonie',
    challengeYourScore: 'Deine Harmonie',
    compareSideBySide: 'Direkt vergleichen',
    hideComparison: 'Vergleich ausblenden',
    respondWhatsApp: 'Per WhatsApp antworten',
    respondTemplate:
      'BeardCue-Challenge angenommen! Mein {face}-Setup erreicht {harmony}% gegen deine {theirScore}%. Vergleich ansehen: {url}',
    dismissChallenge: 'Schließen',
    saveChallengeRecord: 'Im Verlauf sichern',
    profileColumn: 'Merkmal',
    challengerColumn: 'Empfangenes Profil',
    youColumn: 'Dein aktuelles Profil',
  },
  saved: {
    title: 'Gespeicherte Profile, Notizen & JSON-Backup',
    subtitle: 'Lokal im Browser (localStorage) gespeichert. Jederzeit als JSON exportieren oder importieren.',
    profileLabelPlaceholder: 'Profilname (z. B. Sommer-Taper)',
    notesPlaceholder: 'Notizen für den Barber (Aufsätze, Halslinie, matte Paste)...',
    saveCurrent: 'Profil speichern',
    exportJson: 'JSON exportieren',
    importJson: 'JSON importieren',
    importSuccess: 'JSON-Backup erfolgreich importiert.',
    importError: 'Ungültiges JSON-Dateiformat.',
    emptySaved: 'Noch keine Profile gespeichert.',
    loadProfile: 'Laden',
    deleteProfile: 'Löschen',
    challengeHistoryTitle: 'Challenge-Verlauf',
    emptyChallenges: 'Öffne einen geteilten #c=-Link, um Vergleiche hier zu sichern.',
  },
  affiliate: {
    title: 'Empfohlenes Pflege-Toolkit',
    subtitle: 'Passende Tools für deine Routine. Direkte Suche auf Amazon.es.',
    disclosure:
      'Affiliate-Hinweis: Als Amazon-Partner (Tag: bastelar-21) verdient BeardCue an qualifizierten Verkäufen über Amazon.es-Links ohne Mehrkosten für dich.',
    products: {
      precision_trimmer: {
        title: 'Präzisions-Barttrimmer',
        benefit: '0,5-mm-Abstufung für saubere Hals-, Wangen- und Stoppelkonturen.',
        cta: 'Auf Amazon.es ansehen',
      },
      beard_oil_balm: {
        title: 'Feuchtigkeits-Bartöl & Bartbalsam',
        benefit: 'Macht kräftiges Barthaar geschmeidig und pflegt die Haut darunter.',
        cta: 'Auf Amazon.es ansehen',
      },
      boar_brush_comb: {
        title: 'Wildschweinborsten-Bürste & Holzkamm',
        benefit: 'Verteilt Pflegeöl gleichmäßig und richtet die Wuchsrichtung aus.',
        cta: 'Auf Amazon.es ansehen',
      },
      matte_hair_clay: {
        title: 'Matte Styling-Tonerde / Paste',
        benefit: 'Gibt trockenes Volumen und Struktur ohne fettigen Glanz.',
        cta: 'Auf Amazon.es ansehen',
      },
      facial_cleanser_spf: {
        title: 'Männer-Gesichtsreiniger & SPF-Pflege',
        benefit: 'Reinigt porenfrei und schützt rasierte sowie Stoppelhaut täglich.',
        cta: 'Auf Amazon.es ansehen',
      },
    },
  },
  ads: {
    label: 'Anzeige',
  },
  editorial: {
    title: 'Kompletter Leitfaden für Gesichtsform, Bart, Schnurrbart und Frisur',
    intro:
      'Die richtige Kombination aus Bart, Schnurrbart und Haarschnitt gleicht Breite, vertikale Länge und Kieferwinkel harmonisch aus.',
    sections: [
      {
        heading: '1. Gesichtsform erkennen und Proportionen ausbalancieren',
        body: 'Vergleiche Stirnbreite, Wangenknochen, Kiefer und Gesichtslänge. Ovale Gesichter sind von Natur aus ausgewogen; runde profitieren von Höhe am Oberkopf und schrägen Wangenlinien; eckige wirken mit kurzem Dreitagebart stark; längliche gewinnen durch seitliche Balance; Diamant- und Herzformen profitieren von mehr Bartfülle am Kinn.',
      },
      {
        heading: '2. Abstimmung auf Haartyp und Bartdichte',
        body: 'Glattes und feines Haar gewinnt durch Textured Crops und matte Tonerde an Volumen. Welliges und lockiges Haar harmoniert mit mittleren Fades und gestuftem Flow. Bei lichten Wangen sind Kinnbart oder Beardstache ideal.',
      },
      {
        heading: '3. Verknüpfte Pflegeregeln für Hals, Brauen und Haut',
        body: 'Halte zwei Finger Abstand über dem Kehlkopf für die Halslinie, lasse Koteletten weich in den Fade übergehen, zupfe nur einzelne Härchen zwischen den Brauen und nutze Bartöl sowie täglichen SPF-Schutz.',
      },
      {
        heading: '4. Per WhatsApp teilen ohne Foto-Upload',
        body: 'Alle BeardCue-Auswahlen werden direkt im #c=-Link codiert. So kannst du Ergebnisse privat an Freunde oder deinen Barber senden.',
      },
    ],
    faqTitle: 'Häufige Fragen',
    transparencyNotice:
      '100 % clientseitiger Männer-Style- und Grooming-Ratgeber mit teilbaren WhatsApp-Links. Es werden keine Fotos hochgeladen, Links werden ohne Backend in der URL codiert und gespeicherte Profile laufen lokal ohne KI-API-Aufrufe.',
    footerCopy: 'BeardCue · Statischer Ratgeber für Männer-Grooming & Gesichtsproportionen',
  },
};
