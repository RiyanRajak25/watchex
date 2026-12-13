'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { getImageUrl } from '@/lib/tmdb-utils';
import TrailerModal from '@/components/TrailerModal';

interface HeroItem {
  id: number;
  title?: string;
  name?: string;
  media_type?: 'movie' | 'tv';
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
  overview?: string;
  backdrop_path?: string | null;
  genre_ids?: number[];
  videos?: {
    results?: Array<{ type: string; site: string; key: string }>;
  };
}

const PREVIEW_DURATION_SECONDS = 45;
const PREVIEW_DURATION_MS = PREVIEW_DURATION_SECONDS * 1000;

export default function HeroBanner({ items }: { items: HeroItem[] }) {
  const [active, setActive] = useState(0);
  const [rotationEnabled, setRotationEnabled] = useState(true);
  const [isBackgroundHovered, setIsBackgroundHovered] = useState(false);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const trailerFrameRef = useRef<HTMLIFrameElement>(null);
  const remainingPreviewMsRef = useRef(PREVIEW_DURATION_MS);

  const next = useCallback(() => {
    setActive((current) => (current + 1) % items.length);
  }, [items.length]);

  const previous = useCallback(() => {
    setActive((current) => (current - 1 + items.length) % items.length);
  }, [items.length]);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches) setRotationEnabled(false);

    const handlePreferenceChange = (event: MediaQueryListEvent) => {
      setRotationEnabled(!event.matches);
    };

    preference.addEventListener('change', handlePreferenceChange);
    return () => preference.removeEventListener('change', handlePreferenceChange);
  }, []);

  useEffect(() => {
    setVideoReady(false);
    setIsTrailerOpen(false);
    remainingPreviewMsRef.current = PREVIEW_DURATION_MS;
  }, [active]);

  const media = items[active];
  const trailer = media?.videos?.results?.find(
    (video) => video.type === 'Trailer' && video.site === 'YouTube'
  );
  const isPreviewPaused = isBackgroundHovered || isTrailerOpen || !rotationEnabled;
  const canRotate = rotationEnabled && !isBackgroundHovered && !isTrailerOpen && (!trailer || videoReady);

  const sendTrailerCommand = useCallback((func: 'pauseVideo' | 'playVideo') => {
    trailerFrameRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func, args: [] }),
      'https://www.youtube.com'
    );
  }, []);

  useEffect(() => {
    if (!videoReady) return;
    sendTrailerCommand(isPreviewPaused ? 'pauseVideo' : 'playVideo');
  }, [active, isPreviewPaused, sendTrailerCommand, videoReady]);

  useEffect(() => {
    if (!canRotate || items.length <= 1) return;

    const duration = remainingPreviewMsRef.current;
    const startedAt = performance.now();
    const timeout = window.setTimeout(() => {
      remainingPreviewMsRef.current = PREVIEW_DURATION_MS;
      next();
    }, duration);

    return () => {
      window.clearTimeout(timeout);
      remainingPreviewMsRef.current = Math.max(0, duration - (performance.now() - startedAt));
    };
  }, [active, canRotate, items.length, next]);

  if (!items.length || !media) return null;

  const isTV = media.media_type === 'tv' || (!media.title && Boolean(media.name));
  const title = media.title || media.name || 'Featured title';
  const year = (media.release_date || media.first_air_date || '').slice(0, 4);
  const rating = media.vote_average ?? 0;
  const href = `/${isTV ? 'tv' : 'movie'}/${media.id}`;

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured titles"
      className="relative flex min-h-[620px] h-[82svh] max-h-[900px] w-full items-end overflow-hidden bg-[#080808] md:min-h-[680px]"
    >
      {items.map((item, index) => {
        const itemTitle = item.title || item.name || 'Featured title';
        const itemTrailer = item.videos?.results?.find(
          (video) => video.type === 'Trailer' && video.site === 'YouTube'
        );
        const isActive = index === active;

        return (
          <div
            key={item.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ${
              isActive ? 'z-0 opacity-100' : 'z-0 opacity-0'
            }`}
          >
            {item.backdrop_path && (
              <Image
                src={getImageUrl(item.backdrop_path, 'original')!}
                alt=""
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover object-center"
              />
            )}
            {isActive && itemTrailer && (
              <div
                className={`absolute inset-0 overflow-hidden transition-opacity duration-300 ${
                  isBackgroundHovered ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <iframe
                  ref={trailerFrameRef}
                  src={`https://www.youtube.com/embed/${itemTrailer.key}?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&playsinline=1&enablejsapi=1&start=0&end=${PREVIEW_DURATION_SECONDS}`}
                  title={`${itemTitle} trailer`}
                  className="absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  onLoad={() => setVideoReady(true)}
                />
              </div>
            )}
          </div>
        );
      })}

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-black/90 via-black/55 to-transparent" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

      <div
        aria-hidden="true"
        className="pointer-events-auto absolute inset-0 z-[15]"
        onMouseEnter={() => setIsBackgroundHovered(true)}
        onMouseLeave={() => setIsBackgroundHovered(false)}
      />

      <div className="pointer-events-none relative z-20 mx-auto mb-24 w-full max-w-7xl px-6 md:mb-28 md:px-12">
        <div className="pointer-events-auto flex w-fit items-center gap-3 text-sm text-white/75">
          <span className="font-medium text-white">{isTV ? 'Series' : 'Movie'}</span>
          {year && <span>{year}</span>}
          {rating > 0 && (
            <span className="inline-flex items-center gap-1 border-l border-white/25 pl-3">
              <span aria-hidden="true">★</span>
              <span>{rating.toFixed(1)}</span>
            </span>
          )}
        </div>

        <h1 className="pointer-events-auto mt-4 w-fit max-w-4xl font-heading text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl">
          {title}
        </h1>

        {media.overview && (
          <p className="pointer-events-auto mt-5 w-fit max-w-2xl text-sm leading-6 text-white/75 md:text-base md:leading-7">
            {media.overview}
          </p>
        )}

        {media.genre_ids && media.genre_ids.length > 0 && (
          <p className="pointer-events-auto mt-4 w-fit text-sm text-white/60">
            {media.genre_ids.slice(0, 3).map((genreId) => GENRE_MAP[genreId] || genreId).join(' · ')}
          </p>
        )}

        <div className="pointer-events-auto mt-7 flex w-fit flex-wrap items-center gap-3">
          <Link
            href={href}
            className="inline-flex min-h-11 items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-white/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            View title
            <span aria-hidden="true">→</span>
          </Link>
          {trailer && (
            <button
              type="button"
              onClick={() => setIsTrailerOpen(true)}
              className="inline-flex min-h-11 items-center rounded-md border border-white/40 bg-black/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              View trailer
            </button>
          )}
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-6 right-6 z-30 flex items-center justify-between md:bottom-8 md:left-12 md:right-12">
        <div className="pointer-events-auto flex w-fit items-center gap-2" role="group" aria-label="Choose featured title">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Show ${item.title || item.name || 'featured title'}`}
              aria-pressed={index === active}
              onClick={() => setActive(index)}
              className={`h-1 rounded-full transition-all ${
                index === active ? 'w-8 bg-white' : 'w-4 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

        <div className="pointer-events-auto flex w-fit items-center gap-3">
          <button
            type="button"
            aria-label={rotationEnabled ? 'Pause featured previews' : 'Resume featured previews'}
            aria-pressed={!rotationEnabled}
            onClick={() => setRotationEnabled((enabled) => !enabled)}
            className="rounded px-2 py-1 text-xs font-medium text-white/75 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {rotationEnabled ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            aria-label="Previous featured title"
            onClick={previous}
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:inline-flex"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            aria-label="Next featured title"
            onClick={next}
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:inline-flex"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 h-px bg-white/20">
        <div
          key={active}
          className="animate-progress-bar h-full bg-white"
          style={{ animationPlayState: canRotate ? 'running' : 'paused' }}
        />
      </div>

      <TrailerModal
        youtubeKey={trailer?.key || ''}
        title={`${title} trailer`}
        isOpen={isTrailerOpen}
        onOpenChange={setIsTrailerOpen}
      />
    </section>
  );
}

const GENRE_MAP: Record<number, string> = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Science fiction',
  10770: 'TV movie',
  53: 'Thriller',
  10752: 'War',
  37: 'Western',
  10759: 'Action & adventure',
  10762: 'Kids',
  10763: 'News',
  10764: 'Reality',
  10765: 'Sci-fi & fantasy',
  10766: 'Soap',
  10767: 'Talk',
  10768: 'War & politics',
};
