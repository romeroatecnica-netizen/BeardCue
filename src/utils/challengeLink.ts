import { getCanonicalUrl } from '../config/seo';
import type {
  BeardStyleId,
  ChallengePayload,
  FaceShapeId,
  FacialHairDensityId,
  HairstyleId,
  HairTypeId,
  LangCode,
  MustacheStyleId,
  StyleFocusId,
  StyleProfile,
  StyleSelection,
} from '../types/style';

const VALID_FACES: FaceShapeId[] = ['oval', 'round', 'square', 'oblong', 'diamond', 'heart'];
const VALID_HAIR: HairTypeId[] = ['straight', 'wavy', 'curly', 'fine'];
const VALID_DENSITY: FacialHairDensityId[] = [
  'full_beard',
  'stubble',
  'mustache_goatee',
  'clean_shaven',
];
const VALID_FOCUS: StyleFocusId[] = [
  'balanced_classic',
  'sharpen_jawline',
  'add_height',
  'low_maintenance',
];
const VALID_BEARDS: BeardStyleId[] = [
  'boxed_beard',
  'short_stubble',
  'corporate_tapered',
  'extended_goatee',
  'anchor_beard',
  'clean_jawline',
];
const VALID_MUSTACHES: MustacheStyleId[] = [
  'classic_chevron',
  'sculpted_natural',
  'short_beardstache',
  'subtle_handlebar',
  'clean_lip',
];
const VALID_HAIRSTYLES: HairstyleId[] = [
  'textured_crop_fade',
  'classic_side_part',
  'volume_quiff_taper',
  'brushed_crew_cut',
  'medium_wavy_flow',
  'sharp_buzz_lineup',
];

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (const b of bytes) {
    binary += String.fromCharCode(b);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(encoded: string): string {
  const base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeChallengeHash(
  profile: StyleProfile,
  selection: StyleSelection,
  score: number,
  challengerName?: string
): string {
  const payload: ChallengePayload = {
    v: 1,
    f: profile.faceShape,
    h: profile.hairType,
    d: profile.density,
    o: profile.focus,
    b: selection.beardId,
    m: selection.mustacheId,
    s: selection.hairstyleId,
    sc: Math.round(score),
    ts: Date.now(),
  };
  if (challengerName && challengerName.trim()) {
    payload.n = challengerName.trim().slice(0, 28);
  }
  return `c=${toBase64Url(JSON.stringify(payload))}`;
}

export function decodeChallengeHash(hash: string): ChallengePayload | null {
  try {
    if (!hash) return null;
    const cleaned = hash.startsWith('#') ? hash.slice(1) : hash;
    const cIndex = cleaned.indexOf('c=');
    if (cIndex === -1) return null;
    const rawToken = cleaned.slice(cIndex + 2).split('&')[0];
    if (!rawToken) return null;

    const parsed = JSON.parse(fromBase64Url(rawToken)) as Partial<ChallengePayload>;
    if (
      parsed.v !== 1 ||
      !parsed.f ||
      !VALID_FACES.includes(parsed.f) ||
      !parsed.h ||
      !VALID_HAIR.includes(parsed.h) ||
      !parsed.d ||
      !VALID_DENSITY.includes(parsed.d) ||
      !parsed.o ||
      !VALID_FOCUS.includes(parsed.o) ||
      !parsed.b ||
      !VALID_BEARDS.includes(parsed.b) ||
      !parsed.m ||
      !VALID_MUSTACHES.includes(parsed.m) ||
      !parsed.s ||
      !VALID_HAIRSTYLES.includes(parsed.s) ||
      typeof parsed.sc !== 'number'
    ) {
      return null;
    }

    return {
      v: 1,
      f: parsed.f,
      h: parsed.h,
      d: parsed.d,
      o: parsed.o,
      b: parsed.b,
      m: parsed.m,
      s: parsed.s,
      sc: Math.max(50, Math.min(99, Math.round(parsed.sc))),
      n: typeof parsed.n === 'string' ? parsed.n.slice(0, 28) : undefined,
      ts: typeof parsed.ts === 'number' ? parsed.ts : Date.now(),
    };
  } catch {
    return null;
  }
}

export function buildCanonicalShareUrl(
  lang: LangCode,
  profile: StyleProfile,
  selection: StyleSelection,
  score: number,
  challengerName?: string
): string {
  const base = getCanonicalUrl(lang);
  const hash = encodeChallengeHash(profile, selection, score, challengerName);
  return `${base}#${hash}`;
}

export function buildWhatsAppShareHref(shareMessage: string): string {
  return `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;
}
