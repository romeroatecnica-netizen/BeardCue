import type {
  BeardStyleId,
  FaceShapeId,
  FacialHairDensityId,
  GroomingProtocol,
  HairstyleId,
  HairTypeId,
  MustacheStyleId,
  StyleFocusId,
} from '../types/style';
import type { GroomingProductId } from '../utils/affiliate';

export interface StyleItemCopy {
  name: string;
  highlights: string;
  balances: string;
  avoid: string;
}

export interface ProductCopy {
  title: string;
  benefit: string;
  cta: string;
}

export interface LocaleData {
  langName: string;
  seo: {
    title: string;
    description: string;
    keywords: string;
    howToName: string;
    howToDescription: string;
    howToSteps: { name: string; text: string }[];
    faqs: { q: string; a: string }[];
  };
  nav: {
    studio: string;
    grooming: string;
    saved: string;
    guide: string;
    printCard: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    clientSideBadge: string;
  };
  controls: {
    faceShapeLabel: string;
    hairTypeLabel: string;
    densityLabel: string;
    focusLabel: string;
    resetDefaults: string;
    toggleGrid: string;
    gridOn: string;
    gridOff: string;
  };
  faceShapes: Record<FaceShapeId, { label: string; trait: string; avoidTip: string }>;
  hairTypes: Record<HairTypeId, string>;
  densities: Record<FacialHairDensityId, string>;
  focuses: Record<StyleFocusId, string>;
  metrics: {
    harmonyIndex: string;
    proportionBalance: string;
    dailyRoutine: string;
    trimCadence: string;
    minutesUnit: string;
    daysUnit: string;
    guardLabel: string;
    topPick: string;
    selected: string;
    selectStyle: string;
  };
  svg: {
    title: string;
    forehead: string;
    cheekbones: string;
    jawline: string;
    neckline: string;
    cheekline: string;
    topVolume: string;
    sideTaper: string;
  };
  sections: {
    beardsTitle: string;
    mustachesTitle: string;
    hairstylesTitle: string;
    highlightsLabel: string;
    balancesLabel: string;
    avoidLabel: string;
    groomingTitle: string;
    groomingSubtitle: string;
    necklineTitle: string;
    cheeklineTitle: string;
    sideburnsTitle: string;
    eyebrowsTitle: string;
    skinBeardTitle: string;
    avoidProfileTitle: string;
  };
  beards: Record<BeardStyleId, StyleItemCopy>;
  mustaches: Record<MustacheStyleId, StyleItemCopy>;
  hairstyles: Record<HairstyleId, StyleItemCopy>;
  protocolRules: {
    neckline: Record<GroomingProtocol['necklineRuleKey'], string>;
    cheekline: Record<GroomingProtocol['cheeklineRuleKey'], string>;
    sideburns: Record<GroomingProtocol['sideburnsRuleKey'], string>;
    eyebrows: Record<GroomingProtocol['eyebrowsRuleKey'], string>;
    skinCare: Record<GroomingProtocol['skinCareRuleKey'], string>;
  };
  share: {
    cardTitle: string;
    yourNamePlaceholder: string;
    shareWhatsApp: string;
    copyLink: string;
    copied: string;
    printSheet: string;
    whatsAppTemplate: string;
    challengeBannerTitle: string;
    challengeFrom: string;
    challengeTheirScore: string;
    challengeYourScore: string;
    compareSideBySide: string;
    hideComparison: string;
    respondWhatsApp: string;
    respondTemplate: string;
    dismissChallenge: string;
    saveChallengeRecord: string;
    profileColumn: string;
    challengerColumn: string;
    youColumn: string;
  };
  saved: {
    title: string;
    subtitle: string;
    profileLabelPlaceholder: string;
    notesPlaceholder: string;
    saveCurrent: string;
    exportJson: string;
    importJson: string;
    importSuccess: string;
    importError: string;
    emptySaved: string;
    loadProfile: string;
    deleteProfile: string;
    challengeHistoryTitle: string;
    emptyChallenges: string;
  };
  affiliate: {
    title: string;
    subtitle: string;
    disclosure: string;
    products: Record<GroomingProductId, ProductCopy>;
  };
  ads: {
    label: string;
  };
  editorial: {
    title: string;
    intro: string;
    sections: { heading: string; body: string }[];
    faqTitle: string;
    transparencyNotice: string;
    footerCopy: string;
  };
}
