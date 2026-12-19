'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { getReducedMotion } from '@/lib/motion';

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const pageWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
    if (getReducedMotion() || !pageWrapperRef.current) return;
    const context = gsap.context(() => gsap.fromTo(
      pageWrapperRef.current,
      { opacity: 0.94 },
      { opacity: 1, duration: 0.2, ease: 'power2.out' }
    ));
    return () => context.revert();
  }, [pathname]);

  return (
    <div
      ref={pageWrapperRef}
      id="main-page-content"
      data-path={pathname}
      className="w-full relative"
    >
      {children}
    </div>
  );
}
