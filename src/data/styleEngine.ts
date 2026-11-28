import type {
  BeardStyleId,
  FaceShapeId,
  FacialHairDensityId,
  GroomingProtocol,
  HairstyleId,
  HairTypeId,
  MustacheStyleId,
  RecommendationItem,
  StyleAnalysis,
  StyleFocusId,
  StyleProfile,
  StyleSelection,
} from '../types/style';

const BEARD_BASE: Record<FaceShapeId, Record<BeardStyleId, number>> = {
  oval: {
    boxed_beard: 94,
    short_stubble: 96,
    corporate_tapered: 93,
    extended_goatee: 87,
    anchor_beard: 84,
    clean_jawline: 90,
  },
  round: {
    boxed_beard: 91,
    short_stubble: 86,
    corporate_tapered: 89,
    extended_goatee: 96,
    anchor_beard: 94,
    clean_jawline: 76,
  },
  square: {
    boxed_beard: 88,
    short_stubble: 97,
    corporate_tapered: 94,
    extended_goatee: 89,
    anchor_beard: 86,
    clean_jawline: 91,
  },
  oblong: {
    boxed_beard: 95,
    short_stubble: 93,
    corporate_tapered: 92,
    extended_goatee: 78,
    anchor_beard: 80,
    clean_jawline: 86,
  },
  diamond: {
    boxed_beard: 96,
    short_stubble: 91,
    corporate_tapered: 95,
    extended_goatee: 87,
    anchor_beard: 85,
    clean_jawline: 81,
  },
  heart: {
    boxed_beard: 95,
    short_stubble: 89,
    corporate_tapered: 96,
    extended_goatee: 90,
    anchor_beard: 88,
    clean_jawline: 78,
  },
};

const MUSTACHE_BASE: Record<FaceShapeId, Record<MustacheStyleId, number>> = {
  oval: {
    classic_chevron: 95,
    sculpted_natural: 94,
    short_beardstache: 93,
    subtle_handlebar: 88,
    clean_lip: 89,
  },
  round: {
    classic_chevron: 88,
    sculpted_natural: 91,
    short_beardstache: 94,
    subtle_handlebar: 89,
    clean_lip: 82,
  },
  square: {
    classic_chevron: 96,
    sculpted_natural: 93,
    short_beardstache: 95,
    subtle_handlebar: 87,
    clean_lip: 90,
  },
  oblong: {
    classic_chevron: 96,
    sculpted_natural: 92,
    short_beardstache: 91,
    subtle_handlebar: 85,
    clean_lip: 86,
  },
  diamond: {
    classic_chevron: 91,
    sculpted_natural: 95,
    short_beardstache: 93,
    subtle_handlebar: 90,
    clean_lip: 84,
  },
  heart: {
    classic_chevron: 90,
    sculpted_natural: 93,
    short_beardstache: 95,
    subtle_handlebar: 89,
    clean_lip: 82,
  },
};

const HAIRSTYLE_BASE: Record<FaceShapeId, Record<HairstyleId, number>> = {
  oval: {
    textured_crop_fade: 95,
    classic_side_part: 96,
    volume_quiff_taper: 94,
    brushed_crew_cut: 92,
    medium_wavy_flow: 91,
    sharp_buzz_lineup: 89,
  },
  round: {
    textured_crop_fade: 88,
    classic_side_part: 90,
    volume_quiff_taper: 97,
    brushed_crew_cut: 94,
    medium_wavy_flow: 83,
    sharp_buzz_lineup: 82,
  },
  square: {
    textured_crop_fade: 95,
    classic_side_part: 94,
    volume_quiff_taper: 92,
    brushed_crew_cut: 96,
    medium_wavy_flow: 88,
    sharp_buzz_lineup: 94,
  },
  oblong: {
    textured_crop_fade: 94,
    classic_side_part: 96,
    volume_quiff_taper: 79,
    brushed_crew_cut: 89,
    medium_wavy_flow: 95,
    sharp_buzz_lineup: 87,
  },
  diamond: {
    textured_crop_fade: 95,
    classic_side_part: 92,
    volume_quiff_taper: 90,
    brushed_crew_cut: 87,
    medium_wavy_flow: 96,
    sharp_buzz_lineup: 83,
  },
  heart: {
    textured_crop_fade: 91,
    classic_side_part: 94,
    volume_quiff_taper: 84,
    brushed_crew_cut: 88,
    medium_wavy_flow: 96,
    sharp_buzz_lineup: 81,
  },
};

