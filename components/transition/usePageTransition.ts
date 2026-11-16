'use client';

import { useContext } from 'react';
import { TransitionContext, TransitionContextValue } from './TransitionContext';

export function usePageTransition(): TransitionContextValue {
  const context = useContext(TransitionContext);
  if (!context) {
    return {
      stage: 'idle',
      isTransitioning: false,
      hasSeenIntro: true,
      targetPath: null,
      navigate: (href: string) => {
        if (typeof window !== 'undefined') {
          window.location.href = href;
        }
      },
      markIntroSeen: () => {},
      signalRouteReady: () => {},
    };
  }
  return context;
}

