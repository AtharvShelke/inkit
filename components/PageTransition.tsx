'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { getReducedMotion } from '@/lib/motion';

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const pageWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (getReducedMotion() || !pageWrapperRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        pageWrapperRef.current,
        { opacity: 0.86, y: 6 },
        {
          opacity: 1,
          y: 0,
          duration: 0.36,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, pageWrapperRef);
    return () => ctx.revert();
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