const HAIR_ADJUST: Record<HairTypeId, Record<HairstyleId, number>> = {
  straight: {
    textured_crop_fade: 2,
    classic_side_part: 3,
    volume_quiff_taper: 1,
    brushed_crew_cut: 2,
    medium_wavy_flow: -3,
    sharp_buzz_lineup: 2,
  },
  wavy: {
    textured_crop_fade: 3,
    classic_side_part: 1,
    volume_quiff_taper: 3,
    brushed_crew_cut: 1,
    medium_wavy_flow: 4,
    sharp_buzz_lineup: -1,
  },
  curly: {
    textured_crop_fade: 4,
    classic_side_part: -3,
    volume_quiff_taper: 2,
    brushed_crew_cut: 0,
    medium_wavy_flow: 3,
    sharp_buzz_lineup: 2,
  },
  fine: {
    textured_crop_fade: 3,
    classic_side_part: 2,
    volume_quiff_taper: -2,
    brushed_crew_cut: 4,
    medium_wavy_flow: -4,
    sharp_buzz_lineup: 3,
  },
};

function clampScore(value: number): number {
  return Math.max(62, Math.min(99, Math.round(value)));
}

function getBeardDensityBonus(density: FacialHairDensityId, beardId: BeardStyleId): number {
  if (density === 'full_beard') {
    if (beardId === 'boxed_beard' || beardId === 'corporate_tapered') return 4;
    if (beardId === 'short_stubble') return 2;
    if (beardId === 'clean_jawline') return -8;
    return 0;
  }
  if (density === 'stubble') {
    if (beardId === 'short_stubble') return 5;
    if (beardId === 'corporate_tapered') return 2;
    if (beardId === 'boxed_beard') return -9;
    if (beardId === 'extended_goatee') return 1;
    return 0;
  }
  if (density === 'mustache_goatee') {
    if (beardId === 'extended_goatee' || beardId === 'anchor_beard') return 6;
    if (beardId === 'short_stubble') return -3;
    if (beardId === 'boxed_beard' || beardId === 'corporate_tapered') return -14;
    return 1;
  }
  // clean_shaven
  if (beardId === 'clean_jawline') return 12;
  if (beardId === 'short_stubble') return -6;
  return -18;
}

function getMustacheDensityBonus(density: FacialHairDensityId, mustacheId: MustacheStyleId): number {
  if (density === 'clean_shaven') {
    return mustacheId === 'clean_lip' ? 12 : -18;
  }
  if (density === 'mustache_goatee') {
    if (mustacheId === 'classic_chevron' || mustacheId === 'subtle_handlebar') return 4;
    if (mustacheId === 'clean_lip') return -12;
    return 2;
  }
  if (density === 'stubble') {
    if (mustacheId === 'short_beardstache' || mustacheId === 'sculpted_natural') return 4;
    if (mustacheId === 'subtle_handlebar') return -5;
    return 0;
  }
  // full_beard
  if (mustacheId === 'sculpted_natural' || mustacheId === 'classic_chevron') return 3;
  if (mustacheId === 'clean_lip') return -14;
  return 1;
}

function getFocusBonus(
  focus: StyleFocusId,
  category: 'beard' | 'mustache' | 'hair',
  id: string
): number {
  if (focus === 'balanced_classic') {
    if (id === 'corporate_tapered' || id === 'sculpted_natural' || id === 'classic_side_part') {
      return 3;
    }
    return 0;
  }
  if (focus === 'sharpen_jawline') {
    if (
      (category === 'beard' && (id === 'boxed_beard' || id === 'short_stubble' || id === 'anchor_beard')) ||
      (category === 'mustache' && id === 'short_beardstache') ||
      (category === 'hair' && (id === 'textured_crop_fade' || id === 'sharp_buzz_lineup'))
    ) {
      return 4;
    }
    return 0;
  }
  if (focus === 'add_height') {
    if (
      (category === 'hair' && (id === 'volume_quiff_taper' || id === 'brushed_crew_cut')) ||
      (category === 'beard' && (id === 'extended_goatee' || id === 'anchor_beard'))
    ) {
      return 4;
    }
    if (category === 'hair' && id === 'sharp_buzz_lineup') return -4;
    return 0;
  }
  // low_maintenance
  if (
    id === 'short_stubble' ||
    id === 'clean_jawline' ||
    id === 'sculpted_natural' ||
    id === 'clean_lip' ||
    id === 'brushed_crew_cut' ||
    id === 'sharp_buzz_lineup'
  ) {
    return 5;
  }
  if (id === 'subtle_handlebar' || id === 'volume_quiff_taper' || id === 'boxed_beard') {
    return -4;
  }
  return 0;
}

