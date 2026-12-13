import 'server-only';

const TMDB_ACCESS_TOKEN = process.env.TMDB_ACCESS_TOKEN || process.env.NEXT_PUBLIC_TMDB_ACCESS_TOKEN;
const TMDB_API_KEY = process.env.TMDB_API_KEY || process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

export const fetchTMDB = async (endpoint: string, params: Record<string, string> = {}) => {
  if (!TMDB_ACCESS_TOKEN && !TMDB_API_KEY) {
    console.warn(`TMDB credentials are missing. Skipping fetch for ${endpoint}`);
    return { results: [] };
  }
  const queryParams = new URLSearchParams({
    ...params,
    ...(!TMDB_ACCESS_TOKEN && TMDB_API_KEY ? { api_key: TMDB_API_KEY } : {}),
  }).toString();
  const url = `${BASE_URL}${endpoint}${queryParams ? `?${queryParams}` : ''}`;
  
  try {
    const response = await fetch(url, {
      headers: {
        ...(TMDB_ACCESS_TOKEN ? { Authorization: `Bearer ${TMDB_ACCESS_TOKEN}` } : {}),
        'Content-Type': 'application/json',
        accept: 'application/json'
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      console.error(`TMDB fetch error: ${response.status} ${response.statusText} on ${endpoint}`);
      return { results: [] };
    }

    return response.json();
  } catch (error) {
    console.error(`Fetch failed for TMDB ${endpoint}.`, error);
    return { results: [] };
  }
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

export const getDetails = async (type: 'movie' | 'tv', id: string) => {
  return fetchTMDB(`/${type}/${id}`, { append_to_response: 'credits,videos,recommendations' });
};

export const searchMedia = async (query: string, page: number = 1) => {
  return fetchTMDB('/search/multi', { query, page: page.toString(), include_adult: 'false' });
};
