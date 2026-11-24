'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TransitionContext, TransitionStage } from './TransitionContext';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const [hasSeenIntro, setHasSeenIntro] = useState(() => {
    if (typeof window === 'undefined') return true;
    return (
      sessionStorage.getItem('inkit_intro_seen') === '1' ||
      localStorage.getItem('inkit_intro_seen') === '1' ||
      sessionStorage.getItem('inkit_intro_v5_seen') === '1' ||
      sessionStorage.getItem('inkit_hero_intro_seen') === '1'
    );
  });

  const markIntroSeen = useCallback(() => {
    setHasSeenIntro(true);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('inkit_intro_seen', '1');
      localStorage.setItem('inkit_intro_seen', '1');
      sessionStorage.setItem('inkit_intro_v5_seen', '1');
      sessionStorage.setItem('inkit_hero_intro_seen', '1');
      document.documentElement.classList.add('ink-intro-bypassed');
    }
  }, []);

  // Programmatic navigation handler without any loader or screen block
  const navigate = useCallback(
    (href: string, options?: { replace?: boolean }) => {
      if (typeof window === 'undefined') return;
      if (options?.replace) {
        router.replace(href);
      } else {
        router.push(href);
      }
    },
    [router]
  );

  const signalRouteReady = useCallback(() => {}, []);

  // On route change, cleanly reset scroll and refresh ScrollTrigger
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      const win = window as unknown as {
        lenis?: {
          scrollTo: (target: number, opts: { immediate: boolean }) => void;
          start: () => void;
        };
      };
      win.lenis?.scrollTo(0, { immediate: true });
      win.lenis?.start();
      ScrollTrigger.refresh();
    }
  }, [pathname]);

  const contextValue = {
    stage: 'idle' as TransitionStage,
    isTransitioning: false,
    hasSeenIntro,
    targetPath: null,
    navigate,
    markIntroSeen,
    signalRouteReady,
  };

  return (
    <TransitionContext.Provider value={contextValue}>
      {children}
    </TransitionContext.Provider>
  );
}
