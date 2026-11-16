'use client';

import { createContext } from 'react';

export type TransitionStage =
  | 'idle'
  | 'navigating_out'
  | 'covering'
  | 'covered'
  | 'revealing'
  | 'settled';

export interface TransitionContextValue {
  stage: TransitionStage;
  isTransitioning: boolean;
  hasSeenIntro: boolean;
  targetPath: string | null;
  navigate: (href: string, options?: { replace?: boolean }) => void;
  markIntroSeen: () => void;
  signalRouteReady: () => void;
}

export const TransitionContext = createContext<TransitionContextValue | null>(null);

