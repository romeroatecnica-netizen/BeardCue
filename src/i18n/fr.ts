import type { LocaleData } from './types';

export const fr: LocaleData = {
  langName: 'Français',
  seo: {
    title: 'BeardCue — Guide Barbe, Moustache & Coiffure selon la Forme du Visage',
    description:
      'Trouvez la barbe, la moustache et la coupe de cheveux adaptées à votre morphologie faciale, type de cheveux et densité. Schéma SVG, conseils d’entretien et défi WhatsApp.',
    keywords:
      'barbe moustache coiffure forme visage homme conseils, meilleure barbe coupe cheveux homme, guide morphologie visage homme, partage whatsapp style',
    howToName: 'Comment assortir barbe, moustache et coupe à la forme de votre visage',
    howToDescription:
      'Analysez les proportions du visage, adaptez la texture et la densité, appliquez les soins liés et partagez sur WhatsApp.',
    howToSteps: [
      {
        name: 'Identifier la forme du visage',
        text: 'Choisissez Ovale, Rond, Carré, Allongé, Diamant ou Cœur selon le front, les pommettes et la mâchoire.',
      },
      {
        name: 'Préciser le type de cheveux et la densité',
        text: 'Associez cheveux lisses, ondulés, bouclés ou fins avec barbe complète, barbe de 3 jours, moustache/bouc ou rasé de près.',
      },
      {
        name: 'Vérifier le schéma SVG et les règles d’entretien',
        text: 'Contrôlez le volume du dessus, le dégradé latéral, la ligne du cou à deux doigts de la pomme d’Adam, les sourcils et le soin de la peau.',
      },
      {
        name: 'Partager ou défier sur WhatsApp',
        text: 'Encodez votre fiche style dans un lien #c= sans envoyer aucune photo.',
      },
    ],
    faqs: [
      {
        q: 'Comment choisir sa barbe et sa coupe selon la morphologie du visage ?',
        a: 'L’objectif est l’équilibre visuel : ajoutez de la hauteur sur un visage rond, contrôlez le dessus sur un visage allongé et renforcez le bas du visage sur les formes Diamant ou Cœur.',
      },
      {
        q: 'Où tracer la ligne du cou de la barbe ?',
        a: 'Placez deux doigts au-dessus de la pomme d’Adam et tracez une courbe douce en U vers chaque lobe d’oreille.',
      },
      {
        q: 'BeardCue envoie-t-il des photos ou utilise-t-il des API d’IA payantes ?',
        a: 'Non. Tout fonctionne 100 % localement dans votre navigateur sans serveur ni transfert d’image.',
      },
      {
        q: 'Comment fonctionne le défi WhatsApp ?',
        a: 'Votre profil et votre score d’harmonie sont encodés dans l’ancre #c= de l’URL pour comparer côte à côte.',
      },
    ],
  },
  nav: {
    studio: 'Studio',
    grooming: 'Soins & Lignes',
    saved: 'Sauvegardes',
    guide: 'Guide Morpho',
    printCard: 'Imprimer',
  },
  hero: {
    kicker: 'Morphologie Faciale & Soin Masculin',
    title: 'Accordez barbe, moustache et coiffure à la forme de votre visage',
    subtitle:
      'Sélectionnez votre morphologie, votre texture capillaire et votre densité de barbe pour visualiser les zones d’équilibre sur schéma SVG, suivre nos conseils et lancer un défi sur WhatsApp.',
    clientSideBadge: '100 % local · Sans envoi de photo · Lien WhatsApp encodé',
  },
  controls: {
    faceShapeLabel: 'Forme du visage',
    hairTypeLabel: 'Type de cheveux',
    densityLabel: 'Densité de barbe',
    focusLabel: 'Objectif de style',
    resetDefaults: 'Réinitialiser',
    toggleGrid: 'Repères de proportion',
    gridOn: 'Repères actifs',
    gridOff: 'Repères masqués',
  },
  faceShapes: {
    oval: {
      label: 'Ovale',
      trait: 'Longueur harmonieuse et mâchoire douce',
      avoidTip: 'Évitez de cumuler un volume extrême sur le dessus et une longue barbe pointue.',
    },
    round: {
      label: 'Rond',
      trait: 'Joues pleines et proportions proches en largeur/hauteur',
      avoidTip: 'Évitez les joues fournies et les franges droites qui élargissent le visage.',
    },
    square: {
      label: 'Carré',
      trait: 'Mâchoire anguleuse et front large',
      avoidTip: 'Évitez les barbes carrées trop épaisses qui masquent l’ossature naturelle.',
    },
    oblong: {
      label: 'Allongé',
      trait: 'Axe vertical long et tempes étroites',
      avoidTip: 'Évitez les bananes volumineuses associées à un bouc long.',
    },
    diamond: {
      label: 'Diamant',
      trait: 'Pommettes saillantes, front et menton plus fins',
      avoidTip: 'Évitez les dégradés à blanc avec un menton rasé qui accentuent les pommettes.',
    },
    heart: {
      label: 'Cœur',
      trait: 'Front large s’affinant vers le menton',
      avoidTip: 'Évitez un gros volume capillaire sans densité de barbe sur le bas du visage.',
    },
  },
  hairTypes: {
    straight: 'Raides',
    wavy: 'Ondulés',
    curly: 'Bouclés',
    fine: 'Fins',
  },
  densities: {
    full_beard: 'Barbe complète',
    stubble: 'Barbe de 3 jours',
    mustache_goatee: 'Moustache / Bouc',
    clean_shaven: 'Rasé de près',
  },
  focuses: {
    balanced_classic: 'Classique équilibré',
    sharpen_jawline: 'Affirmer la mâchoire',
    add_height: 'Gagner en hauteur',
    low_maintenance: 'Entretien rapide',
  },
  metrics: {
    harmonyIndex: 'Indice d’harmonie',
    proportionBalance: 'Équilibre facial',
    dailyRoutine: 'Routine quotidienne',
    trimCadence: 'Taille tous les',
    minutesUnit: 'min',
    daysUnit: 'j',
    guardLabel: 'Sabot',
    topPick: 'Accord optimal',
    selected: 'Actif',
    selectStyle: 'Choisir',
  },
  svg: {
    title: 'Schéma des proportions & zones de coupe',
    forehead: 'Front',
    cheekbones: 'Pommettes',
    jawline: 'Mâchoire',
    neckline: 'Ligne cou (2 doigts)',
    cheekline: 'Ligne des joues',
    topVolume: 'Volume dessus',
    sideTaper: 'Dégradé côtés',
  },
  sections: {
    beardsTitle: 'Barbes recommandées',
    mustachesTitle: 'Styles de moustache',
    hairstylesTitle: 'Coupes de cheveux recommandées',
    highlightsLabel: 'Met en valeur',
    balancesLabel: 'Équilibre',
    avoidLabel: 'À éviter',
    groomingTitle: 'Protocole de soin masculin associé',
    groomingSubtitle: 'Lignes de cou et joues, pattes, sourcils naturels, soin barbe/peau et routine.',
    necklineTitle: 'Ligne du cou',
    cheeklineTitle: 'Ligne des joues',
    sideburnsTitle: 'Pattes et dégradé',
    eyebrowsTitle: 'Sourcils naturels',
    skinBeardTitle: 'Soin peau et barbe',
    avoidProfileTitle: 'Point de vigilance',
  },
  beards: {
    boxed_beard: {
      name: 'Barbe courte structurée (Boxed)',
      highlights: 'Menton net et angles de mâchoire affirmés',
      balances: 'Étoffe le bas du visage et encadre les pommettes proprement',
      avoid: 'Laisser monter les poils trop haut sur les joues ou sous les deux doigts du cou',
    },
    short_stubble: {
      name: 'Barbe de trois jours',
      highlights: 'Structure osseuse naturelle et ombre franche',
      balances: 'Allège les traits larges ou carrés sans ajouter de masse',
      avoid: 'Espacer le rasage du cou au-delà de 3 jours',
    },
    corporate_tapered: {
      name: 'Barbe courte dégradée',
      highlights: 'Densité soignée au menton et transition nette aux tempes',
      balances: 'Renforce le bas du visage pour les morphologies Cœur et Diamant',
      avoid: 'Garder des pattes épaisses au niveau des oreilles',
    },
    extended_goatee: {
      name: 'Bouc étendu',
      highlights: 'Projection du menton et allongement vertical',
      balances: 'Affine les joues rondes tout en structurant la ligne inférieure',
      avoid: 'Tracer une bande trop fine ou asymétrique',
    },
    anchor_beard: {
      name: 'Barbe en ancre',
      highlights: 'Menton dessiné et moustache anguleuse',
      balances: 'Crée un axe vertical flatteur sur les visages ronds',
      avoid: 'Négliger les finitions de précision',
    },
    clean_jawline: {
      name: 'Visage rasé de près',
      highlights: 'Mâchoire nette et rendu impeccable sur col de chemise',
      balances: 'Met l’accent sur la coupe de cheveux et une peau saine',
      avoid: 'Raser à sec sans baume apaisant',
    },
  },
  mustaches: {
    classic_chevron: {
      name: 'Moustache Chevron classique',
      highlights: 'Présence franche au-dessus de la lèvre supérieure',
      balances: 'Casse la longueur verticale des visages allongés',
      avoid: 'Laisser les poils dépasser irrégulièrement sur la lèvre',
    },
    sculpted_natural: {
      name: 'Moustache naturelle taillée',
      highlights: 'Contour propre fondu avec la barbe ou la barbe de 3 jours',
      balances: 'Polyvalente sur visages Carrés, Ovales et Diamant',
      avoid: 'Couper trop court au centre sous le nez',
    },
    short_beardstache: {
      name: 'Beardstache court',
      highlights: 'Contraste maîtrisé entre moustache plus fournie et barbe courte',
      balances: 'Attire le regard vers le haut du visage',
      avoid: 'Utiliser le même sabot partout et perdre le contraste',
    },
    subtle_handlebar: {
      name: 'Guidon discret effilé',
      highlights: 'Style affirmé avec pointes légèrement orientées',
      balances: 'Élargit visuellement un bas de visage fin',
      avoid: 'Cires trop rigides pour un port quotidien',
    },
    clean_lip: {
      name: 'Lèvre supérieure rasée',
      highlights: 'Rendu minimaliste net sans entretien labial',
      balances: 'Accompagne parfaitement les dégradés courts',
      avoid: 'Oublier l’hydratation après rasage',
    },
  },
  hairstyles: {
    textured_crop_fade: {
      name: 'Crop texturé avec Mid Fade',
      highlights: 'Texture mate sur le dessus et tempes nettes',
      balances: 'Encadre idéalement les visages Carrés, Ovales et Diamant',
      avoid: 'Gels mouillés qui figent les cheveux fins ou bouclés',
    },
    classic_side_part: {
      name: 'Raie sur le côté dégradée',
      highlights: 'Symétrie diagonale élégante et mouvement naturel',
      balances: 'Tempère la hauteur des visages Allongés et Cœur',
      avoid: 'Raie rasée trop large au rasoir',
    },
    volume_quiff_taper: {
      name: 'Quiff structuré avec Taper',
      highlights: 'Hauteur frontale maîtrisée et côtés courts',
      balances: 'Allonge visuellement les visages Ronds et Carrés',
      avoid: 'Épaisseur excessive au-dessus des oreilles',
    },
    brushed_crew_cut: {
      name: 'Crew Cut relevé devant',
      highlights: 'Ligne sportive nette et léger volume frontal',
      balances: 'Parfait pour cheveux fins et entretien rapide',
      avoid: 'Laisser les côtés dépasser 9 mm sans retouche',
    },
    medium_wavy_flow: {
      name: 'Mi-long dégradé souple',
      highlights: 'Mouvement naturel et douceur aux tempes',
      balances: 'Adoucit les pommettes saillantes (Diamant) et les visages allongés',
      avoid: 'Oublier une crème coiffante mate légère contre les frisottis',
    },
    sharp_buzz_lineup: {
      name: 'Buzz cut net avec Taper',
      highlights: 'Angles de mâchoire, sourcils et symétrie du visage',
      balances: 'Idéal avec une barbe de 3 jours sur visages Carrés et Ovales',
      avoid: 'Espacer la retouche des contours au-delà de 10 jours',
    },
  },
  protocolRules: {
    neckline: {
      two_finger_sharp: 'Placez deux doigts au-dessus de la pomme d’Adam, tracez un U net vers chaque lobe et rasez en dessous.',
      natural_gradual: 'Définissez la base à deux doigts de la pomme d’Adam puis dégradez doucement sur 1 cm.',
      clean_under_jaw: 'Rasez d’abord dans le sens du poil puis appliquez un soin apaisant sans alcool.',
    },
    cheekline: {
      crisp_diagonal: 'Tracez une diagonale nette de la jonction patte-oreille vers le coin de la moustache.',
      natural_high: 'Gardez une ligne de joue un peu plus haute et naturelle pour élargir le milieu du visage.',
      soft_blended: 'Retirez uniquement les poils isolés sur le haut des pommettes.',
      clean_cheek: 'Nettoyez les joues chaque jour et hydratez avec un soin mat SPF.',
    },
    sideburns: {
      mid_taper_blend: 'Fondez les pattes à mi-oreille à 3 mm vers le dégradé de la coupe.',
      high_skin_taper: 'Gardez les tempes très courtes (1,5–3 mm) pour privilégier la verticalité.',
      classic_temple_trim: 'Conservez une légère épaisseur aux ciseaux sur les tempes pour équilibrer la longueur.',
    },
    eyebrows: {
      natural_center_clean: 'Nettoyez uniquement l’espace entre les sourcils sans affiner la ligne naturelle.',
      structured_arch_trim: 'Égalisez les poils longs avec un sabot de 5 mm et dégagez l’entre-sourcils.',
    },
    skinCare: {
      oil_balm_spf: 'Lavez la barbe 3 fois/semaine, appliquez 3–4 gouttes d’huile, disciplinez au baume et protégez avec un SPF 30+.',
      exfoliate_hydrate_spf: 'Exfoliez 2 fois/semaine sous la barbe courte pour éviter les poils incarnés et hydratez avec SPF.',
      matte_gel_spf: 'Nettoyant doux matin et soir, soin après-rasage et crème hydratante mate SPF 30+.',
    },
  },
  share: {
    cardTitle: 'Partager ou défier sur WhatsApp',
    yourNamePlaceholder: 'Votre prénom (optionnel)',
    shareWhatsApp: 'Partager sur WhatsApp',
    copyLink: 'Copier le lien',
    copied: 'Lien copié',
    printSheet: 'Imprimer la fiche',
    whatsAppTemplate:
      'Voici mon profil BeardCue (visage {face} · {harmony}% d’harmonie) : {beard}, {mustache} et {haircut}. Compare le tien : {url}',
    challengeBannerTitle: 'Défi BeardCue reçu',
    challengeFrom: 'De',
    challengeTheirScore: 'Son score',
    challengeYourScore: 'Votre score',
    compareSideBySide: 'Comparer côte à côte',
    hideComparison: 'Masquer la comparaison',
    respondWhatsApp: 'Répondre sur WhatsApp',
    respondTemplate:
      'Défi BeardCue relevé ! Mon profil ({face}) obtient {harmony}% contre {theirScore}%. Compare nos choix : {url}',
    dismissChallenge: 'Fermer',
    saveChallengeRecord: 'Enregistrer',
    profileColumn: 'Critère',
    challengerColumn: 'Fiche reçue',
    youColumn: 'Votre profil',
  },
  saved: {
    title: 'Profils enregistrés, notes et sauvegarde JSON',
    subtitle: 'Stockage local dans votre navigateur (localStorage). Exportez ou importez en JSON.',
    profileLabelPlaceholder: 'Nom du profil (ex. Taper Été)',
    notesPlaceholder: 'Notes pour le barbier (sabots, ligne de cou, cire mate)...',
    saveCurrent: 'Enregistrer le profil',
    exportJson: 'Exporter JSON',
    importJson: 'Importer JSON',
    importSuccess: 'Sauvegarde JSON importée.',
    importError: 'Format de fichier JSON invalide.',
    emptySaved: 'Aucun profil enregistré pour le moment.',
    loadProfile: 'Charger',
    deleteProfile: 'Supprimer',
    challengeHistoryTitle: 'Historique des défis',
    emptyChallenges: 'Ouvrez un lien #c= reçu pour enregistrer vos comparatifs.',
  },
  affiliate: {
    title: 'Essentiels recommandés pour votre routine',
    subtitle: 'Accessoires sélectionnés selon votre profil. Recherche directe sur Amazon.es.',
    disclosure:
      'Mention d’affiliation : En tant que Partenaire Amazon (tag : bastelar-21), BeardCue perçoit une rémunération sur les achats éligibles effectués via Amazon.es sans surcoût pour vous.',
    products: {
      precision_trimmer: {
        title: 'Tondeuse barbe de précision',
        benefit: 'Réglage au demi-millimètre pour lignes de cou, joues et barbe de 3 jours.',
        cta: 'Voir sur Amazon.es',
      },
      beard_oil_balm: {
        title: 'Huile hydratante et baume à barbe',
        benefit: 'Assouplit le poil, hydrate la peau dessous et discipline les rebonds.',
        cta: 'Voir sur Amazon.es',
      },
      boar_brush_comb: {
        title: 'Brosse en poils de sanglier et peigne bois',
        benefit: 'Répartit les soins et oriente la pousse vers le bas.',
        cta: 'Voir sur Amazon.es',
      },
      matte_hair_clay: {
        title: 'Argile ou cire coiffante mate',
        benefit: 'Apporte texture sèche et tenue naturelle sans effet gras.',
        cta: 'Voir sur Amazon.es',
      },
      facial_cleanser_spf: {
        title: 'Nettoyant visage homme & soin SPF',
        benefit: 'Purifie les pores et protège chaque jour la peau rasée ou avec barbe courte.',
        cta: 'Voir sur Amazon.es',
      },
    },
  },
  ads: {
    label: 'Publicité',
  },
  editorial: {
    title: 'Guide complet morphologie du visage, barbe, moustache et coiffure',
    intro:
      'Réussir l’accord entre coupe de cheveux, barbe et moustache repose sur l’équilibre visuel entre largeur, hauteur et angles de la mâchoire.',
    sections: [
      {
        heading: '1. Identifier la forme de son visage et équilibrer les volumes',
        body: 'Comparez largeur du front, pommettes, mâchoire et hauteur totale. Le visage ovale accepte la majorité des coupes ; le rond gagne en structure avec du volume sur le dessus et des joues nettes ; le carré met en valeur une barbe courte ; l’allongé privilégie du volume latéral modéré ; les formes diamant et cœur s’équilibrent avec davantage de densité au menton.',
      },
      {
        heading: '2. Adapter les choix à la texture capillaire et à la densité de barbe',
        body: 'Les cheveux raides ou fins profitent d’un crop texturé et d’une argile mate. Les cheveux ondulés ou bouclés s’expriment mieux avec un dégradé progressif. En cas de joues clairsemées, misez sur un bouc étendu ou un beardstache.',
      },
      {
        heading: '3. Ligne du cou, sourcils et soins quotidiens',
        body: 'Respectez la règle des deux doigts au-dessus de la pomme d’Adam, fondez les pattes avec la coupe, gardez des sourcils naturels propres au centre et protégez la peau avec huile à barbe et crème SPF.',
      },
      {
        heading: '4. Partager sur WhatsApp sans aucune photo',
        body: 'Chaque configuration BeardCue est encodée directement dans l’URL (#c=) pour recueillir l’avis de votre barbier ou comparer avec des amis en toute confidentialité.',
      },
    ],
    faqTitle: 'Questions fréquentes',
    transparencyNotice:
      'Guide de style masculin 100 % côté client pour barbe, moustache, coiffure et soins avec liens WhatsApp. Aucune photo envoyée, aucun serveur requis et sauvegarde locale sans appel d’API IA.',
    footerCopy: 'BeardCue · Guide statique de style masculin et proportions faciales',
  },
};
