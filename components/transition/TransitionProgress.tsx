'use client';

import React, { useEffect, useState } from 'react';
import { TransitionStage } from './TransitionContext';

interface TransitionProgressProps {
  stage: TransitionStage;
}

export function TransitionProgress({ stage }: TransitionProgressProps) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    let animFrame: number;

    if (stage === 'navigating_out' || stage === 'covering' || stage === 'covered') {
      // Only reveal if navigation takes > 240ms to avoid unnecessary flicker on instant routes
      timer = setTimeout(() => {
        setVisible(true);
        const startTime = performance.now();
        const update = () => {
          const elapsed = performance.now() - startTime;
          // Asymptotic progress curve: rises fast to 70%, then slowly advances towards 92%
          const next = Math.min(92, 100 * (1 - Math.exp(-elapsed / 600)));
          setProgress(next);
          animFrame = requestAnimationFrame(update);
        };
        animFrame = requestAnimationFrame(update);
      }, 240);
    } else if (stage === 'revealing' || stage === 'settled') {
      const finishTimer = setTimeout(() => {
        setProgress(100);
      }, 0);
      const hideTimer = setTimeout(() => {
        setVisible(false);
        setProgress(0);
      }, 250);
      return () => {
        clearTimeout(finishTimer);
        clearTimeout(hideTimer);
      };
    } else {
      const resetTimer = setTimeout(() => {
        setVisible(false);
        setProgress(0);
      }, 0);
      return () => clearTimeout(resetTimer);
    }

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(animFrame);
    };
  }, [stage]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="absolute bottom-0 left-0 right-0 h-[2px] z-30 pointer-events-none overflow-hidden bg-black/40"
    >
      <div
        className="h-full bg-gradient-to-r from-[#22A9A2] via-[#4ef0e4] to-[#22A9A2] shadow-[0_0_12px_rgba(78,240,228,0.7)] transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