const BEARD_META: Record<BeardStyleId, { minutes: number; days: number; guardMm: string }> = {
  boxed_beard: { minutes: 5, days: 4, guardMm: '6–10 mm' },
  short_stubble: { minutes: 3, days: 3, guardMm: '2.5–3.5 mm' },
  corporate_tapered: { minutes: 4, days: 5, guardMm: '4.5–7 mm' },
  extended_goatee: { minutes: 4, days: 3, guardMm: '4–6 mm' },
  anchor_beard: { minutes: 5, days: 2, guardMm: '3–5 mm' },
  clean_jawline: { minutes: 3, days: 1, guardMm: '0 mm' },
};

const MUSTACHE_META: Record<MustacheStyleId, { minutes: number; days: number; guardMm: string }> = {
  classic_chevron: { minutes: 3, days: 4, guardMm: '5–7 mm' },
  sculpted_natural: { minutes: 2, days: 4, guardMm: '3.5–5 mm' },
  short_beardstache: { minutes: 3, days: 3, guardMm: '4.5 mm / 2 mm' },
  subtle_handlebar: { minutes: 5, days: 4, guardMm: '7–10 mm' },
  clean_lip: { minutes: 2, days: 1, guardMm: '0 mm' },
};

const HAIRSTYLE_META: Record<HairstyleId, { minutes: number; days: number; guardMm: string }> = {
  textured_crop_fade: { minutes: 4, days: 18, guardMm: '1.5–4.5 mm' },
  classic_side_part: { minutes: 5, days: 24, guardMm: '3–6 mm' },
  volume_quiff_taper: { minutes: 6, days: 21, guardMm: '2–6 mm' },
  brushed_crew_cut: { minutes: 3, days: 18, guardMm: '3–9 mm' },
  medium_wavy_flow: { minutes: 5, days: 35, guardMm: 'Scissor taper' },
  sharp_buzz_lineup: { minutes: 2, days: 10, guardMm: '1.5–4.5 mm' },
};

