import type { LocaleData } from './types';

export const en: LocaleData = {
  langName: 'English',
  seo: {
    title: "BeardCue — Beard, Mustache & Hairstyle Face Shape Guide & Men's Grooming",
    description:
      "Discover the best beard, mustache, and haircut for your face shape, hair type, and facial hair density. Interactive SVG proportion guide, linked grooming tips, and WhatsApp style challenges.",
    keywords:
      'beard mustache hairstyle face shape men grooming guide, best beard and haircut for face shape whatsapp share, men face shape style guide, beard neckline cheekline rules',
    howToName: 'How to match beard, mustache, and haircut to your face shape',
    howToDescription:
      'Analyze facial geometry, match beard and haircut proportions, apply linked grooming rules, and share via WhatsApp.',
    howToSteps: [
      {
        name: 'Identify your face shape',
        text: 'Select Oval, Round, Square, Oblong, Diamond, or Heart based on forehead, cheekbone, and jaw proportions.',
      },
      {
        name: 'Set hair type and facial hair density',
        text: 'Choose straight, wavy, curly, or fine hair and full beard, stubble, mustache/goatee, or clean shaven.',
      },
      {
        name: 'Review SVG proportion guides and grooming rules',
        text: 'Inspect top volume, side fade taper, two-finger neckline placement, cheekline, eyebrows, and daily skin care.',
      },
      {
        name: 'Share or challenge via WhatsApp',
        text: 'Encode your style card into a #c= link to ask friends or your barber for feedback without uploading photos.',
      },
    ],
    faqs: [
      {
        q: 'How do I know which beard and haircut fit my face shape?',
        a: 'Balance is the core rule: add top height and jaw angles to Round faces, keep sides controlled and cheeks clean on Oblong faces, and add lower-jaw structure to Diamond and Heart faces.',
      },
      {
        q: 'Where should a beard neckline sit?',
        a: 'Place two fingers above your Adam’s apple and trace a gentle U-curve toward the underside of each ear. Shave cleanly below that line so your jawline looks sharper.',
      },
      {
        q: 'Does BeardCue upload my photos or call paid AI APIs?',
        a: 'No. Everything runs deterministically in your browser using static SVG schematics, localStorage, and URL-encoded #c= links.',
      },
      {
        q: 'How do WhatsApp style challenges work?',
        a: 'Clicking Share on WhatsApp encodes your face profile, chosen beard/mustache/haircut, and harmony score into the #c= link so recipients can compare side by side.',
      },
    ],
  },
  nav: {
    studio: 'Style Studio',
    grooming: 'Grooming Rules',
    saved: 'Saved & Export',
    guide: 'Face Guide',
    printCard: 'Print Card',
  },
  hero: {
    kicker: 'Men’s Facial Proportion & Grooming Architecture',
    title: 'Match your beard, mustache, and haircut to your face shape',
    subtitle:
      'Select your facial structure, hair texture, and beard density to inspect balanced proportions on a static SVG schematic, review daily grooming rules, and share or challenge friends on WhatsApp.',
    clientSideBadge: '100% browser-local · No photo uploads · URL-encoded WhatsApp sharing',
  },
  controls: {
    faceShapeLabel: 'Face Shape',
    hairTypeLabel: 'Hair Type',
    densityLabel: 'Facial Hair Density',
    focusLabel: 'Style Objective',
    resetDefaults: 'Reset',
    toggleGrid: 'Proportion Guides',
    gridOn: 'Guides On',
    gridOff: 'Guides Off',
  },
  faceShapes: {
    oval: {
      label: 'Oval',
      trait: 'Balanced length & gentle jaw curve',
      avoidTip: 'Avoid pairing an ultra-high pompadour with a long chin beard that over-elongates the face.',
    },
    round: {
      label: 'Round',
      trait: 'Soft cheek fullness & similar width/length',
      avoidTip: 'Avoid bushy side cheeks on the beard or heavy flat fringes that widen the middle third.',
    },
    square: {
      label: 'Square',
      trait: 'Strong angular jaw & broad forehead',
      avoidTip: 'Avoid overly boxy, bulky beard sides that hide your natural bone structure.',
    },
    oblong: {
      label: 'Oblong',
      trait: 'Longer vertical axis & narrow temple-to-jaw width',
      avoidTip: 'Avoid high-volume spiky tops combined with long pointed goatees.',
    },
    diamond: {
      label: 'Diamond',
      trait: 'Prominent cheekbones with narrower forehead and chin',
      avoidTip: 'Avoid tight skin fades with a clean-shaven chin that accentuate cheekbone width.',
    },
    heart: {
      label: 'Heart',
      trait: 'Wider forehead tapering toward a narrower chin',
      avoidTip: 'Avoid heavy top volume with bare cheeks that make the chin look smaller.',
    },
  },
  hairTypes: {
    straight: 'Straight',
    wavy: 'Wavy',
    curly: 'Curly',
    fine: 'Fine',
  },
  densities: {
    full_beard: 'Full Beard',
    stubble: 'Stubble',
    mustache_goatee: 'Mustache / Goatee',
    clean_shaven: 'Clean Shaven',
  },
  focuses: {
    balanced_classic: 'Balanced Classic',
    sharpen_jawline: 'Sharpen Jawline',
    add_height: 'Add Top Height',
    low_maintenance: 'Low Maintenance',
  },
  metrics: {
    harmonyIndex: 'Harmony Index',
    proportionBalance: 'Proportion Balance',
    dailyRoutine: 'Daily Routine',
    trimCadence: 'Trim Every',
    minutesUnit: 'min',
    daysUnit: 'days',
    guardLabel: 'Guard',
    topPick: 'Optimal Match',
    selected: 'Active',
    selectStyle: 'Apply',
  },
  svg: {
    title: 'Facial Proportion & Grooming Zones',
    forehead: 'Forehead',
    cheekbones: 'Cheekbones',
    jawline: 'Jawline',
    neckline: '2-Finger Neckline',
    cheekline: 'Cheekline',
    topVolume: 'Top Volume',
    sideTaper: 'Side Taper',
  },
  sections: {
    beardsTitle: 'Recommended Beard Styles',
    mustachesTitle: 'Mustache Architecture',
    hairstylesTitle: 'Recommended Haircuts',
    highlightsLabel: 'Highlights',
    balancesLabel: 'Balances',
    avoidLabel: 'Avoid',
    groomingTitle: 'Linked Men’s Grooming Protocol',
    groomingSubtitle: 'Precision line placement, eyebrow framing, skin care, and cadence calibrated to your profile.',
    necklineTitle: 'Neckline Geometry',
    cheeklineTitle: 'Cheekline Angle',
    sideburnsTitle: 'Sideburns & Fade Taper',
    eyebrowsTitle: 'Natural Eyebrows',
    skinBeardTitle: 'Skin & Beard Care',
    avoidProfileTitle: 'Proportion Caution',
  },
  beards: {
    boxed_beard: {
      name: 'Short Boxed Beard',
      highlights: 'Crisp chin definition and structured jawline angles',
      balances: 'Adds width to narrow chins and frames cheekbones cleanly',
      avoid: 'Letting cheek hair creep high or letting neck hair grow past the 2-finger line',
    },
    short_stubble: {
      name: 'Designer Stubble',
      highlights: 'Natural bone structure and sharp jaw shadow',
      balances: 'Softens wide or angular contours without adding bulk',
      avoid: 'Skipping neck shaving for more than 3 days, which blurs jaw contrast',
    },
    corporate_tapered: {
      name: 'Tapered Executive Beard',
      highlights: 'Polished jaw density with clean temple graduation',
      balances: 'Distributes fullness toward the lower third for Heart and Diamond shapes',
      avoid: 'Leaving sideburns thick above the ear, which widens the upper cheeks',
    },
    extended_goatee: {
      name: 'Extended Goatee',
      highlights: 'Chin projection and vertical facial length',
      balances: 'Slims Round cheeks while keeping lower contours sharp',
      avoid: 'Over-thinning the chin strap or disconnecting lines unevenly',
    },
    anchor_beard: {
      name: 'Anchor Beard',
      highlights: 'Defined chin point and angular mustache framing',
      balances: 'Creates vertical focal pull for Round and fuller faces',
      avoid: 'Sharp patchy edges without daily precision detailing',
    },
    clean_jawline: {
      name: 'Clean-Shaven Jawline',
      highlights: 'Unobstructed bone structure and crisp collar presentation',
      balances: 'Keeps focus on haircut geometry and clear skin texture',
      avoid: 'Dry shaving without hydrating balm, which causes neck irritation',
    },
  },
  mustaches: {
    classic_chevron: {
      name: 'Classic Chevron',
      highlights: 'Strong upper-lip proportion and timeless masculinity',
      balances: 'Breaks vertical length on Oblong faces with a confident horizontal line',
      avoid: 'Letting hairs overhang the upper lip border unevenly',
    },
    sculpted_natural: {
      name: 'Sculpted Natural Trim',
      highlights: 'Clean mouth framing that blends seamlessly into beard or stubble',
      balances: 'Maintains effortless proportion across Square, Oval, and Diamond profiles',
      avoid: 'Trimming too short at the philtrum center',
    },
    short_beardstache: {
      name: 'Short Beardstache',
      highlights: 'Layered contrast between fuller mustache and lighter jaw stubble',
      balances: 'Draws focus upward toward cheekbones and eyes',
      avoid: 'Equalizing mustache and stubble guards, which loses contrast',
    },
    subtle_handlebar: {
      name: 'Subtle Tapered Handlebar',
      highlights: 'Characterful lip framing with lightly guided outer tips',
      balances: 'Adds horizontal width for narrow lower thirds',
      avoid: 'Heavy stiff wax twists that overwhelm casual looks',
    },
    clean_lip: {
      name: 'Clean Upper Lip',
      highlights: 'Crisp minimalist expression and zero lip-line upkeep',
      balances: 'Works cleanly with fresh fades and smooth skin routines',
      avoid: 'Skipping post-shave soothing hydration',
    },
  },
  hairstyles: {
    textured_crop_fade: {
      name: 'Textured Crop with Mid Fade',
      highlights: 'Matte crown texture and sharp temple cleanliness',
      balances: 'Frames foreheads cleanly on Square, Oval, and Diamond faces',
      avoid: 'Heavy wet gels that clump fine or curly strands together',
    },
    classic_side_part: {
      name: 'Classic Tapered Side Part',
      highlights: 'Refined diagonal symmetry and natural crown flow',
      balances: 'Tempers vertical length on Oblong faces and complements Heart proportions',
      avoid: 'Shaved hard parts that grow out awkwardly after 10 days',
    },
    volume_quiff_taper: {
      name: 'Structured Quiff & Taper',
      highlights: 'Vertical lift at the front hairline with tight sides',
      balances: 'Visually elongates Round and Square profiles',
      avoid: 'Excessive side bulk above the ears',
    },
    brushed_crew_cut: {
      name: 'Brushed-Up Crew Cut',
      highlights: 'Athletic, clean perimeter with slight front lift',
      balances: 'Ideal low-upkeep geometry for Fine hair and Oval/Round faces',
      avoid: 'Growing the sides past 9 mm before refreshing the taper',
    },
    medium_wavy_flow: {
      name: 'Medium Layered Flow',
      highlights: 'Natural wave movement and relaxed temple volume',
      balances: 'Softens sharp Diamond cheekbones and balances Oblong verticality',
      avoid: 'Skipping lightweight matte cream, which leaves ends frizzy',
    },
    sharp_buzz_lineup: {
      name: 'Sharp Buzz & Temple Taper',
      highlights: 'Jawline angles, eyebrows, and clean facial symmetry',
      balances: 'Pairs effortlessly with Designer Stubble on Square and Oval profiles',
      avoid: 'Neglecting temple taper maintenance every 10 days',
    },
  },
  protocolRules: {
    neckline: {
      two_finger_sharp: 'Place two fingers above your Adam’s apple and trace a crisp U-curve to each ear lobe; shave cleanly below.',
      natural_gradual: 'Set the baseline two fingers above the Adam’s apple and fade the lower millimeter lightly over 1 cm.',
      clean_under_jaw: 'Shave with the grain first, then use warm-to-cool water rinse and alcohol-free balm along the lower neck.',
    },
    cheekline: {
      crisp_diagonal: 'Draw a clean diagonal line from the sideburn-ear junction toward the mustache corner to sharpen cheek angles.',
      natural_high: 'Keep the cheekline slightly higher and natural to add horizontal fullness to narrower mid-faces.',
      soft_blended: 'Remove only stray upper-cheek hairs while keeping a natural transition into the main beard.',
      clean_cheek: 'Maintain smooth cheeks with gentle daily cleansing and matte SPF hydration.',
    },
    sideburns: {
      mid_taper_blend: 'Blend sideburns seamlessly at mid-ear level from 3 mm into your haircut fade.',
      high_skin_taper: 'Keep temple sides tight (1.5–3 mm) so upper-cheek width stays sleek and vertical height stands out.',
      classic_temple_trim: 'Leave slightly more scissor-tapered fullness at the temples to balance length and cheekbone angles.',
    },
    eyebrows: {
      natural_center_clean: 'Clean only stray hairs between the brows and above the tail—preserve natural thickness and never over-arch.',
      structured_arch_trim: 'Trim stray long brow hairs with a 5 mm guard and clean the glabella center for crisp upper-face framing.',
    },
    skinCare: {
      oil_balm_spf: 'Wash beard 3x/week with mild cleanser, apply 3–4 drops of beard oil to skin beneath, shape with balm, and use SPF 30+ on upper face.',
      exfoliate_hydrate_spf: 'Exfoliate gently twice weekly under stubble to prevent ingrowns and finish daily with lightweight non-comedogenic SPF moisturizer.',
      matte_gel_spf: 'Use a gentle foaming cleanser morning and night, soothe post-shave skin, and lock hydration with matte SPF 30+ lotion.',
    },
  },
  share: {
    cardTitle: 'Share or Challenge on WhatsApp',
    yourNamePlaceholder: 'Your name (optional)',
    shareWhatsApp: 'Share on WhatsApp',
    copyLink: 'Copy Link',
    copied: 'Link Copied',
    printSheet: 'Print Style Sheet',
    whatsAppTemplate:
      'Check out my BeardCue grooming profile ({face} face · {harmony}% harmony): {beard}, {mustache} & {haircut}. Compare yours here: {url}',
    challengeBannerTitle: 'Incoming Style Challenge',
    challengeFrom: 'From',
    challengeTheirScore: 'Their Harmony',
    challengeYourScore: 'Your Harmony',
    compareSideBySide: 'Compare Side-by-Side',
    hideComparison: 'Hide Comparison',
    respondWhatsApp: 'Reply Challenge on WhatsApp',
    respondTemplate:
      'Accepted your BeardCue challenge! My {face} setup scored {harmony}% vs your {theirScore}%. Compare our profiles: {url}',
    dismissChallenge: 'Dismiss',
    saveChallengeRecord: 'Save to History',
    profileColumn: 'Attribute',
    challengerColumn: 'Incoming Card',
    youColumn: 'Your Current Profile',
  },
  saved: {
    title: 'Saved Profiles, Notes & Backup',
    subtitle: 'Stored locally in your browser via localStorage. Export or import JSON anytime.',
    profileLabelPlaceholder: 'Profile label (e.g., Summer Taper)',
    notesPlaceholder: 'Barber notes (guard numbers, neckline preference, styling product)...',
    saveCurrent: 'Save Current Setup',
    exportJson: 'Export JSON',
    importJson: 'Import JSON',
    importSuccess: 'JSON backup imported successfully.',
    importError: 'Invalid JSON file format.',
    emptySaved: 'No saved profiles yet. Save your active setup above to keep barber notes.',
    loadProfile: 'Load',
    deleteProfile: 'Delete',
    challengeHistoryTitle: 'Challenge History',
    emptyChallenges: 'Open a shared #c= link and save comparisons here.',
  },
  affiliate: {
    title: 'Recommended Grooming Toolkit',
    subtitle: 'Essential tools matched to your routine. Direct searches on Amazon.es.',
    disclosure:
      'Affiliate disclosure: As an Amazon Associate (tag: bastelar-21), BeardCue earns from qualifying purchases via Amazon.es links at no extra cost to you.',
    products: {
      precision_trimmer: {
        title: 'Precision Beard & Detail Trimmer',
        benefit: '0.5 mm step dial for crisp neckline, cheekline, and stubble control.',
        cta: 'View on Amazon.es',
      },
      beard_oil_balm: {
        title: 'Hydrating Beard Oil & Shaping Balm',
        benefit: 'Softens coarse facial hair, prevents under-beard dryness, and tames flyaways.',
        cta: 'View on Amazon.es',
      },
      boar_brush_comb: {
        title: 'Boar Bristle Brush & Wood Comb',
        benefit: 'Distributes natural oils evenly and trains beard growth downward.',
        cta: 'View on Amazon.es',
      },
      matte_hair_clay: {
        title: 'Matte Hair Styling Clay / Paste',
        benefit: 'Adds dry volume and separation without greasy shine or stiffness.',
        cta: 'View on Amazon.es',
      },
      facial_cleanser_spf: {
        title: 'Men’s Facial Cleanser & SPF Moisturizer',
        benefit: 'Clears pores cleanly and protects shaved or stubble skin daily.',
        cta: 'View on Amazon.es',
      },
    },
  },
  ads: {
    label: 'Sponsored',
  },
  editorial: {
    title: 'Complete Men’s Face Shape & Grooming Guide',
    intro:
      'Choosing a flattering beard, mustache, and haircut comes down to visual balance—counterweighting width, vertical length, and jaw angles rather than following trends blindly.',
    sections: [
      {
        heading: '1. How to Identify Your Face Shape & Balance Proportions',
        body: 'Measure four reference zones in front of a mirror: forehead width, cheekbone span, jawline width, and total vertical length. Oval faces already sit in balanced proportion; Round faces benefit from vertical crown lift and angled cheeklines; Square faces shine with crisp shorter stubble that shows bone structure; Oblong faces look best with side volume and controlled top height; Diamond and Heart profiles gain harmony from fuller lower-jaw beard density.',
      },
      {
        heading: '2. Adapting Haircut & Beard Choices to Texture and Density',
        body: 'Straight and fine hair respond well to textured crops, brushed crew cuts, and matte clay that boosts root lift without weight. Wavy and curly hair thrive with mid-tapered sides and natural layered flow. If your cheeks grow patchy, lean into an extended goatee, anchor beard, or short beardstache instead of forcing a thick cheek line.',
      },
      {
        heading: '3. Linked Grooming Rules: Neckline, Eyebrows & Daily Maintenance',
        body: 'A great haircut fails if the beard neckline sits too high on the jaw or too low on the neck. Use the two-finger rule above your Adam’s apple, keep sideburns tapered smoothly into your fade, clean only stray hairs between natural eyebrows, and apply beard oil plus daily SPF moisturizer to keep skin healthy.',
      },
      {
        heading: '4. Sharing & Comparing Styles via WhatsApp Without Photo Uploads',
        body: 'Every BeardCue configuration encodes directly into a lightweight #c= URL fragment. Send the link to your barber before an appointment or challenge friends on WhatsApp to compare harmony indices side by side—with zero photo uploads and zero server storage.',
      },
    ],
    faqTitle: 'Frequently Asked Questions',
    transparencyNotice:
      "100% client-side men's style, beard, mustache, hairstyle, and grooming guide with shareable WhatsApp links. No photos are uploaded, shared links are encoded in the URL without a backend, and all saved profiles and notes run locally in your browser without AI API calls.",
    footerCopy: 'BeardCue · Static Men’s Grooming & Facial Proportion Guide',
  },
};
