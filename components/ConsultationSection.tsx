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
    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-teal-50/80 border border-teal-500/20 flex items-center justify-center shadow-inner">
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
      className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto select-none overflow-hidden"
      aria-label="Executive Architecture Consultation"
    >
      {/* 6 Floating Brand Blobs with Pointer Parallax (depth 8-24px) - Keep 2 max on <768px */}
      {!isReducedMotion && floatingElements.map((item, idx) => (
        <div
          key={item.id}
          aria-hidden="true"
          className={`absolute pointer-events-none transition-transform duration-300 ease-out z-0 opacity-40 hover:opacity-75 ${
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
            size={70}
            morph={false}
          />
        </div>
      ))}

      {/* Main Glass Card */}
      <div className="relative z-10 rounded-3xl bg-[#0B1928]/90 backdrop-blur-2xl border border-white/10 p-8 sm:p-12 lg:p-16 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.6)] overflow-hidden text-center max-w-4xl mx-auto space-y-8 text-white">
        {/* Top rim highlight */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
        />

        {/* Ambient Volumetric Focal Aura */}
        <div
          aria-hidden="true"
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#22A9A2]/20 blur-3xl pointer-events-none"
        />
        
        {/* Fingerprint Mark Centerpiece / 3D CtaConvergence View */}
        <div className="relative inline-flex items-center justify-center w-36 h-36 sm:w-44 sm:h-44 mx-auto z-10">
          <CtaConvergence isHovered={isCtaHovered} />
        </div>

        {/* Big H2 Headline per spec */}
        <div className="space-y-4 relative z-10">
          <Eyebrow className="justify-center" variant="dark">
            Strategic client advisory
          </Eyebrow>
          <MaskLines as="h2" className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F4F7FA] leading-tight text-balance">
            Experience Premium and Personalised Consultations
          </MaskLines>
          <p className="text-base sm:text-lg text-slate-300 font-sans leading-relaxed max-w-[58ch] mx-auto">
            Meet directly with our Senior Enterprise Architects in Melbourne, Adelaide, or via our Global Delivery Centers to evaluate Clean Core readiness, AI roadmap feasibility, and migration blueprints.
          </p>
        </div>

        {/* Trust Badges Row */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-xs font-semibold text-slate-300 relative z-10">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#22A9A2]" />
            Direct Access to Senior Enterprise Architects
          </span>
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#22A9A2]" />
            Zero-Obligation Transition Assessment
          </span>
          <span className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#22A9A2]" />
            Rapid 48-Hour Consultation Scheduling
          </span>
        </div>

        {/* Primary InkButton CTA */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
          <div onMouseEnter={handleButtonMouseEnter} onMouseLeave={handleButtonMouseLeave}>
            <InkButton
              href="/contact-us"
              variant="primary"
              className="group px-8 py-4 text-base font-bold tracking-wide shadow-md"
            >
              <span>Get in touch</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </InkButton>
          </div>

          <div onMouseEnter={handleButtonMouseEnter} onMouseLeave={handleButtonMouseLeave}>
            <InkButton
              href="/services"
              variant="outline"
              className="px-6 py-4 text-base font-semibold tracking-wide text-white hover:bg-white/10"
            >
              <span>Explore all services</span>
            </InkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
