'use client';

import React, { useEffect, useRef, useState, useMemo } from 'react';
import gsap from 'gsap';
import { MOTION, GSAP_EASE, getReducedMotion, registerGsapPlugins } from '@/lib/motion';

registerGsapPlugins();

export interface MaskLinesProps {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  stagger?: number;
  delay?: number;
  once?: boolean;
}

export function MaskLines({
  as: Component = 'h2',
  children,
  className = '',
  style,
  stagger = 0.08,
  delay = 0,
  once = true,
}: MaskLinesProps) {
  const containerRef = useRef<HTMLElement>(null);
  const hasAnimatedRef = useRef(false);
  const [lines, setLines] = useState<string[][] | null>(null);

  // Extract raw text for screen readers (accessible heading)
  const fullText = useMemo(() => {
    if (typeof children === 'string') return children;
    if (Array.isArray(children)) {
      return children
        .map((c) => (typeof c === 'string' ? c : ''))
        .join(' ')
        .trim();
    }
    return '';
  }, [children]);

  // Measure word positions and calculate wrapped lines
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // If children is complex React elements, we don't word-split
    if (typeof children !== 'string') {
      return;
    }

    const computeLines = () => {
      const words = children.trim().split(/\s+/);
      // Create temporary span elements to measure wrap lines
      const tempWrapper = document.createElement('div');
      tempWrapper.style.visibility = 'hidden';
      tempWrapper.style.position = 'absolute';
      tempWrapper.style.width = `${el.clientWidth || el.getBoundingClientRect().width}px`;
      tempWrapper.style.font = window.getComputedStyle(el).font;
      tempWrapper.style.letterSpacing = window.getComputedStyle(el).letterSpacing;
      tempWrapper.style.lineHeight = window.getComputedStyle(el).lineHeight;
      tempWrapper.style.wordBreak = 'break-word';

      words.forEach((w, i) => {
        const span = document.createElement('span');
        span.textContent = i === 0 ? w : ` ${w}`;
        span.style.display = 'inline-block';
        tempWrapper.appendChild(span);
      });

      document.body.appendChild(tempWrapper);

      const computedLines: string[][] = [];
      let currentLine: string[] = [];
      let lastTop = -9999;

      Array.from(tempWrapper.children).forEach((childNode, idx) => {
        const top = (childNode as HTMLElement).offsetTop;
        if (idx === 0 || Math.abs(top - lastTop) < 4) {
          currentLine.push(words[idx]);
        } else {
          computedLines.push([...currentLine]);
          currentLine = [words[idx]];
        }
        lastTop = top;
      });

      if (currentLine.length > 0) {
        computedLines.push(currentLine);
      }

      document.body.removeChild(tempWrapper);
      setLines(computedLines);
    };

    computeLines();

    // Re-split on web font load and debounced window resize
    if (typeof document !== 'undefined' && document.fonts) {
      document.fonts.ready.then(computeLines).catch(() => {});
    }

    let resizeTimer: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(computeLines, 150);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimer);
    };
  }, [children]);

  // Entrance mask reveal animation (restrained upward reveal, never restarts unexpectedly)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const innerLines = el.querySelectorAll('.mask-line-inner');
      if (innerLines.length === 0) return;

      // If already animated once and lines re-wrapped (e.g. font load/resize), stay settled
      if (once && hasAnimatedRef.current) {
        gsap.set(innerLines, { y: 0, opacity: 1 });
        return;
      }

      const isReduced = getReducedMotion();

      if (isReduced) {
        // Reduced motion: 150ms opacity fade without displacement
        gsap.fromTo(
          innerLines,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.15,
            ease: 'none',
            onComplete: () => {
              hasAnimatedRef.current = true;
            },
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once,
              toggleActions: once ? 'play none none none' : 'play reverse play reverse',
            },
          }
        );
      } else {
        // Restrained Apple-like upward reveal: y: 16 -> 0, opacity: 0 -> 1
        gsap.fromTo(
          innerLines,
          {
            y: 16,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: MOTION.durations.deliberate,
            delay,
            ease: GSAP_EASE.smooth,
            stagger,
            onComplete: () => {
              hasAnimatedRef.current = true;
            },
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once,
              toggleActions: once ? 'play none none none' : 'play reverse play reverse',
            },
          }
        );
      }
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [lines, delay, stagger, once]);

  // If auto-calculated lines are ready, render masked line spans
  if (lines && lines.length > 0) {
    return (
      <Component
        ref={containerRef as React.RefObject<HTMLHeadingElement>}
        className={`text-balance ${className}`}
        style={style}
        aria-label={fullText}
      >
        <span aria-hidden="true" className="block">
          {lines.map((lineWords, lineIdx) => (
            <span
              key={lineIdx}
              className="mask-line block overflow-hidden leading-[1.12] pb-[0.08em]"
            >
              <span className="mask-line-inner block will-change-transform">
                {lineWords.join(' ')}
              </span>
            </span>
          ))}
        </span>
      </Component>
    );
  }

  // Fallback for rich JSX children or before lines calculation: wrap direct children
  return (
    <Component
      ref={containerRef as React.RefObject<HTMLHeadingElement>}
      className={`text-balance ${className}`}
      style={style}
      aria-label={fullText || undefined}
    >
      <span className="mask-line block overflow-hidden leading-[1.12] pb-[0.08em]">
        <span className="mask-line-inner block will-change-transform">{children}</span>
      </span>
    </Component>
  );
}