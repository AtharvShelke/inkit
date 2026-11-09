'use client';

import React, { useEffect, useState } from 'react';
import { useScene } from '@/components/motion/SceneContext';

export function ScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const { scenes, activeSceneIndex, activeSceneId } = useScene();

  useEffect(() => {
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
  }, []);

  const scrollToScene = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* 1. 2px Teal Top Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-black/[0.04]"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[#00a397] transition-all duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* 2. Scene Indicator (Dots, Right Edge, >= 1280px) */}
      {scenes.length > 1 && (
        <nav
          aria-label="Scene navigation"
          className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-3.5 py-4 px-2.5 rounded-full bg-white/75 backdrop-blur-md border border-slate-200/60 shadow-lg shadow-black/[0.04]"
        >
          {scenes.map((scene, idx) => {
            const isActive = activeSceneIndex === idx || activeSceneId === scene.id;
            const sceneLabel = scene.title || `Scene ${idx + 1}`;

            return (
              <button
                key={scene.id}
                onClick={() => scrollToScene(scene.id)}
                aria-label={`Scroll to ${sceneLabel}`}
                aria-current={isActive ? 'step' : undefined}
                className="group relative flex items-center justify-center p-1 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00a397]"
              >
                {/* Dot */}
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-3 h-3 bg-[#00a397] ring-2 ring-[#00a397]/30 ring-offset-1'
                      : 'w-2 h-2 bg-slate-300 group-hover:bg-[#00a397]/70 group-hover:scale-125'
                  }`}
                />

                {/* Floating Tooltip on Hover / Focus */}
                <span
                  role="tooltip"
                  className="pointer-events-none absolute right-full mr-3.5 px-2.5 py-1 rounded-md bg-slate-900 text-white text-xs font-medium whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200 shadow-md"
                >
                  {sceneLabel}
                </span>
              </button>
            );
          })}
        </nav>
      )}
    </>
  );
}
