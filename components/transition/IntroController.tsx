'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { getReducedMotion } from '@/lib/motion';

interface IntroControllerProps {
  onIntroComplete: () => void;
}

export function IntroController({ onIntroComplete }: IntroControllerProps) {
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

    // Branded entry sequence (~800ms) with fail-safe dismissal
    if (curtain) {
      const fpMark = curtain.querySelector('.initial-curtain-mark');
      const fpGlow = curtain.querySelector('.initial-curtain-glow');
      const fpText = curtain.querySelector('.initial-curtain-text');
      const ridges = curtain.querySelectorAll('.initial-curtain-ridge');

      let isDismissed = false;
      const dismiss = () => {
        if (isDismissed) return;
        isDismissed = true;
        if (safetyTimer) clearTimeout(safetyTimer);
        curtain.removeEventListener('click', dismiss);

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
      };

      // Fail-safe timeout ensures the user is never stuck
      const safetyTimer = setTimeout(dismiss, 2000);

      // Instant skip on click/tap
      curtain.addEventListener('click', dismiss, { once: true });

      const tl = gsap.timeline({
        onComplete: dismiss,
      });

      // 1. Central biometric pulse
      if (ridges.length > 0) {
        tl.to(ridges, {
          fill: '#4ef0e4',
          duration: 0.24,
          stagger: 0.008,
          ease: 'power1.out',
        }, 0);
        tl.to(ridges, {
          fill: '#22A9A2',
          duration: 0.26,
          stagger: 0.008,
          ease: 'power1.out',
        }, 0.22);
      }

      if (fpGlow) {
        tl.to(fpGlow, {
          opacity: 0.8,
          scale: 1.25,
          duration: 0.35,
          ease: 'power2.out',
        }, 0);
      }

      // 2. Identity text & mark fade forward
      if (fpText) {
        tl.to(fpText, {
          opacity: 0,
          y: -10,
          duration: 0.25,
          ease: 'power2.in',
        }, 0.45);
      }

      if (fpMark) {
        tl.to(fpMark, {
          opacity: 0,
          scale: 1.15,
          duration: 0.35,
          ease: 'power2.in',
        }, 0.45);
      }

      // 3. Upward dissolve into destination page
      tl.to(curtain, {
        opacity: 0,
        duration: 0.45,
        ease: 'power2.inOut',
      }, 0.50);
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
  }, [onIntroComplete]);

  return null;
}

