'use client';

import React from 'react';

interface HeroScrollIndicatorProps {
  className?: string;
}

export function HeroScrollIndicator({ className = '' }: HeroScrollIndicatorProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('discover-what-we-do') || document.getElementById('scene-what-we-do');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <a
      href="#scene-what-we-do"
      onClick={handleClick}
      className={`hero-scroll-indicator group inline-flex items-center gap-2.5 select-none pointer-events-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] rounded-full py-1 transition-all duration-300 ${className}`}
      aria-label="Scroll to discover capabilities in What We Do"
    >
      {/* Sleek minimal mouse glyph with slow pulsing wheel line */}
      <div className="relative w-3.5 h-5 sm:h-5.5 rounded-full border border-white/20 group-hover:border-[#22A9A2]/70 p-0.5 flex justify-center transition-colors">
        <span className="w-0.5 h-1.5 rounded-full bg-[#22A9A2] animate-pulse mt-0.5" />
      </div>

      <span className="text-[11px] sm:text-xs font-sans font-medium uppercase tracking-[0.14em] text-slate-400/90 group-hover:text-[#F4F7F6] whitespace-nowrap transition-colors">
        Scroll
      </span>
      <div
        className="w-8 h-[1px] bg-gradient-to-r from-white/15 to-transparent hidden sm:block transition-all duration-300 group-hover:w-12 group-hover:from-[#22A9A2]/40"
        aria-hidden="true"
      />
    </a>
  );
}
