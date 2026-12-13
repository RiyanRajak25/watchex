'use client';

import Link from 'next/link';
import Image from 'next/image';
import { getImageUrl } from '@/lib/tmdb-utils';

export interface MediaProps {
  id: number;
  title?: string;
  name?: string;
  poster_path: string | null;
  vote_average?: number;
  media_type?: 'movie' | 'tv';
  release_date?: string;
  first_air_date?: string;
}

export default function MovieCard({ media }: { media: MediaProps }) {
  const isTV = media.media_type === 'tv' || (!media.media_type && Boolean(media.name) && !media.title);
  const title = media.title || media.name || 'Untitled';
  const year = (media.release_date || media.first_air_date || '').slice(0, 4);
  const rating = media.vote_average ?? 0;
  const posterUrl = media.poster_path ? getImageUrl(media.poster_path, 'w500') : null;

  return (
    <Link
      href={`/${isTV ? 'tv' : 'movie'}/${media.id}`}
      prefetch={false}
      aria-label={`View ${title} details`}
      className="group flex w-[150px] flex-shrink-0 flex-col gap-3 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black sm:w-[170px] md:w-[190px] lg:w-[200px]"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-md bg-zinc-900">
        {posterUrl ? (
          <Image
            src={posterUrl}
            alt=""
            fill
            sizes="(max-width: 640px) 150px, (max-width: 768px) 170px, (max-width: 1024px) 190px, 200px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center px-4 text-center text-sm text-white/50">
            Artwork unavailable
          </div>
        )}

        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-2.5">
          <span className="rounded-sm bg-black/70 px-2 py-1 text-[10px] font-medium text-white">
            {isTV ? 'Series' : 'Movie'}
          </span>
          {rating > 0 && (
            <span className="rounded-sm bg-black/70 px-2 py-1 text-xs font-medium text-white">
              <span aria-hidden="true">★ </span>
              {rating.toFixed(1)}
            </span>
          )}
        </div>

        <div className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-black/50 text-white">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="ml-0.5 h-5 w-5">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </div>
      </div>

      <div className="min-w-0">
        <h3 className="truncate text-sm font-medium text-white transition-colors group-hover:text-white/75 md:text-base">
          {title}
        </h3>
        {year && <p className="mt-1 text-sm text-white/50">{year}</p>}
      </div>
    </Link>
  );
}
