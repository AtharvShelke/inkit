'use client';

import { useEffect, useState } from 'react';

const CHAPTERS = [
  { id: 'hero', label: '01 Overview' },
  { id: 'architecture', label: '02 Clean Core' },
  { id: 'capabilities', label: '03 Capabilities' },
  { id: 'proof', label: '04 Verified Proof' },
  { id: 'global-network', label: '05 Delivery Network' },
  { id: 'consultation', label: '06 Engagement' },
];

export function ScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState('hero');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentProgress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(currentProgress);
        setVisible(window.scrollY > 300);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveChapter(entry.target.id);
          }
        }
      },
      { rootMargin: '-20% 0px -60% 0px' }
    );

    CHAPTERS.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Precision hairline top progress bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-black/[0.04]"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[#00a397] transition-all duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating Architectural Narrative Dock on desktop */}
      <div
        className={`fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-2.5 transition-all duration-300 pointer-events-auto ${
          visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'
        }`}
        aria-label="Story Progress"
      >
        <div className="p-2 rounded-2xl bg-white/90 backdrop-blur-md border border-black/[0.08] shadow-[0_8px_24px_-4px_rgba(0,0,0,0.06)] flex flex-col gap-1.5">
          {CHAPTERS.map((chapter) => {
            const isActive = activeChapter === chapter.id;
            return (
              <button
                key={chapter.id}
                onClick={() => scrollToSection(chapter.id)}
                className={`group flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#00a397]/10 text-[#00a397]'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-black/[0.03]'
                }`}
                title={chapter.label}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    isActive ? 'bg-[#00a397] scale-125' : 'bg-slate-300 group-hover:bg-slate-500'
                  }`}
                />
                <span className="text-[10px] font-mono tracking-wider font-semibold whitespace-nowrap">
                  {chapter.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
