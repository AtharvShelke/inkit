'use client';

import React, { useEffect, useRef, useState, useContext } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { getReducedMotion } from '@/lib/motion';
import { TransitionContext } from './transition/TransitionContext';

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const transitionCtx = useContext(TransitionContext);
  const pageWrapperRef = useRef<HTMLDivElement>(null);
  const animTimelineRef = useRef<gsap.core.Timeline | null>(null);

  const stage = transitionCtx?.stage ?? 'idle';
  const [prevStage, setPrevStage] = useState(stage);
  const [outgoingChildren, setOutgoingChildren] = useState<React.ReactNode>(children);

  // Capture outgoing children snapshot when navigation initiates
  if (prevStage !== stage) {
    setPrevStage(stage);
    if (stage === 'navigating_out') {
      setOutgoingChildren(children);
    }
  }

  // Coordinate outgoing and incoming page animations
  useEffect(() => {
    if (!transitionCtx || getReducedMotion()) return;
    const wrapper = pageWrapperRef.current;
    if (!wrapper) return;

    if (stage === 'navigating_out') {
      // Phase A: Subtle visual displacement and slight dimming on outgoing page (0-160ms)
      animTimelineRef.current?.kill();
      animTimelineRef.current = gsap.timeline();
      animTimelineRef.current.to(wrapper, {
        opacity: 0.85,
        y: -8,
        scale: 0.992,
        duration: 0.16,
        ease: 'power2.out',
      });
    } else if (stage === 'covered') {
      // Peak coverage reached: screen is 100% masked
      animTimelineRef.current?.kill();
      gsap.set(wrapper, {
        opacity: 0.35,
        y: 12,
        scale: 0.995,
      });

      // Signal ready so transition can proceed to reveal
      transitionCtx.signalRouteReady();
    } else if (stage === 'revealing') {
      // Phase C: Incoming page entrance
      animTimelineRef.current?.kill();
      animTimelineRef.current = gsap.timeline();
      animTimelineRef.current.to(wrapper, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.38,
        ease: 'power2.out',
      });
    } else if (stage === 'settled' || stage === 'idle') {
      animTimelineRef.current?.kill();
      gsap.set(wrapper, {
        clearProps: 'all',
      });
    }
  }, [stage, transitionCtx]);

  // While wiping upward over outgoing page, preserve frozen snapshot;
  // once covered or revealing, render the new route children.
  const contentToRender =
    stage === 'navigating_out' || stage === 'covering'
      ? outgoingChildren
      : children;

  return (
    <div
      ref={pageWrapperRef}
      id="main-page-content"
      data-path={pathname}
      className="w-full relative"
    >
      {contentToRender}
    </div>
  );
}
