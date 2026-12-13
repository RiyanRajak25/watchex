'use client';

import { useEffect, useState } from 'react';

export function SplashScreen() {
  const [isFading, setIsFading] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const fadeTimeout = window.setTimeout(() => setIsFading(true), 450);
    const removeTimeout = window.setTimeout(() => setIsComplete(true), 750);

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
      <div className="flex items-center gap-3 text-white">
        <span className="h-px w-8 bg-white/50" />
        <span className="text-sm font-semibold tracking-[0.18em]">WatchEX</span>
        <span className="h-px w-8 bg-white/50" />
      </div>
    </div>
  );
}
