export const OFFICIAL_VSL_URL = 'https://youtu.be/qT8vpv8ECZY';
export const OFFICIAL_CHECKOUT_URL =
  'https://pay.cakto.com.br/emrczj3_1450662?affiliate=PpNoPy2C';

const PRESERVED_TRACKING_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'fbclid',
  'gclid',
  'src',
  'sck',
] as const;

export function parseYouTubeVideoId(url: string): string | null {
  try {
    const parsed = new URL(url.trim());
    if (parsed.hostname === 'youtu.be' || parsed.hostname.endsWith('.youtu.be')) {
      const id = parsed.pathname.replace(/^\/+/, '').split('/')[0];
      return id || null;
    }
    if (parsed.hostname.includes('youtube.com') || parsed.hostname.includes('youtube-nocookie.com')) {
      if (parsed.pathname.startsWith('/embed/')) {
        const id = parsed.pathname.replace('/embed/', '').split('/')[0];
        return id || null;
      }
      const vParam = parsed.searchParams.get('v');
      return vParam || null;
    }
    return null;
  } catch {
    return null;
  }
}

export function buildYouTubeEmbedUrl(videoUrl: string = OFFICIAL_VSL_URL): string {
  const videoId = parseYouTubeVideoId(videoUrl) || 'qT8vpv8ECZY';
  return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1&iv_load_policy=3`;
}

export function buildYouTubeThumbnailUrl(
  videoUrl: string = OFFICIAL_VSL_URL,
  quality: 'sddefault' | 'hqdefault' = 'sddefault',
): string {
  const videoId = parseYouTubeVideoId(videoUrl) || 'qT8vpv8ECZY';
  return `https://i.ytimg.com/vi/${videoId}/${quality}.jpg`;
}

export function buildCheckoutUrl(
  baseUrl: string = OFFICIAL_CHECKOUT_URL,
  currentSearch: string = '',
): string {
  if (!currentSearch || !currentSearch.trim()) {
    return baseUrl;
  }

  try {
    const target = new URL(baseUrl);
    const incoming = new URLSearchParams(
      currentSearch.startsWith('?') ? currentSearch : `?${currentSearch}`,
    );

    for (const key of PRESERVED_TRACKING_PARAMS) {
      const value = incoming.get(key);
      if (value && value.trim()) {
        target.searchParams.set(key, value.trim());
      }
    }

    return target.toString();
  } catch {
    return baseUrl;
  }
}
