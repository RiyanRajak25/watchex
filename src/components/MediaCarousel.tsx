import MovieCard, { type MediaProps } from './MovieCard';

interface MediaCarouselProps {
  title: string;
  items: MediaProps[];
  viewAllLink?: string;
}

export default function MediaCarousel({ title, items, viewAllLink }: MediaCarouselProps) {
  if (!items || items.length === 0) return null;

  return (
    <section className="relative z-20 flex w-full max-w-full flex-col gap-4 overflow-hidden py-7">
      <div className="flex items-end justify-between px-5 md:px-12">
        <h2 className="font-heading text-xl font-semibold tracking-tight text-white md:text-2xl">
          {title}
        </h2>
        {viewAllLink && (
          <a href={viewAllLink} className="group flex items-center gap-1 text-sm text-white/60 transition-colors hover:text-white">
            View all <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        )}
      </div>
      <div className="scrollbar-hide flex snap-x gap-4 overflow-x-auto px-5 py-2 md:gap-5 md:px-12">
        {items.map((item) => (
          <div key={item.id} className="snap-start">
            <MovieCard media={item} />
          </div>
        ))}
      </div>
    </section>
  );
}
