'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { FINGERPRINT_RIDGES } from '@/components/brand/FingerprintMark';
import { TransitionProgress } from './TransitionProgress';
import { TransitionStage } from './TransitionContext';

const LEADING_WAVES = {
  back: 'M-150,45 C350,15 750,75 1200,35 C1650,-5 2050,65 2500,25 C2750,5 2950,45 3150,30 L3150,160 L-150,160 Z',
  mid: 'M-150,65 C400,95 850,35 1300,75 C1750,115 2200,45 2650,85 C2850,105 3000,70 3150,60 L3150,160 L-150,160 Z',
  front: 'M-150,90 C450,60 900,120 1400,75 C1900,30 2350,105 2800,65 C2950,50 3050,75 3150,80 L3150,160 L-150,160 Z',
};

const TRAILING_WAVES = {
  front: 'M-150,70 C450,105 900,45 1400,90 C1900,135 2350,60 2800,100 C2950,115 3050,90 3150,85 L3150,0 L-150,0 Z',
  mid: 'M-150,95 C400,65 850,125 1300,85 C1750,45 2200,115 2650,75 C2850,55 3000,90 3150,100 L3150,0 L-150,0 Z',
  back: 'M-150,115 C350,145 750,85 1200,125 C1650,165 2050,95 2500,135 C2750,155 2950,115 3150,130 L3150,0 L-150,0 Z',
};

interface TransitionOverlayProps {
  stage: TransitionStage;
  onPeakCoverage: () => void;
  onTransitionSettled: () => void;
}

