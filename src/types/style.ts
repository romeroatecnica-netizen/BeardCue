export type LangCode =
  | 'en'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'ar'
  | 'hi'
  | 'ru'
  | 'zh'
  | 'ja';

export type FaceShapeId =
  | 'oval'
  | 'round'
  | 'square'
  | 'oblong'
  | 'diamond'
  | 'heart';

export type HairTypeId = 'straight' | 'wavy' | 'curly' | 'fine';

export type FacialHairDensityId =
  | 'full_beard'
  | 'stubble'
  | 'mustache_goatee'
  | 'clean_shaven';

export type StyleFocusId =
  | 'balanced_classic'
  | 'sharpen_jawline'
  | 'add_height'
  | 'low_maintenance';

export type BeardStyleId =
  | 'boxed_beard'
  | 'short_stubble'
  | 'corporate_tapered'
  | 'extended_goatee'
  | 'anchor_beard'
  | 'clean_jawline';

export type MustacheStyleId =
  | 'classic_chevron'
  | 'sculpted_natural'
  | 'short_beardstache'
  | 'subtle_handlebar'
  | 'clean_lip';

export type HairstyleId =
  | 'textured_crop_fade'
  | 'classic_side_part'
  | 'volume_quiff_taper'
  | 'brushed_crew_cut'
  | 'medium_wavy_flow'
  | 'sharp_buzz_lineup';

export interface StyleProfile {
  faceShape: FaceShapeId;
  hairType: HairTypeId;
  density: FacialHairDensityId;
  focus: StyleFocusId;
}

export interface StyleSelection {
  beardId: BeardStyleId;
  mustacheId: MustacheStyleId;
  hairstyleId: HairstyleId;
}

export interface RecommendationItem<T extends string> {
  id: T;
  harmonyScore: number;
  maintenanceMinutes: number;
  cadenceDays: number;
  guardMm: string;
  isTopPick: boolean;
}

export interface GroomingProtocol {
  overallHarmony: number;
  proportionScore: number;
  dailyMinutes: number;
  trimEveryDays: number;
  necklineRuleKey: 'two_finger_sharp' | 'natural_gradual' | 'clean_under_jaw';
  cheeklineRuleKey: 'crisp_diagonal' | 'natural_high' | 'soft_blended' | 'clean_cheek';
  sideburnsRuleKey: 'mid_taper_blend' | 'high_skin_taper' | 'classic_temple_trim';
  eyebrowsRuleKey: 'natural_center_clean' | 'structured_arch_trim';
  skinCareRuleKey: 'oil_balm_spf' | 'exfoliate_hydrate_spf' | 'matte_gel_spf';
  avoidKey: FaceShapeId;
}

export interface StyleAnalysis {
  profile: StyleProfile;
  selection: StyleSelection;
  beards: RecommendationItem<BeardStyleId>[];
  mustaches: RecommendationItem<MustacheStyleId>[];
  hairstyles: RecommendationItem<HairstyleId>[];
  protocol: GroomingProtocol;
}

export interface ChallengePayload {
  v: 1;
  f: FaceShapeId;
  h: HairTypeId;
  d: FacialHairDensityId;
  o: StyleFocusId;
  b: BeardStyleId;
  m: MustacheStyleId;
  s: HairstyleId;
  sc: number;
  n?: string;
  ts: number;
}

export interface SavedProfileEntry {
  id: string;
  label: string;
  profile: StyleProfile;
  selection: StyleSelection;
  harmonyScore: number;
  notes: string;
  createdAt: string;
}

export interface ChallengeHistoryEntry {
  id: string;
  challengerName: string;
  profile: StyleProfile;
  selection: StyleSelection;
  theirScore: number;
  myScore: number;
  createdAt: string;
}

export interface StoredWorkspace {
  savedProfiles: SavedProfileEntry[];
  challengeHistory: ChallengeHistoryEntry[];
  activeNotes: string;
}
