// src/components/Player.tsx — 4 embed sources + unsandboxed iframe
const SOURCES: { name: string; target?: 'both' | 'movie' | 'tv'; getUrl: (p: PlayerProps, s: number, e: number) => string }[] = [
  {
    name: 'Best(try VIP 1)',
    target: 'both',
    getUrl: (p: PlayerProps, s: number, e: number) =>
      p.type === 'movie'
        ? `https://www.2embed.cc/embed/${p.tmdbId}`
        : `https://www.2embed.cc/embedtv/${p.tmdbId}&s=${s}&e=${e}`
  },
  {
    name: 'Upcloud 1',
    target: 'both',
    getUrl: (p: PlayerProps, s: number, e: number) =>
      p.type === 'movie'
        ? `https://vidsrc.cc/v2/embed/movie/${p.tmdbId}?autoPlay=false`
        : `https://vidsrc.cc/v2/embed/tv/${p.tmdbId}/${s}/${e}?autoPlay=false`
  },
  {
    name: 'Upcloud 2',
    target: 'both',
    getUrl: (p: PlayerProps, s: number, e: number) =>
      p.type === 'movie'
        ? `https://vidsrc.cc/v3/embed/movie/${p.tmdbId}?autoPlay=false`
        : `https://vidsrc.cc/v3/embed/tv/${p.tmdbId}/${s}/${e}?autoPlay=false`
  },
  {
    name: 'vidking',
    target: 'both',
    getUrl: (p: PlayerProps, s: number, e: number) =>
      p.type === 'movie'
        ? `https://www.vidking.net/embed/movie/${p.tmdbId}?color=e81cff`
        : `https://www.vidking.net/embed/tv/${p.tmdbId}/${s}/${e}?color=e81cff&episodeSelector=true&nextEpisode=true`
  }
]

function StreamFrame() {
  return (
        {/* Player iframe */}
        <div className="w-full aspect-video bg-black rounded-xl overflow-hidden border border-white/10 shadow-2xl relative">
          <iframe
            key={`${activeServer}-${currentSeason}-${currentEpisode}`}
            src={availableSources[activeServer]?.getUrl(props, currentSeason, currentEpisode) || ''}
            title={`${props.mediaDetails?.title || props.mediaDetails?.name || 'Media'} — ${availableSources[activeServer]?.name || 'Player'}`}
            allowFullScreen
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            referrerPolicy="origin"
            className="absolute inset-0 w-full h-full border-0"
          />
        </div>

        {/* VIP 1 Recommendation Label */}
  );
}
