'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { getReducedMotion } from '@/lib/motion';

interface IntroControllerProps {
  onIntroComplete: () => void;
}

export function IntroController({ onIntroComplete }: IntroControllerProps) {
  const pathname = usePathname();
  const hasHandledRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined' || hasHandledRef.current) return;
    hasHandledRef.current = true;

    const curtain = document.getElementById('ink-initial-curtain');
    const isReduced = getReducedMotion();
    const isScreenshot =
      (window as unknown as { __SCREENSHOT?: string }).__SCREENSHOT === '1' ||
      process.env.NEXT_PUBLIC_SCREENSHOT === '1';
    const forceIntro = typeof window !== 'undefined' && window.location.search.indexOf('intro') !== -1;
    const isReload =
      (window.performance?.getEntriesByType?.('navigation')?.[0] as PerformanceNavigationTiming)?.type === 'reload' ||
      window.performance?.navigation?.type === 1;
    const seen = !forceIntro && !isReload && (
      sessionStorage.getItem('inkit_hero_intro_seen') === '1' ||
      sessionStorage.getItem('inkit_intro_v4_seen') === '1'
    );

    // Bypassed scenarios: returning visitor, reduced motion, or Playwright screenshot runner
    if (!forceIntro && (seen || isReduced || isScreenshot)) {
      if (typeof document !== 'undefined') {
        document.documentElement.classList.add('ink-intro-bypassed');
        const header = document.querySelector('header');
        if (header) gsap.set(header, { opacity: 1, y: 0 });
      }
      if (curtain) {
        curtain.style.display = 'none';
        curtain.remove();
      }
      onIntroComplete();
      return;
    }

    // SCENARIO A: First visit to Homepage (/)
    // ArchitecturalHero coordinates the master entrance sequence (Logo -> 3D SAP Ecosystem -> Content)
    // and seamlessly transitions the initial curtain, guaranteeing zero content flash.
    if (pathname === '/') {
      return;
    }

    // SCENARIO B: First visit to a Deep Link (/services, /about-us, /contact-us, etc.)
    // ArchitecturalHero is not present. Execute a refined branded entry sequence (~650ms).
    if (curtain) {
      const fpMark = curtain.querySelector('.initial-curtain-mark');
      const fpGlow = curtain.querySelector('.initial-curtain-glow');
      const ridges = curtain.querySelectorAll('.initial-curtain-ridge');

      const tl = gsap.timeline({
        onComplete: () => {
          if (typeof document !== 'undefined') {
            document.documentElement.classList.add('ink-intro-bypassed');
            const header = document.querySelector('header');
            if (header) gsap.set(header, { opacity: 1, y: 0 });
          }
          curtain.style.display = 'none';
          curtain.remove();
          sessionStorage.setItem('inkit_hero_intro_seen', '1');
          sessionStorage.setItem('inkit_intro_v4_seen', '1');
          onIntroComplete();
        },
      });

      // 1. Central biometric pulse
      if (ridges.length > 0) {
        tl.to(ridges, {
          fill: '#4ef0e4',
          duration: 0.22,
          stagger: 0.008,
          ease: 'power1.out',
        }, 0);
        tl.to(ridges, {
          fill: '#22A9A2',
          duration: 0.25,
          stagger: 0.008,
          ease: 'power1.out',
        }, 0.2);
      }

      if (fpGlow) {
        tl.to(fpGlow, {
          opacity: 0.8,
          scale: 1.25,
          duration: 0.35,
          ease: 'power2.out',
        }, 0);
      }

      // 2. Upward sweep & dissolve into destination page
      tl.to(curtain, {
        yPercent: -100,
        opacity: 0,
        duration: 0.55,
        ease: 'power3.inOut',
      }, 0.45);

      if (fpMark) {
        tl.to(fpMark, {
          opacity: 0,
          y: -20,
          duration: 0.30,
          ease: 'power2.in',
        }, 0.45);
      }
    } else {
      if (typeof document !== 'undefined') {
        document.documentElement.classList.add('ink-intro-bypassed');
        const header = document.querySelector('header');
        if (header) gsap.set(header, { opacity: 1, y: 0 });
      }
      sessionStorage.setItem('inkit_hero_intro_seen', '1');
      sessionStorage.setItem('inkit_intro_v4_seen', '1');
      onIntroComplete();
    }
  }, [pathname, onIntroComplete]);

  return null;
}

