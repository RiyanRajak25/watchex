'use client';

import { useEffect, useState } from 'react';

const STRIPE_COUNT = 28;
const STRIPE_SHADES = ['#ffffff', '#d4d4d4', '#a3a3a3', '#737373', '#404040', '#171717'];

export function SplashScreen() {
  const [isFading, setIsFading] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fadeTimeout = window.setTimeout(() => setIsFading(true), reducedMotion ? 0 : 1100);
    const removeTimeout = window.setTimeout(() => setIsComplete(true), reducedMotion ? 300 : 1450);

    return () => {
      window.clearTimeout(fadeTimeout);
      window.clearTimeout(removeTimeout);
    };
  }, []);

  if (isComplete) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999999] flex items-center justify-center bg-[#050505] transition-opacity duration-300 ${
        isFading ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="splash-stripes absolute inset-0 flex">
        {Array.from({ length: STRIPE_COUNT }, (_, index) => (
          <span
            key={index}
            className="splash-stripe h-full"
            style={{
              width: `${100 / STRIPE_COUNT}%`,
              backgroundColor: STRIPE_SHADES[index % STRIPE_SHADES.length],
              animationDelay: `${index * 22}ms`,
            }}
          />
        ))}
      </div>
      <div className="relative z-10 bg-black/85 px-6 py-3 text-white">
        <span className="text-lg font-semibold tracking-[0.24em]">WatchEX</span>
      </div>
    </div>
  );
}
