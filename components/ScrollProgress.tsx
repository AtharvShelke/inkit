'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useScene } from '@/components/motion/SceneContext';

export function ScrollProgress() {
  const pathname = usePathname();
  const [scrollProgress, setScrollProgress] = useState(0);
  const { scenes, activeSceneIndex, activeSceneId } = useScene();

  useEffect(() => {
    if (pathname === '/' || pathname?.startsWith('/admin') || pathname?.startsWith('/docs')) return;
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentProgress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(currentProgress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [pathname]);

  const scrollToScene = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (pathname === '/' || pathname?.startsWith('/admin') || pathname?.startsWith('/docs')) return null;

  return (
    <>
      {/* 1. 2px Emerald Top Bar (Fades in only when scrolling past hero) */}
      <div
        className={`fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-white/[0.05] transition-opacity duration-300 ${scrollProgress > 1 ? 'opacity-100' : 'opacity-0'}`}
        aria-hidden="true"
      >
        <div
          className="h-full bg-[#22A9A2] transition-all duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* 2. Hairline 2px Vertical Progress Line with Section Ticks (Hidden on hero, subtle when scrolling) */}
      {scenes.length > 1 && (
        <nav
          aria-label="Scene navigation"
          className={`fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center select-none transition-opacity duration-300 ${scrollProgress > 4 ? 'opacity-35 hover:opacity-90' : 'opacity-0 pointer-events-none'}`}
        >
          <div className="relative h-32 w-[2px] bg-white/10 rounded-full">
            {/* Active progress indicator */}
            <div
              className="absolute top-0 left-0 w-[2px] bg-[#22A9A2] rounded-full transition-all duration-100 ease-out"
              style={{ height: `${scrollProgress}%` }}
            />

            {/* Subtle section ticks */}
            {scenes.map((scene, idx) => {
              const isActive = activeSceneIndex === idx || activeSceneId === scene.id;
              const sceneLabel = scene.title || `Scene ${idx + 1}`;
              const topPercent = (idx / (scenes.length - 1)) * 100;

              return (
                <button
                  key={scene.id}
                  onClick={() => scrollToScene(scene.id)}
                  aria-label={`Scroll to ${sceneLabel}`}
                  aria-current={isActive ? 'step' : undefined}
                  style={{ top: `${topPercent}%` }}
                  className="group absolute -left-[5px] -translate-y-1/2 w-3 h-3 flex items-center justify-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#22A9A2] rounded-full cursor-pointer"
                >
                  <span
                    className={`block transition-all duration-200 ${
                      isActive
                        ? 'w-2 h-[2px] bg-[#22A9A2] scale-x-125'
                        : 'w-1.5 h-[1px] bg-white/30 group-hover:bg-[#22A9A2] group-hover:w-2'
                    }`}
                  />
                  {/* Floating Tooltip */}
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute right-full mr-3 px-2 py-0.5 rounded bg-[#030712]/90 border border-white/10 text-white text-xs font-sans whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-xl"
                  >
                    {sceneLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </>
  );
}
