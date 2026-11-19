'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { getReducedMotion } from '@/lib/motion';

interface IntroControllerProps {
  onIntroComplete: () => void;
}

export function IntroController({ onIntroComplete }: IntroControllerProps) {
  const hasHandledRef = useRef(false);
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined' || hasHandledRef.current) return;

    // On homepage ('/'), the cinematic intro is orchestrated by CinematicIntro (§4)
    if (pathname === '/') {
      return;
    }

    hasHandledRef.current = true;
    const curtain = document.getElementById('ink-initial-curtain');
    const isReduced = getReducedMotion();

    if (isReduced) {
      if (typeof document !== 'undefined') {
        document.documentElement.classList.add('ink-intro-bypassed');
      }
      if (curtain) {
        curtain.style.display = 'none';
        curtain.remove();
      }
      onIntroComplete();
      return;
    }

    // Inner route transition curtain cleanup
    if (curtain) {
      gsap.to(curtain, {
        opacity: 0,
        duration: 0.35,
        ease: 'power2.inOut',
        onComplete: () => {
          document.documentElement.classList.add('ink-intro-bypassed');
          curtain.style.display = 'none';
          curtain.remove();
          onIntroComplete();
        },
      });
    } else {
      onIntroComplete();
    }
  }, [pathname, onIntroComplete]);

  return null;
}
