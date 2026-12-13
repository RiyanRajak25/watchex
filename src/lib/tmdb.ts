import 'server-only';

const TMDB_ACCESS_TOKEN = process.env.TMDB_ACCESS_TOKEN || process.env.NEXT_PUBLIC_TMDB_ACCESS_TOKEN;
const TMDB_API_KEY = process.env.TMDB_API_KEY || process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes per warm instance
const MAX_CACHE_ENTRIES = 150;

const memoryCache = new Map<string, { data: any; expiresAt: number }>();
const inFlightRequests = new Map<string, Promise<any>>();

function getCached(key: string) {
  const entry = memoryCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    memoryCache.delete(key);
    return null;
  }
  // Refresh LRU recency
  memoryCache.delete(key);
  memoryCache.set(key, entry);
  return entry.data;
}

function setCached(key: string, data: any) {
  if (memoryCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = memoryCache.keys().next().value;
    if (oldestKey !== undefined) {
      memoryCache.delete(oldestKey);
    }
  }
  memoryCache.set(key, { data, expiresAt: Date.now() + CACHE_TTL_MS });
}

interface FetchTMDBOptions {
  cacheable?: boolean;
}

export const fetchTMDB = async (
  endpoint: string,
  params: Record<string, string> = {},
  options: FetchTMDBOptions = {}
) => {
  if (!TMDB_ACCESS_TOKEN && !TMDB_API_KEY) {
    console.warn(`TMDB credentials are missing. Skipping fetch for ${endpoint}`);
    return { results: [] };
  }

  const { cacheable = true } = options;
  const queryParams = new URLSearchParams({
    ...params,
    ...(!TMDB_ACCESS_TOKEN && TMDB_API_KEY ? { api_key: TMDB_API_KEY } : {}),
  }).toString();
  const url = `${BASE_URL}${endpoint}${queryParams ? `?${queryParams}` : ''}`;

  if (cacheable) {
    const cached = getCached(url);
    if (cached !== null) return cached;
  }

  const pending = inFlightRequests.get(url);
  if (pending) return pending;

  const requestPromise = (async () => {
    try {
      const response = await fetch(url, {
        headers: {
          ...(TMDB_ACCESS_TOKEN ? { Authorization: `Bearer ${TMDB_ACCESS_TOKEN}` } : {}),
          'Content-Type': 'application/json',
          accept: 'application/json'
        },
        // Bypass Next.js Data Cache to avoid Vercel Runtime Cache write spikes;
        // reuse warm-instance memoryCache instead.
        cache: 'no-store',
      });

      if (!response.ok) {
        console.error(`TMDB fetch error: ${response.status} ${response.statusText} on ${endpoint}`);
        return { results: [] };
      }

      const data = await response.json();
      if (cacheable && data) {
        setCached(url, data);
      }
      return data;
    } catch (error) {
      console.error(`Fetch failed for TMDB ${endpoint}.`, error);
      return { results: [] };
    } finally {
      inFlightRequests.delete(url);
    }
  })();

  inFlightRequests.set(url, requestPromise);
  return requestPromise;
};

export const getTrending = async (type: 'movie' | 'tv' | 'all' = 'all', timeWindow: 'day' | 'week' = 'day') => {
  return fetchTMDB(`/trending/${type}/${timeWindow}`);
};

export const getPopular = async (type: 'movie' | 'tv') => {
  return fetchTMDB(`/${type}/popular`);
};

export const getTopRated = async (type: 'movie' | 'tv') => {
  return fetchTMDB(`/${type}/top_rated`);
};

export const getVideos = async (type: 'movie' | 'tv', id: string | number) => {
  const cleanId = String(id).trim();
  if (!/^\d+$/.test(cleanId)) return { results: [] };
  return fetchTMDB(`/${type}/${cleanId}/videos`);
};

export const getDetails = async (type: 'movie' | 'tv', id: string) => {
  const cleanId = String(id).trim();
  if (!/^\d+$/.test(cleanId)) return null;
  const data = await fetchTMDB(`/${type}/${cleanId}`, { append_to_response: 'credits,videos,recommendations' });
  if (!data || !data.id) return null;
  return data;
};

export const searchMedia = async (query: string, page: number = 1) => {
  const normalized = query.trim().slice(0, 100);
  if (!normalized) return { results: [] };
  return fetchTMDB(
    '/search/multi',
    { query: normalized, page: page.toString(), include_adult: 'false' },
    { cacheable: false }
  );
};
