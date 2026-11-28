export const AMAZON_AFFILIATE_TAG = 'bastelar-21';
export const AMAZON_ES_ORIGIN = 'https://www.amazon.es';

/**
 * Builds an Amazon Spain search URL guaranteed to point to https://www.amazon.es
 * and include tag=bastelar-21.
 */
export function buildAmazonEsSearchUrl(searchQuery: string): string {
  const url = new URL('/s', AMAZON_ES_ORIGIN);
  url.searchParams.set('k', searchQuery.trim());
  url.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
  return url.toString();
}

/**
 * Forces any Amazon link or search query onto https://www.amazon.es with tag=bastelar-21.
 */
export function enforceAmazonEsAffiliateUrl(urlOrQuery: string): string {
  try {
    const trimmed = urlOrQuery.trim();
    if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
      return buildAmazonEsSearchUrl(trimmed);
    }
    const parsed = new URL(trimmed);
    const forced = new URL(parsed.pathname + parsed.search, AMAZON_ES_ORIGIN);
    forced.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
    return forced.toString();
  } catch {
    return buildAmazonEsSearchUrl(urlOrQuery);
  }
}

export type GroomingProductId =
  | 'beard_oil_balm'
  | 'precision_trimmer'
  | 'boar_brush_comb'
  | 'matte_hair_clay'
  | 'facial_cleanser_spf';

export interface GroomingProductItem {
  id: GroomingProductId;
  amazonEsQuery: string;
  relevantDensities: ('full_beard' | 'stubble' | 'mustache_goatee' | 'clean_shaven')[];
}

export const GROOMING_PRODUCTS: GroomingProductItem[] = [
  {
    id: 'precision_trimmer',
    amazonEsQuery: 'recortadora barba precision hombre',
    relevantDensities: ['full_beard', 'stubble', 'mustache_goatee', 'clean_shaven'],
  },
  {
    id: 'beard_oil_balm',
    amazonEsQuery: 'aceite balsamo barba hidratante hombre',
    relevantDensities: ['full_beard', 'stubble', 'mustache_goatee'],
  },
  {
    id: 'boar_brush_comb',
    amazonEsQuery: 'cepillo barba cerdas jabali peine madera',
    relevantDensities: ['full_beard', 'mustache_goatee'],
  },
  {
    id: 'matte_hair_clay',
    amazonEsQuery: 'cera arcilla mate pelo hombre',
    relevantDensities: ['full_beard', 'stubble', 'mustache_goatee', 'clean_shaven'],
  },
  {
    id: 'facial_cleanser_spf',
    amazonEsQuery: 'limpiador crema hidratante facial hombre spf',
    relevantDensities: ['full_beard', 'stubble', 'mustache_goatee', 'clean_shaven'],
  },
];
