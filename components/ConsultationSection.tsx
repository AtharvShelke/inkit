'use client';

import React, { useState, useRef, useCallback, useEffect, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  Clock 
} from 'lucide-react';
import { FingerprintMark, Eyebrow, Blob } from '@/components/brand';
import { MaskLines, InkButton } from '@/components/motion';
import { setCtaProgress, setCtaHovered } from '@/components/three/progressRefs';

const CtaConvergence = dynamic(() => import('@/components/three/CtaConvergence'), {
  ssr: false,
  loading: () => (
    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-black/80 border border-teal-500/30 flex items-center justify-center shadow-inner">
      <FingerprintMark size={72} glow={true} />
    </div>
  ),
});

function useReducedMotion(): boolean {
  const subscribe = useCallback((callback: () => void) => {
    if (typeof window === 'undefined') return () => {};
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    media.addEventListener('change', callback);
    return () => media.removeEventListener('change', callback);
  }, []);

  const getSnapshot = () => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };

  const getServerSnapshot = () => false;

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function ConsultationSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [pointerOffset, setPointerOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isCtaHovered, setIsCtaHovered] = useState<boolean>(false);
  const isReducedMotion = useReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined' || !containerRef.current || isReducedMotion) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 90%',
        end: 'center center',
        scrub: 1,
        onUpdate: (self) => {
          setCtaProgress(self.progress);
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [isReducedMotion]);

  const handleButtonMouseEnter = () => {
    setIsCtaHovered(true);
    setCtaHovered(true);
  };

  const handleButtonMouseLeave = () => {
    setIsCtaHovered(false);
    setCtaHovered(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerOffset({ x: relX, y: relY });
  };

  // 6 Floating brand blobs with different parallax depth (8px to 24px)
  const floatingElements = [
    { id: 'f-1', top: '12%', left: '8%', depth: 22, color: '#22A9A2', shape: 1 as const },
    { id: 'f-2', top: '20%', right: '10%', depth: 16, color: '#FF6B6B', shape: 2 as const },
    { id: 'f-3', bottom: '25%', left: '12%', depth: 18, color: '#F59E0B', shape: 3 as const },
    { id: 'f-4', bottom: '15%', right: '14%', depth: 24, color: '#8B5CF6', shape: 4 as const },
    { id: 'f-5', top: '55%', left: '4%', depth: 12, color: '#38BDF8', shape: 5 as const },
    { id: 'f-6', top: '48%', right: '6%', depth: 14, color: '#22A9A2', shape: 1 as const },
  ];

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      id="consultation" 
      className="relative border-t border-white/10 pt-10 sm:pt-14 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto select-none overflow-hidden"
      aria-label="Executive Architecture Consultation"
    >
      {/* 6 Floating Brand Blobs with Pointer Parallax (depth 8-24px) - Keep 2 max on <768px */}
      {!isReducedMotion && floatingElements.map((item, idx) => (
        <div
          key={item.id}
          aria-hidden="true"
          className={`absolute pointer-events-none transition-transform duration-300 ease-out z-0 opacity-30 hover:opacity-60 ${
            idx >= 2 ? 'hidden md:block' : 'block'
          }`}
          style={{
            top: item.top,
            bottom: item.bottom,
            left: item.left,
            right: item.right,
            transform: `translate3d(${pointerOffset.x * item.depth}px, ${pointerOffset.y * item.depth}px, 0)`,
          }}
        >
          <Blob
            color={item.color}
            shape={item.shape}
            size={50}
            morph={false}
          />
        </div>
      ))}

      {/* Open, unboxed content area */}
      <div className="relative z-10 text-center space-y-4 sm:space-y-5 text-white max-w-2xl mx-auto">
        {/* Fingerprint Mark Centerpiece / 3D CtaConvergence View */}
        <div className="relative inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 mx-auto z-10">
          <CtaConvergence isHovered={isCtaHovered} />
        </div>

        {/* Headline & Description */}
        <div className="space-y-2.5 relative z-10">
          <Eyebrow className="justify-center" variant="dark">
            Strategic client advisory
          </Eyebrow>
          <MaskLines as="h2" className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F4F7FA] leading-tight text-balance">
            Experience Premium and Personalised Consultations
          </MaskLines>
          <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed max-w-[52ch] mx-auto">
            Meet directly with our Senior Enterprise Architects in Melbourne, Adelaide, or via our Global Delivery Centers to evaluate Clean Core readiness, AI roadmap feasibility, and migration blueprints.
          </p>
        </div>

        {/* Trust Badges Row */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-1 text-xs font-medium text-slate-300 relative z-10">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#22A9A2]" />
            Direct Access to Senior Architects
          </span>
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#22A9A2]" />
            Zero-Obligation Assessment
          </span>
          <span className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-[#22A9A2]" />
            Rapid 48-Hour Scheduling
          </span>
        </div>

        {/* Primary InkButton CTA */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 relative z-10">
          <div onMouseEnter={handleButtonMouseEnter} onMouseLeave={handleButtonMouseLeave}>
            <InkButton
              href="/contact-us"
              variant="primary"
              className="group px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wide shadow-md"
            >
              <span>Get in touch</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </InkButton>
          </div>

          <div onMouseEnter={handleButtonMouseEnter} onMouseLeave={handleButtonMouseLeave}>
            <InkButton
              href="/services"
              variant="outline"
              className="px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wide text-white hover:bg-white/10"
            >
              <span>Explore all services</span>
            </InkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
