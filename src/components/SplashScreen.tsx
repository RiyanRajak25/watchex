'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const STREAKS_COUNT = 30;
const MONOCHROME_SHADES = ['#ffffff', '#e5e5e5', '#bdbdbd', '#808080', '#404040', '#171717'];

export function SplashScreen() {
  const [isComplete, setIsComplete] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const logoTextRef = useRef<SVGTextElement>(null);

  useLayoutEffect(() => {
    if (!containerRef.current || !logoTextRef.current) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsComplete(true);
      return;
    }

    const streaks = containerRef.current.querySelectorAll<HTMLElement>('.streak');
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        onComplete: () => setIsComplete(true),
      });

      gsap.set(streaks, { scaleY: 0, transformOrigin: 'top center', opacity: 1 });

      timeline
        .to(streaks, {
          scaleY: 1,
          duration: 0.3,
          stagger: {
            each: 0.02,
            from: 'random',
          },
          ease: 'power3.inOut',
          force3D: true,
        })
        .to(
          streaks,
          {
            backgroundColor: '#171717',
            scaleX: 0.05,
            opacity: 0.2,
            duration: 0.8,
            ease: 'power3.out',
            force3D: true,
          },
          '+=0.1'
        )
        .to(
          logoTextRef.current,
          {
            strokeDashoffset: 0,
            duration: 1.6,
            ease: 'power2.inOut',
          },
          '-=0.6'
        )
        .to(logoTextRef.current, {
          fill: '#ffffff',
          duration: 0.4,
          ease: 'expo.out',
          force3D: true,
        })
        .to(
          containerRef.current,
          {
            scale: 5,
            opacity: 0,
            duration: 1.2,
            ease: 'power4.in',
            force3D: true,
          },
          '+=0.8'
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  if (isComplete) return null;

  return (
    <>
      <style>{`
        .logo-text {
          fill: transparent;
          stroke: #f5f5f5;
          stroke-width: 2px;
          stroke-dasharray: 1200;
          stroke-dashoffset: 1200;
          will-change: stroke-dashoffset, fill;
        }
      `}</style>

      <div
        ref={containerRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9999999] flex items-center justify-center overflow-hidden bg-[#050505]"
        style={{ willChange: 'transform, opacity' }}
      >
        <div className="pointer-events-none absolute inset-0 z-10 flex h-full w-full">
          {Array.from({ length: STREAKS_COUNT }, (_, index) => (
            <div
              key={index}
              className="streak h-full flex-shrink-0"
              style={{
                width: `${100 / STREAKS_COUNT}%`,
                backgroundColor: MONOCHROME_SHADES[(index * 7 + 3) % MONOCHROME_SHADES.length],
              }}
            />
          ))}
        </div>

        <div className="pointer-events-none relative z-50 w-full mix-blend-screen px-4">
          <svg viewBox="0 0 1000 200" className="mx-auto h-auto w-full max-w-6xl drop-shadow-2xl">
            <text
              ref={logoTextRef}
              x="50%"
              y="55%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="logo-text text-7xl font-black uppercase tracking-[0.2em] md:text-8xl lg:text-[140px]"
              style={{ fontFamily: "'Inter', 'Monument Extended', 'Syncopate', sans-serif" }}
            >
              WATCHEX
            </text>
          </svg>
        </div>
      </div>
    </>
  );
}
