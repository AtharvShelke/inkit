'use client';

import React, { useEffect, useState } from 'react';

export function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setProgress(0);
        return;
      }
      const ratio = Math.min(100, Math.max(0, (window.scrollY / total) * 100));
      setProgress(ratio);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="fixed top-[64px] left-0 right-0 z-30 h-[3px] bg-white/[0.06] pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-[#22A9A2] to-[#54F0E4] transition-all duration-150"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
