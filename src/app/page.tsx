import { getTrending, getPopular, getTopRated } from "@/lib/tmdb";
import HeroBanner from "@/components/HeroBanner";
import MediaCarousel from "@/components/MediaCarousel";

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [trendingAll, popularMovies, popularTv, topRatedMovies] = await Promise.all([
    getTrending('all', 'day'),
    getPopular('movie'),
    getPopular('tv'),
    getTopRated('movie')
  ]);

  const rawHeroItems = trendingAll?.results?.slice(0, 5) || [];
  const hasCatalogData = [trendingAll, popularMovies, popularTv, topRatedMovies].some(
    (response) => Array.isArray(response?.results) && response.results.length > 0
  );
  
  // Fetch full details for the hero items to get their background video trailers
  const heroItems = await Promise.all(
    rawHeroItems.map(async (item: any) => {
      const type = item.media_type === 'tv' ? 'tv' : 'movie';
      try {
        const { getDetails } = await import('@/lib/tmdb');
        const details = await getDetails(type, item.id);
        return { ...item, videos: details?.videos };
      } catch {
        return item;
      }
    })
  );

  return (
    <main className="min-h-screen flex flex-col bg-background pb-20">
      <HeroBanner items={heroItems} />

      {!hasCatalogData && (
        <section role="status" className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
          <h1 className="text-2xl font-bold text-white">Catalog unavailable</h1>
          <p className="mt-3 max-w-xl text-gray-400">
            We couldn’t load titles right now. Check that a TMDB credential
            (TMDB_ACCESS_TOKEN, NEXT_PUBLIC_TMDB_ACCESS_TOKEN, or
            NEXT_PUBLIC_TMDB_API_KEY) is set in your deployment environment, then
            try again.
          </p>
        </section>
      )}
      
      <div className="flex flex-col gap-2 -mt-10 relative z-20">
        <MediaCarousel 
          title="Trending Today" 
          items={trendingAll?.results?.slice(1, 21) || []} 
        />
        <MediaCarousel 
          title="Popular Movies" 
          items={popularMovies?.results || []} 
        />
        <MediaCarousel 
          title="Popular TV Shows" 
          items={popularTv?.results || []} 
        />
        <MediaCarousel 
          title="Top Rated Classics" 
          items={topRatedMovies?.results || []} 
        />
      </div>
    </main>
  );
}
