'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { getReducedMotion, MOTION } from '@/lib/motion';
import { HERO_PRODUCT_SLIDES } from './heroData';

interface HeroProductCardProps {
  activeSlideIndex?: number;
  onSlideChange?: (index: number) => void;
  className?: string;
}

export function HeroProductCard({
  activeSlideIndex: controlledIndex,
  onSlideChange,
  className = '',
}: HeroProductCardProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const currentIndex = controlledIndex !== undefined ? controlledIndex : internalIndex;
  const currentSlide = HERO_PRODUCT_SLIDES[currentIndex % HERO_PRODUCT_SLIDES.length];

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % HERO_PRODUCT_SLIDES.length;
    if (onSlideChange) {
      onSlideChange(nextIdx);
    } else {
      setInternalIndex(nextIdx);
    }
  };

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + HERO_PRODUCT_SLIDES.length) % HERO_PRODUCT_SLIDES.length;
    if (onSlideChange) {
      onSlideChange(prevIdx);
    } else {
      setInternalIndex(prevIdx);
    }
  };

  // Auto-cycle every 6 seconds unless paused by mouse hover
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setReduceMotion(media.matches || getReducedMotion());
    syncPreference();
    media.addEventListener('change', syncPreference);
    return () => media.removeEventListener('change', syncPreference);
  }, []);

  useEffect(() => {
    const isScreenshot = typeof window !== 'undefined' && ((window as unknown as { __SCREENSHOT?: string }).__SCREENSHOT === '1');
    if (isPaused || reduceMotion || isScreenshot) return;
    const timer = setInterval(() => {
      if (onSlideChange) {
        onSlideChange((currentIndex + 1) % HERO_PRODUCT_SLIDES.length);
      } else {
        setInternalIndex((prev) => (prev + 1) % HERO_PRODUCT_SLIDES.length);
      }
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex, isPaused, onSlideChange, reduceMotion]);

  const resumeWhenUnfocused = (event: React.FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsPaused(event.currentTarget.matches(':hover'));
    }
  };

  const slideNumberFormatted = String(currentIndex + 1).padStart(2, '0');
  const totalSlidesFormatted = String(HERO_PRODUCT_SLIDES.length).padStart(2, '0');

  return (
    <div
      className={`hero-product-card relative select-none ${className}`}
      ref={cardRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(cardRef.current?.contains(document.activeElement) ?? false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={resumeWhenUnfocused}
    >
      {/* Luminous connecting trajectory spline leading directly to the 3D satellite system */}
      <div 
        className="hidden lg:block absolute top-[18px] -left-[180px] xl:-left-[220px] w-[180px] xl:w-[220px] h-[60px] pointer-events-none z-10"
        aria-hidden="true"
      >
        <svg className="w-full h-full overflow-visible" viewBox="0 0 220 60" fill="none">
          <defs>
            <linearGradient id="orbitLeaderGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.1" />
              <stop offset="35%" stopColor="#22d3ee" stopOpacity="0.85" />
              <stop offset="70%" stopColor="#38e8db" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
            </linearGradient>
            <filter id="leaderGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          {/* Main trajectory spline curve */}
          <path
            d="M 0 54 C 65 52, 120 18, 220 18"
            stroke="url(#orbitLeaderGrad)"
            strokeWidth="1.8"
            filter="url(#leaderGlow)"
          />
          {/* Soft outer glow */}
          <path
            d="M 0 54 C 65 52, 120 18, 220 18"
            stroke="#22d3ee"
            strokeWidth="6"
            opacity="0.30"
          />
          {/* Anchoring pulse beacon at satellite junction */}
          <circle cx="2" cy="54" r="3.5" fill="#38e8db" className="animate-ping" opacity="0.75" />
          <circle cx="2" cy="54" r="2.5" fill="#ffffff" />
          {/* Terminal dot at card connection */}
          <circle cx="220" cy="18" r="2" fill="#22d3ee" />
        </svg>
      </div>

      {/* Frosted Glassmorphism Card matching Reference Aesthetic */}
      <div className="relative w-full max-w-[280px] sm:max-w-[320px] xl:max-w-[350px] rounded-2xl bg-white/85 backdrop-blur-2xl border border-white/95 p-3 sm:p-4 shadow-[0_20px_48px_rgba(15,23,42,0.08),0_1px_3px_rgba(0,0,0,0.04)] transition-all duration-300 hover:shadow-[0_24px_56px_rgba(15,23,42,0.12)]">
        {/* Card Header: Category & Counter */}
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#14B8A6] animate-pulse" />
            <span className="text-xs font-semibold tracking-wide text-slate-700">
              {currentSlide.category}
            </span>
          </div>
          <span className="text-xs font-mono font-medium text-slate-400 tracking-wider">
            {slideNumberFormatted} / {totalSlidesFormatted}
          </span>
        </div>

        {/* Card Body: Logo Tile + Title & Description */}
        <div className="mt-2.5 sm:mt-3 min-h-[52px] sm:min-h-[60px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentIndex}
              initial={reduceMotion ? false : { opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -3 }}
              transition={{ duration: reduceMotion ? 0 : MOTION.durations.base, ease: MOTION.easings.smooth }}
              className="flex items-center gap-3"
            >
              <div className="relative w-11 h-11 sm:w-12 sm:h-12 xl:w-13 xl:h-13 shrink-0 rounded-xl bg-white border border-slate-100 shadow-2xs flex items-center justify-center p-1.5 overflow-hidden">
                <Image
                  src={currentSlide.badge}
                  alt={currentSlide.title}
                  width={40}
                  height={40}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight truncate">
                  {currentSlide.title}
                </h4>
                <p className="text-xs leading-snug text-slate-500 line-clamp-1 sm:line-clamp-2 mt-0.5">
                  {currentSlide.description}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Card Footer: CTA & Carousel Controls */}
        <div className="flex items-center justify-between mt-2.5 sm:mt-3 pt-2 sm:pt-2.5 border-t border-slate-100">
          <Link
            href={currentSlide.href}
            className="group/link inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 transition-colors hover:text-[#006F65]"
          >
            <span>Explore more</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 text-[#006F65]" />
          </Link>

          <div className="flex items-center gap-1">
            <button
              onClick={handlePrev}
              aria-label="Previous service"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-100/80 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next service"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-100/80 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