export function TransitionOverlay({
  stage,
  onPeakCoverage,
  onTransitionSettled,
}: TransitionOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const leadBackRef = useRef<SVGPathElement>(null);
  const leadMidRef = useRef<SVGPathElement>(null);
  const leadFrontRef = useRef<SVGPathElement>(null);
  const trailFrontRef = useRef<SVGPathElement>(null);
  const trailMidRef = useRef<SVGPathElement>(null);
  const trailBackRef = useRef<SVGPathElement>(null);
  const fluidAuraRef = useRef<HTMLDivElement>(null);
  const fingerprintWrapRef = useRef<HTMLDivElement>(null);
  const fingerprintGlowRef = useRef<HTMLDivElement>(null);
  const orbitGroupRef = useRef<SVGGElement>(null);
  const photonRef = useRef<SVGCircleElement>(null);

  const activeTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const photonTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const isCoveredRef = useRef(false);

  const WAVE_OFFSET = 260;

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      activeTimelineRef.current?.kill();
      photonTimelineRef.current?.kill();
    };
  }, []);

  // Continuous traveling photon along orbital ellipse during active transition
  useEffect(() => {
    if (stage === 'covering' || stage === 'covered') {
      if (photonTimelineRef.current) return;
      const photon = photonRef.current;
      if (!photon) return;

      // Restrained traveling light: smoothly loops along the ellipse
      // Ellipse centered at (240, 150) with rx = 160, ry = 65, tilted by -8 deg
      const orbitProxy = { angle: 0 };
      const cx = 240;
      const cy = 150;
      const rx = 150;
      const ry = 62;
      const radTilt = (-8 * Math.PI) / 180;
      const cosTilt = Math.cos(radTilt);
      const sinTilt = Math.sin(radTilt);

      photonTimelineRef.current = gsap.timeline({ repeat: -1 });
      photonTimelineRef.current.to(orbitProxy, {
        angle: Math.PI * 2,
        duration: 2.2,
        ease: 'none',
        onUpdate: () => {
          const u = rx * Math.cos(orbitProxy.angle);
          const v = ry * Math.sin(orbitProxy.angle);
          const px = cx + (u * cosTilt - v * sinTilt);
          const py = cy + (u * sinTilt + v * cosTilt);
          photon.setAttribute('cx', px.toFixed(2));
          photon.setAttribute('cy', py.toFixed(2));
        },
      });
    } else if (stage === 'revealing' || stage === 'settled' || stage === 'idle') {
      photonTimelineRef.current?.kill();
      photonTimelineRef.current = null;
    }
  }, [stage]);

  // Handle stage transitions
  useEffect(() => {
    const overlay = overlayRef.current;
    const curtain = curtainRef.current;
    if (!overlay || !curtain) return;

    if (stage === 'covering') {
      activeTimelineRef.current?.kill();
      isCoveredRef.current = false;

      gsap.set(overlay, { display: 'block' });
      gsap.set(curtain, { yPercent: 100, y: WAVE_OFFSET, force3D: true });

      if (leadBackRef.current) gsap.set(leadBackRef.current, { x: -60, scaleY: 0.92 });
      if (leadMidRef.current) gsap.set(leadMidRef.current, { x: 50, scaleY: 1.1 });
      if (leadFrontRef.current) gsap.set(leadFrontRef.current, { x: 0, scaleY: 1.0 });

      if (trailFrontRef.current) gsap.set(trailFrontRef.current, { x: 0, scaleY: 1.0 });
      if (trailMidRef.current) gsap.set(trailMidRef.current, { x: -40, scaleY: 0.92 });
      if (trailBackRef.current) gsap.set(trailBackRef.current, { x: 50, scaleY: 1.12 });

      if (fluidAuraRef.current) gsap.set(fluidAuraRef.current, { opacity: 0, scale: 0.9 });
      if (fingerprintWrapRef.current) gsap.set(fingerprintWrapRef.current, { opacity: 0, scale: 0.92, y: 12 });
      if (fingerprintGlowRef.current) gsap.set(fingerprintGlowRef.current, { opacity: 0, scale: 0.7 });
      if (orbitGroupRef.current) gsap.set(orbitGroupRef.current, { opacity: 0, scale: 0.94 });

      const ridges = overlay.querySelectorAll('.overlay-fp-ridge');
      gsap.set(ridges, { opacity: 0.35, fill: '#4ef0e4' });

      const tl = gsap.timeline({
        defaults: { force3D: true, autoRound: false },
      });
      activeTimelineRef.current = tl;

      // Phase B — Fluid sweep into viewport (~0.38s)
      tl.to(curtain, {
        yPercent: 0,
        y: 0,
        duration: 0.38,
        ease: 'power2.inOut',
        onComplete: () => {
          isCoveredRef.current = true;
          onPeakCoverage();
        },
      }, 0);

      // Waves organic differential swell
      if (leadBackRef.current) tl.to(leadBackRef.current, { x: 60, scaleY: 1.12, duration: 0.38, ease: 'sine.inOut' }, 0);
      if (leadMidRef.current) tl.to(leadMidRef.current, { x: -50, scaleY: 0.92, duration: 0.38, ease: 'sine.inOut' }, 0);
      if (leadFrontRef.current) tl.to(leadFrontRef.current, { scaleY: 1.05, duration: 0.38, ease: 'power2.inOut' }, 0);

      // Radial aura bloom
      if (fluidAuraRef.current) {
        tl.to(fluidAuraRef.current, { opacity: 0.75, scale: 1.05, duration: 0.26, ease: 'power2.out' }, 0.16);
      }

      // Fingerprint & Orbital Identity emergence at peak coverage
      if (fingerprintWrapRef.current) {
        tl.to(fingerprintWrapRef.current, {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.22,
          ease: 'power2.out',
        }, 0.18);
      }

      if (orbitGroupRef.current) {
        tl.to(orbitGroupRef.current, {
          opacity: 1,
          scale: 1,
          duration: 0.24,
          ease: 'power2.out',
        }, 0.18);
      }

      if (fingerprintGlowRef.current) {
        tl.to(fingerprintGlowRef.current, {
          opacity: 0.7,
          scale: 1.25,
          duration: 0.28,
          ease: 'power2.out',
        }, 0.18);
      }

      if (ridges.length > 0) {
        tl.to(ridges, {
          opacity: 1,
          duration: 0.16,
          stagger: 0.006,
          ease: 'power1.out',
        }, 0.19);
        tl.to(ridges, {
          fill: '#22A9A2',
          duration: 0.20,
          stagger: 0.006,
          ease: 'power1.out',
        }, 0.21);
      }
    } else if (stage === 'revealing') {
      activeTimelineRef.current?.kill();

      const tl = gsap.timeline({
        defaults: { force3D: true, autoRound: false },
      });
      activeTimelineRef.current = tl;

      // Fingerprint mark dissolves with upward fluid momentum
      if (fingerprintWrapRef.current) {
        tl.to(fingerprintWrapRef.current, {
          opacity: 0,
          scale: 1.04,
          y: -10,
          duration: 0.18,
          ease: 'power2.in',
        }, 0);
      }

      if (orbitGroupRef.current) {
        tl.to(orbitGroupRef.current, {
          opacity: 0,
          scale: 1.05,
          duration: 0.18,
          ease: 'power2.in',
        }, 0);
      }

      if (fingerprintGlowRef.current) {
        tl.to(fingerprintGlowRef.current, {
          opacity: 0,
          scale: 0.85,
          duration: 0.16,
          ease: 'power2.in',
        }, 0);
      }

      if (fluidAuraRef.current) {
        tl.to(fluidAuraRef.current, {
          opacity: 0,
          duration: 0.20,
          ease: 'power2.in',
        }, 0);
      }

      // Exit wave: Fluid mass sweeps upward offscreen, unveiling incoming page (~0.42s)
      tl.to(curtain, {
        yPercent: -100,
        y: -WAVE_OFFSET,
        duration: 0.42,
        ease: 'power2.inOut',
        onComplete: () => {
          gsap.set(overlay, { display: 'none' });
          gsap.set(curtain, { yPercent: 100, y: WAVE_OFFSET });
          isCoveredRef.current = false;
          onTransitionSettled();
        },
      }, 0.06);

      if (trailFrontRef.current) {
        tl.to(trailFrontRef.current, { scaleY: 0.94, x: -30, duration: 0.42, ease: 'power2.inOut' }, 0.06);
      }
      if (trailMidRef.current) {
        tl.to(trailMidRef.current, { x: 40, scaleY: 1.1, duration: 0.42, ease: 'sine.inOut' }, 0.06);
      }
      if (trailBackRef.current) {
        tl.to(trailBackRef.current, { x: -50, scaleY: 0.9, duration: 0.42, ease: 'sine.inOut' }, 0.06);
      }
    } else if (stage === 'idle' || stage === 'settled') {
      activeTimelineRef.current?.kill();
      gsap.set(overlay, { display: 'none' });
      gsap.set(curtain, { yPercent: 100, y: WAVE_OFFSET });
    }
  }, [stage, onPeakCoverage, onTransitionSettled]);

  return (
    <div
      ref={overlayRef}
      id="global-transition-overlay"
      aria-hidden="true"
      className="fixed inset-0 z-[99990] pointer-events-none hidden select-none overflow-visible"
    >
      {/* Full-bleed fluid curtain moving as a unified vertical mass */}
      <div
        ref={curtainRef}
        className="w-full h-full relative flex items-center justify-center bg-[#021814] will-change-transform"
        style={{
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
        }}
      >
        {/* Leading Fluid Surface (attached above solid body) */}
        <div className="absolute bottom-full left-0 right-0 w-full h-36 sm:h-48 md:h-56 pointer-events-none overflow-visible -mb-[2px]">
          <svg
            viewBox="0 0 3000 160"
            preserveAspectRatio="none"
            className="w-full h-full block absolute inset-0 overflow-visible"
            shapeRendering="geometricPrecision"
          >
            <path
              ref={leadBackRef}
              d={LEADING_WAVES.back}
              fill="rgba(0, 163, 151, 0.45)"
              shapeRendering="geometricPrecision"
              style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
            />
            <path
              ref={leadMidRef}
              d={LEADING_WAVES.mid}
              fill="#0e382e"
              shapeRendering="geometricPrecision"
              style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
            />
            <path
              ref={leadFrontRef}
              d={LEADING_WAVES.front}
              fill="#021814"
              shapeRendering="geometricPrecision"
              style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
            />
          </svg>
        </div>

        {/* Center Inkit Transition Environment */}
        <div className="w-full h-full relative flex items-center justify-center overflow-hidden">
          {/* Subtle Ambient Radial Ink Illumination */}
          <div
            ref={fluidAuraRef}
            className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(34,169,162,0.18),transparent_70%)] opacity-0"
          />

          {/* Central Orbital & Fingerprint Composition */}
          <div className="relative z-10 flex flex-col items-center justify-center pointer-events-none select-none">
            {/* Soft Central Glow */}
            <div
              ref={fingerprintGlowRef}
              className="absolute w-44 h-44 sm:w-60 sm:h-60 rounded-full bg-[#22A9A2]/30 blur-3xl pointer-events-none"
            />

            {/* Fine Orbital Splines & Traveling Light */}
            <div className="absolute w-[360px] h-[220px] sm:w-[480px] sm:h-[300px] pointer-events-none">
              <svg
                viewBox="0 0 480 300"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
              >
                <g ref={orbitGroupRef} className="opacity-0">
                  {/* Inner Elliptical Orbit Track */}
                  <ellipse
                    cx="240"
                    cy="150"
                    rx="150"
                    ry="62"
                    stroke="#22A9A2"
                    strokeWidth="1.2"
                    strokeOpacity="0.4"
                    strokeDasharray="4 3"
                    transform="rotate(-8 240 150)"
                  />
                  {/* Outer Elliptical Orbit Track */}
                  <ellipse
                    cx="240"
                    cy="150"
                    rx="205"
                    ry="84"
                    stroke="#00a397"
                    strokeWidth="1.0"
                    strokeOpacity="0.25"
                    strokeDasharray="8 6"
                    transform="rotate(6 240 150)"
                  />
                  {/* Constellation Nodes (Spatial particles) */}
                  <circle cx="120" cy="120" r="2" fill="#4ef0e4" fillOpacity="0.8" />
                  <circle cx="370" cy="130" r="1.5" fill="#22A9A2" fillOpacity="0.7" />
                  <circle cx="210" cy="80" r="1.8" fill="#4ef0e4" fillOpacity="0.6" />
                  <circle cx="310" cy="225" r="2.2" fill="#22A9A2" fillOpacity="0.75" />

                  {/* Traveling Light Photon along inner orbital path */}
                  <circle
                    ref={photonRef}
                    cx="240"
                    cy="88"
                    r="3.2"
                    fill="#4ef0e4"
                    filter="drop-shadow(0 0 6px #4ef0e4)"
                  />
                </g>
              </svg>
            </div>

            {/* Inkit 16-Ridge Fingerprint Identity Mark */}
            <div
              ref={fingerprintWrapRef}
              className="relative z-10 flex flex-col items-center justify-center opacity-0"
            >
              <svg
                viewBox="2 0 42 43"
                className="w-16 h-16 sm:w-20 sm:h-20 relative z-10 block"
              >
                {FINGERPRINT_RIDGES.map((ridge) => (
                  <path
                    key={ridge.id}
                    id={`overlay-${ridge.id}`}
                    d={ridge.d}
                    className="overlay-fp-ridge"
                    fill="#22A9A2"
                    shapeRendering="geometricPrecision"
                  />
                ))}
              </svg>
            </div>
          </div>
        </div>

        {/* Trailing Fluid Surface (attached below solid body) */}
        <div className="absolute top-full left-0 right-0 w-full h-36 sm:h-48 md:h-56 pointer-events-none overflow-visible -mt-[2px]">
          <svg
            viewBox="0 0 3000 160"
            preserveAspectRatio="none"
            className="w-full h-full block absolute inset-0 overflow-visible"
            shapeRendering="geometricPrecision"
          >
            <path
              ref={trailBackRef}
              d={TRAILING_WAVES.back}
              fill="rgba(0, 163, 151, 0.45)"
              shapeRendering="geometricPrecision"
              style={{ transformBox: 'fill-box', transformOrigin: '50% 0%' }}
            />
            <path
              ref={trailMidRef}
              d={TRAILING_WAVES.mid}
              fill="#0e382e"
              shapeRendering="geometricPrecision"
              style={{ transformBox: 'fill-box', transformOrigin: '50% 0%' }}
            />
            <path
              ref={trailFrontRef}
              d={TRAILING_WAVES.front}
              fill="#021814"
              shapeRendering="geometricPrecision"
              style={{ transformBox: 'fill-box', transformOrigin: '50% 0%' }}
            />
          </svg>
        </div>

        {/* Progress Line for extended route resolution */}
        <TransitionProgress stage={stage} />
      </div>
    </div>
  );
}