export function analyzeStyleProfile(
  profile: StyleProfile,
  overrideSelection?: Partial<StyleSelection>
): StyleAnalysis {
  const beardIds = Object.keys(BEARD_META) as BeardStyleId[];
  const mustacheIds = Object.keys(MUSTACHE_META) as MustacheStyleId[];
  const hairstyleIds = Object.keys(HAIRSTYLE_META) as HairstyleId[];

  const beardsRaw = beardIds
    .map((id) => {
      const score = clampScore(
        BEARD_BASE[profile.faceShape][id] +
          getBeardDensityBonus(profile.density, id) +
          getFocusBonus(profile.focus, 'beard', id)
      );
      return {
        id,
        harmonyScore: score,
        maintenanceMinutes: BEARD_META[id].minutes,
        cadenceDays: BEARD_META[id].days,
        guardMm: BEARD_META[id].guardMm,
        isTopPick: false,
      };
    })
    .sort((a, b) => b.harmonyScore - a.harmonyScore);
  beardsRaw[0].isTopPick = true;

  const mustachesRaw = mustacheIds
    .map((id) => {
      const score = clampScore(
        MUSTACHE_BASE[profile.faceShape][id] +
          getMustacheDensityBonus(profile.density, id) +
          getFocusBonus(profile.focus, 'mustache', id)
      );
      return {
        id,
        harmonyScore: score,
        maintenanceMinutes: MUSTACHE_META[id].minutes,
        cadenceDays: MUSTACHE_META[id].days,
        guardMm: MUSTACHE_META[id].guardMm,
        isTopPick: false,
      };
    })
    .sort((a, b) => b.harmonyScore - a.harmonyScore);
  mustachesRaw[0].isTopPick = true;

  const hairstylesRaw = hairstyleIds
    .map((id) => {
      const score = clampScore(
        HAIRSTYLE_BASE[profile.faceShape][id] +
          HAIR_ADJUST[profile.hairType][id] +
          getFocusBonus(profile.focus, 'hair', id)
      );
      return {
        id,
        harmonyScore: score,
        maintenanceMinutes: HAIRSTYLE_META[id].minutes,
        cadenceDays: HAIRSTYLE_META[id].days,
        guardMm: HAIRSTYLE_META[id].guardMm,
        isTopPick: false,
      };
    })
    .sort((a, b) => b.harmonyScore - a.harmonyScore);
  hairstylesRaw[0].isTopPick = true;

  const selectedBeardId =
    overrideSelection?.beardId && beardsRaw.some((b) => b.id === overrideSelection.beardId)
      ? overrideSelection.beardId
      : beardsRaw[0].id;
  const selectedMustacheId =
    overrideSelection?.mustacheId &&
    mustachesRaw.some((m) => m.id === overrideSelection.mustacheId)
      ? overrideSelection.mustacheId
      : mustachesRaw[0].id;
  const selectedHairstyleId =
    overrideSelection?.hairstyleId &&
    hairstylesRaw.some((h) => h.id === overrideSelection.hairstyleId)
      ? overrideSelection.hairstyleId
      : hairstylesRaw[0].id;

  const activeBeard = beardsRaw.find((b) => b.id === selectedBeardId) ?? beardsRaw[0];
  const activeMustache =
    mustachesRaw.find((m) => m.id === selectedMustacheId) ?? mustachesRaw[0];
  const activeHairstyle =
    hairstylesRaw.find((h) => h.id === selectedHairstyleId) ?? hairstylesRaw[0];

  const overallHarmony = clampScore(
    activeBeard.harmonyScore * 0.36 +
      activeHairstyle.harmonyScore * 0.42 +
      activeMustache.harmonyScore * 0.22
  );

  const proportionScore = clampScore(
    (activeBeard.harmonyScore + activeHairstyle.harmonyScore) / 2
  );

  const dailyMinutes = Math.max(
    3,
    Math.min(
      14,
      Math.round(
        activeHairstyle.maintenanceMinutes +
          activeBeard.maintenanceMinutes * 0.65 +
          activeMustache.maintenanceMinutes * 0.35
      )
    )
  );

  const trimEveryDays =
    profile.density === 'clean_shaven'
      ? 2
      : Math.min(activeBeard.cadenceDays, activeMustache.cadenceDays);

  const protocol: GroomingProtocol = {
    overallHarmony,
    proportionScore,
    dailyMinutes,
    trimEveryDays,
    necklineRuleKey:
      selectedBeardId === 'clean_jawline'
        ? 'clean_under_jaw'
        : profile.faceShape === 'round' || profile.faceShape === 'square'
          ? 'two_finger_sharp'
          : 'natural_gradual',
    cheeklineRuleKey:
      selectedBeardId === 'clean_jawline'
        ? 'clean_cheek'
        : profile.faceShape === 'round' || profile.faceShape === 'diamond'
          ? 'crisp_diagonal'
          : profile.faceShape === 'oblong'
            ? 'natural_high'
            : 'soft_blended',
    sideburnsRuleKey:
      profile.faceShape === 'round' || profile.faceShape === 'heart'
        ? 'high_skin_taper'
        : profile.faceShape === 'oblong' || profile.faceShape === 'diamond'
          ? 'classic_temple_trim'
          : 'mid_taper_blend',
    eyebrowsRuleKey:
      profile.faceShape === 'square' || profile.faceShape === 'heart'
        ? 'structured_arch_trim'
        : 'natural_center_clean',
    skinCareRuleKey:
      profile.density === 'full_beard' || profile.density === 'mustache_goatee'
        ? 'oil_balm_spf'
        : profile.density === 'stubble'
          ? 'exfoliate_hydrate_spf'
          : 'matte_gel_spf',
    avoidKey: profile.faceShape,
  };

  return {
    profile,
    selection: {
      beardId: selectedBeardId,
      mustacheId: selectedMustacheId,
      hairstyleId: selectedHairstyleId,
    },
    beards: beardsRaw,
    mustaches: mustachesRaw,
    hairstyles: hairstylesRaw,
    protocol,
  };
}
