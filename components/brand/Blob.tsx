'use client';

import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { getReducedMotion } from '@/lib/motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export type BlobColor =
  | 'coral'
  | 'amber'
  | 'plum'
  | 'teal'
  | 'mint'
  | 'periwinkle'
  | 'coral-amber';

export type BlobShape = 1 | 2 | 3 | 4 | 5;

export interface BlobProps {
  color?: BlobColor | string;
  shape?: BlobShape;
  size?: number | string;
  morph?: boolean;
  parallax?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

// 5 organic base paths with 8-10 control points in 200x200 viewBox
export const BLOB_PATHS: Record<BlobShape, string> = {
  1: 'M100 24 C142 22, 178 52, 174 96 C170 140, 138 176, 96 174 C54 172, 24 138, 24 96 C24 54, 58 26, 100 24 Z',
  2: 'M96 20 C146 16, 184 62, 180 112 C176 162, 128 182, 84 178 C40 174, 16 132, 20 84 C24 36, 46 24, 96 20 Z',
  3: 'M100 28 C152 38, 182 74, 172 122 C162 170, 118 176, 80 166 C42 156, 18 118, 26 76 C34 34, 48 18, 100 28 Z',
  4: 'M100 20 C156 32, 186 82, 166 132 C146 182, 92 180, 58 156 C24 132, 18 82, 46 42 C74 2, 44 8, 100 20 Z',
  5: 'M100 22 C138 12, 172 44, 182 86 C192 128, 154 174, 110 178 C66 182, 28 148, 20 106 C12 64, 62 32, 100 22 Z',
};

const COLOR_MAP: Record<BlobColor, { fill: string; id?: string }> = {
  coral: { fill: '#ff6f59' },
  amber: { fill: '#f59e0b' },
  plum: { fill: '#544d80' },
  teal: { fill: '#00a397' },
  mint: { fill: '#a7f3d0' },
  periwinkle: { fill: '#818cf8' },
  'coral-amber': { fill: 'url(#blobGradCoralAmber)' },
};

export function Blob({
  color = 'coral-amber',
  shape = 1,
  size = 200,
  morph = true,
  parallax = true,
  className = '',
  style = {},
}: BlobProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [currentShape, setCurrentShape] = useState<BlobShape>(shape);
  const [nextShape, setNextShape] = useState<BlobShape>((((shape % 5) + 1) as BlobShape));
  const [isVisible, setIsVisible] = useState<boolean>(true);

  const resolvedSize = typeof size === 'number' ? `${size}px` : size;

  // Track visibility & pause when offscreen or tab hidden
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);

    const handleVisibility = () => {
      if (document.hidden) {
        setIsVisible(false);
      } else {
        const rect = el.getBoundingClientRect();
        setIsVisible(rect.bottom > 0 && rect.top < window.innerHeight);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  // 1. Idle morph (14s cycle) smoothly cycling through organic shapes
  useEffect(() => {
    if (!morph || getReducedMotion() || !isVisible) return;

    const interval = setInterval(() => {
      setCurrentShape((prev) => {
        const next = (((prev % 5) + 1) as BlobShape);
        setNextShape((((next % 5) + 1) as BlobShape));
        return next;
      });
    }, 14000);

    return () => clearInterval(interval);
  }, [morph, isVisible]);

  // 2. Parallax: Pointer (±12px) and Scroll (±40px)
  useGSAP(
    () => {
      if (!parallax || getReducedMotion() || !containerRef.current) return;

      const el = containerRef.current;

      // Scroll parallax ±40px
      gsap.fromTo(
        el,
        { y: -30 },
        {
          y: 30,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );

      // Pointer parallax ±12px
      const handlePointerMove = (e: PointerEvent) => {
        const { innerWidth, innerHeight } = window;
        const normX = (e.clientX / innerWidth - 0.5) * 2;
        const normY = (e.clientY / innerHeight - 0.5) * 2;
        gsap.to(el, {
          x: normX * 12,
          y: normY * 12,
          duration: 1.2,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      };

      window.addEventListener('pointermove', handlePointerMove);
      return () => window.removeEventListener('pointermove', handlePointerMove);
    },
    { scope: containerRef, dependencies: [parallax] }
  );

  const fill =
    COLOR_MAP[color as BlobColor]?.fill ||
    (color.startsWith('#') || color.startsWith('rgb') ? color : '#ff6f59');

  const currentPathD = BLOB_PATHS[currentShape] || BLOB_PATHS[1];
  const nextPathD = BLOB_PATHS[nextShape] || BLOB_PATHS[2];

  return (
    <div
      ref={containerRef}
      className={`relative pointer-events-none select-none inline-flex items-center justify-center will-change-transform ${className}`}
      style={{
        width: resolvedSize,
        height: resolvedSize,
        ...style,
      }}
    >
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-md"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="blobGradCoralAmber" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff6f59" />
            <stop offset="60%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
        </defs>

        <path
          ref={pathRef}
          d={currentPathD}
          fill={fill}
          className="transition-all duration-1000 ease-out"
        >
          {morph && (
            <animate
              attributeName="d"
              dur="14s"
              repeatCount="indefinite"
              values={`${currentPathD}; ${nextPathD}; ${currentPathD}`}
            />
          )}
        </path>
      </svg>
    </div>
  );
}

