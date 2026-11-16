'use client';

import React from 'react';

interface HeroScrollIndicatorProps {
  className?: string;
}

export function HeroScrollIndicator({ className = '' }: HeroScrollIndicatorProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('discover-what-we-do');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <a
      href="#discover-what-we-do"
      onClick={handleClick}
      className={`hero-scroll-indicator group inline-flex items-center gap-3 select-none pointer-events-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-full py-1 px-1 transition-all duration-300 ${className}`}
      aria-label="Scroll to discover capabilities in What We Do"
    >
      {/* Minimal Mouse outline with scrolling wheel animation */}
      <div className="w-3.5 h-6 rounded-full border-[1.5px] border-slate-400/50 group-hover:border-[#08796C] p-0.5 flex justify-center transition-colors">
        <span className="w-0.5 h-1.5 rounded-full bg-[#08796C] group-hover:bg-[#06695F] animate-bounce mt-0.5 transition-colors" />
      </div>

      <span className="text-xs font-medium text-[#344C60] group-hover:text-[#101B2E] tracking-normal whitespace-nowrap transition-colors">
        Scroll to explore
      </span>
      <div
        className="w-12 h-[1px] bg-gradient-to-r from-slate-400/40 to-transparent hidden sm:block transition-all duration-300 group-hover:w-16"
        aria-hidden="true"
      />
    </a>
  );
}

