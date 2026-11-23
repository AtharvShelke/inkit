'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getReducedMotion } from '@/lib/motion';
import { TransitionContext, TransitionStage } from './TransitionContext';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const [stage, setStage] = useState<TransitionStage>('idle');
  const [targetPath, setTargetPath] = useState<string | null>(null);
  const [hasSeenIntro, setHasSeenIntro] = useState(() => {
    if (typeof window === 'undefined') return true;
    const isReload =
      (window.performance?.getEntriesByType?.('navigation')?.[0] as PerformanceNavigationTiming)?.type === 'reload' ||
      window.performance?.navigation?.type === 1;
    if (isReload) return false;
    return (
      sessionStorage.getItem('inkit_hero_intro_seen') === '1' ||
      sessionStorage.getItem('inkit_intro_v4_seen') === '1'
    );
  });

  const stageRef = useRef<TransitionStage>('idle');
  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  const isTransitioningRef = useRef(false);
  const safetyTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pendingRevealRef = useRef(false);
  const routeReadyCallbackRef = useRef<(() => void) | null>(null);

  const clearSafetyTimeout = useCallback(() => {
    if (safetyTimeoutRef.current) {
      clearTimeout(safetyTimeoutRef.current);
      safetyTimeoutRef.current = null;
    }
  }, []);

  const markIntroSeen = useCallback(() => {
    setHasSeenIntro(true);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('inkit_hero_intro_seen', '1');
      sessionStorage.setItem('inkit_intro_v4_seen', '1');
      document.documentElement.classList.add('ink-intro-bypassed');
    }
  }, []);

  // Settlement: restores full interactivity and recalibrates layout
  const handleTransitionSettled = useCallback(() => {
    clearSafetyTimeout();
    isTransitioningRef.current = false;
    setTargetPath(null);
    pendingRevealRef.current = false;
    setStage('idle');

    if (typeof window !== 'undefined') {
      const win = window as unknown as { lenis?: { start: () => void } };
      win.lenis?.start();
      ScrollTrigger.refresh();
    }
  }, [clearSafetyTimeout]);

  // Execute reveal when page content is verified ready
  const triggerReveal = useCallback(() => {
    if (stageRef.current !== 'covered') {
      pendingRevealRef.current = true;
      return;
    }
    pendingRevealRef.current = false;
    setStage('revealing');
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('inkit-route-transition-reveal'));
    }
  }, []);

  // Peak coverage reached: screen is 100% masked
  const handlePeakCoverage = useCallback(() => {
    setStage('covered');

    if (typeof window !== 'undefined') {
      // Pause Lenis and reset scroll to top
      const win = window as unknown as {
        lenis?: {
          stop: () => void;
          scrollTo: (target: number, opts: { immediate: boolean }) => void;
        };
      };
      win.lenis?.stop();
      win.lenis?.scrollTo(0, { immediate: true });
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });

      // Clean up orphaned ScrollTriggers
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    }

    // Call ready callback if waiting
    routeReadyCallbackRef.current?.();
    routeReadyCallbackRef.current = null;

    // Check if new content is already loaded or pending reveal
    if (pendingRevealRef.current) {
      triggerReveal();
      return;
    }

    // Wait a brief tick for render & font readiness
    if (typeof document !== 'undefined' && document.fonts) {
      document.fonts.ready.then(() => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            triggerReveal();
          });
        });
      });
    } else {
      setTimeout(triggerReveal, 80);
    }
  }, [triggerReveal]);

  // Listen for unified route transition events from IntroController
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handlePeak = () => {
      handlePeakCoverage();
    };

    const handleSettled = () => {
      handleTransitionSettled();
    };

    window.addEventListener('inkit-route-coverage-peak', handlePeak);
    window.addEventListener('inkit-route-transition-settled', handleSettled);

    return () => {
      window.removeEventListener('inkit-route-coverage-peak', handlePeak);
      window.removeEventListener('inkit-route-transition-settled', handleSettled);
    };
  }, [handlePeakCoverage, handleTransitionSettled]);

  // Signal from PageTransition that incoming content has mounted
  const signalRouteReady = useCallback(() => {
    if (stageRef.current === 'covered') {
      triggerReveal();
    } else {
      pendingRevealRef.current = true;
    }
  }, [triggerReveal]);

  // Programmatic navigation handler
  const navigate = useCallback(
    (href: string, options?: { replace?: boolean }) => {
      if (typeof window === 'undefined') return;

      const isReduced = getReducedMotion();

      // Respect prefers-reduced-motion: direct instant navigation without animation
      if (isReduced) {
        if (options?.replace) {
          router.replace(href);
        } else {
          router.push(href);
        }
        return;
      }

      // Prevent duplicate transitions
      if (isTransitioningRef.current) return;

      // Check if target is same page
      const currentUrl = new URL(window.location.href);
      const targetUrl = new URL(href, window.location.href);

      if (
        targetUrl.pathname === currentUrl.pathname &&
        targetUrl.search === currentUrl.search &&
        !targetUrl.hash
      ) {
        return;
      }

      isTransitioningRef.current = true;
      setTargetPath(href);
      pendingRevealRef.current = false;

      // Phase A: Outgoing page emphasis reduction (0-160ms)
      setStage('navigating_out');

      // Safety timeout (max 3.5s): prevents overlay from ever getting permanently stuck
      clearSafetyTimeout();
      safetyTimeoutRef.current = setTimeout(() => {
        handleTransitionSettled();
      }, 3500);

      // Transition into Phase B unified intro loader wipe
      setTimeout(() => {
        setStage('covering');
        window.dispatchEvent(new CustomEvent('inkit-route-transition-start'));
        if (options?.replace) {
          router.replace(href);
        } else {
          router.push(href);
        }
      }, 80);
    },
    [router, clearSafetyTimeout, handleTransitionSettled]
  );

  // Global click interception for internal links
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleDocumentClick = (e: MouseEvent) => {
      if (e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const target = (e.target as HTMLElement)?.closest('a');
      if (!target) return;

      const href = target.getAttribute('href');
      if (!href) return;

      if (
        target.target &&
        target.target !== '_self' &&
        target.target !== ''
      )
        return;
      if (target.hasAttribute('download')) return;
      if (
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('javascript:')
      )
        return;

      let targetUrl: URL;
      try {
        targetUrl = new URL(href, window.location.href);
      } catch {
        return;
      }

      if (targetUrl.origin !== window.location.origin) return;

      if (targetUrl.pathname === window.location.pathname) {
        if (href.startsWith('#') || targetUrl.hash) {
          return;
        }
        if (targetUrl.search === window.location.search) {
          e.preventDefault();
          return;
        }
      }

      if (isTransitioningRef.current) {
        e.preventDefault();
        return;
      }

      e.preventDefault();
      navigate(href);
    };

    document.addEventListener('click', handleDocumentClick, { capture: true });

    return () => {
      document.removeEventListener('click', handleDocumentClick, { capture: true });
    };
  }, [navigate]);

  // Browser navigation: Back and Forward button (popstate)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handlePopState = () => {
      if (getReducedMotion()) return;
      if (isTransitioningRef.current) return;

      isTransitioningRef.current = true;
      pendingRevealRef.current = false;
      setStage('covering');
      window.dispatchEvent(new CustomEvent('inkit-route-transition-start'));

      clearSafetyTimeout();
      safetyTimeoutRef.current = setTimeout(() => {
        handleTransitionSettled();
      }, 3500);
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [clearSafetyTimeout, handleTransitionSettled]);

  // Watch for pathname changes
  useEffect(() => {
    if (isTransitioningRef.current && stageRef.current === 'covered') {
      triggerReveal();
    }
  }, [pathname, triggerReveal]);

  const contextValue = {
    stage,
    isTransitioning: stage !== 'idle' && stage !== 'settled',
    hasSeenIntro,
    targetPath,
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
