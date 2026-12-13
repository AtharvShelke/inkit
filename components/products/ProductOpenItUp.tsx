'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ProductStageLayer } from '@/data/product-stage';
import { getReducedMotion } from '@/lib/motion';
import { canRender3D, setViewVisible } from '@/components/three/sceneVisibility';
import { productScrollRef, setHoveredLayerIndex } from './productScrollStore';

const ProductOpenStage3D = dynamic(() => import('./ProductOpenStage3D'), {
  ssr: false,
});

const emptySubscribe = () => () => {};

interface ProductOpenItUpProps {
  productName: string;
  summary: string;
  layers: ProductStageLayer[];
}

export function ProductOpenItUp({
  productName,
  summary,
  layers,
}: ProductOpenItUpProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageTrackRef = useRef<HTMLDivElement>(null);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const readoutRef = useRef<HTMLParagraphElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number>(-1);

  const enable3D = useSyncExternalStore(
    emptySubscribe,
    () => canRender3D(),
    () => false
  );

  // Pause SceneCanvas when this stage is off-screen
  useEffect(() => {
    const el = stageTrackRef.current;
    if (!el || !enable3D) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setViewVisible('open-it-up', entry.isIntersecting);
        });
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      setViewVisible('open-it-up', false);
    };
  }, [enable3D]);

  // One scroll timeline driving page dust + layer separation + leader lines via refs (zero React re-renders)
  useEffect(() => {
    if (getReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);

    const applyActiveDOM = (activeIdx: number) => {
      chapterRefs.current.forEach((el, idx) => {
        if (!el) return;
        const isActive = idx === activeIdx;
        el.style.borderTopColor = isActive ? '#22A9A2' : 'var(--border-accent)';
      });
      if (readoutRef.current && layers[activeIdx]) {
        readoutRef.current.textContent = `Layer: ${layers[activeIdx].title}`;
      }
    };

    const ctx = gsap.context(() => {
      // Page-wide dust progress
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          productScrollRef.pageProgress = self.progress;
        },
      });

      // Section 2: Open it up layer separation
      if (sectionRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 30%',
          end: 'bottom 70%',
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            productScrollRef.openItUpProgress = self.progress;
            const idx = Math.min(
              layers.length - 1,
              Math.max(0, Math.floor(self.progress * layers.length))
            );
            if (productScrollRef.activeLayerIndex !== idx) {
              productScrollRef.activeLayerIndex = idx;
              if (productScrollRef.hoveredLayerIndex < 0) {
                applyActiveDOM(idx);
              }
            }
          },
        });
      }
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [layers]);

  const handleLayerFocusOrHover = (idx: number) => {
    setHoveredLayerIndex(idx);
    setHoveredIdx(idx);
  };

  const handleLayerBlurOrLeave = () => {
    setHoveredLayerIndex(-1);
    setHoveredIdx(-1);
  };

  const displayedLayer =
    hoveredIdx >= 0 ? layers[hoveredIdx] : layers[0];

  return (
    <section
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 pt-[140px] lg:pt-[180px]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 lg:pb-24">
        <div className="lg:col-span-9">
          <h2
            className="font-display font-bold tracking-[-0.025em] text-[#F4F7FA] leading-[1.12]"
            style={{ fontSize: 'var(--product-type-thesis)' }}
          >
            {summary}
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* 4 cols: Three verified architecture chapters */}
        <div className="lg:col-span-4 space-y-12 lg:space-y-24 lg:pb-16">
          {layers.map((layer, idx) => (
            <article
              key={layer.id}
              ref={(el) => {
                chapterRefs.current[idx] = el;
              }}
              className="pt-5 transition-colors"
              style={{
                borderTop:
                  idx === 0
                    ? '1px solid #22A9A2'
                    : '1px solid var(--border-accent)',
              }}
            >
              <button
                type="button"
                onMouseEnter={() => handleLayerFocusOrHover(idx)}
                onMouseLeave={handleLayerBlurOrLeave}
                onFocus={() => handleLayerFocusOrHover(idx)}
                onBlur={handleLayerBlurOrLeave}
                className="text-left font-display text-[var(--product-type-subhead)] font-bold text-[#F4F7FA] tracking-[-0.015em] hover:text-[#65DCD0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22A9A2]"
              >
                {layer.title}
              </button>

              <p className="mt-3 max-w-[65ch] text-[var(--product-type-body)] leading-relaxed text-[#8797AA]">
                {layer.summary}
              </p>
            </article>
          ))}
        </div>

        {/* 8 cols: Pinned stage on desktop (>= 768px), stacked on mobile (< 768px) */}
        <div className="lg:col-span-8 md:sticky md:top-28">
          <div
            ref={stageTrackRef}
            className="relative w-full min-h-[380px] sm:min-h-[440px]"
            aria-label={`${productName} architecture separated into three verified layers`}
          >
            {enable3D ? (
              <>
                <ProductOpenStage3D />
                {/* Crisp HTML layer name readout + accessible interactive layer focus targets */}
                <div className="relative z-10 flex h-full min-h-[380px] sm:min-h-[440px] flex-col justify-between p-6 pointer-events-none">
                  <p
                    ref={readoutRef}
                    aria-live="polite"
                    className="font-mono text-xs text-[#65DCD0]"
                  >
                    Layer: {displayedLayer?.title}
                  </p>

                  <div className="flex flex-wrap gap-4 pointer-events-auto">
                    {layers.map((layer, idx) => (
                      <button
                        key={layer.id}
                        type="button"
                        onMouseEnter={() => handleLayerFocusOrHover(idx)}
                        onMouseLeave={handleLayerBlurOrLeave}
                        onFocus={() => handleLayerFocusOrHover(idx)}
                        onBlur={handleLayerBlurOrLeave}
                        className={`px-3 py-1.5 font-mono text-xs border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22A9A2] ${
                          hoveredIdx === idx
                            ? 'border-[#22A9A2] text-[#F4F7FA] bg-[#0B1928]/80'
                            : 'border-[var(--border-subtle)] text-[#8797AA] bg-[#050B17]/70 hover:text-[#F4F7FA]'
                        }`}
                      >
                        {layer.systemName}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              /* Static fallback when WebGL is disabled or reduced motion is preferred */
              <svg
                viewBox="0 0 760 480"
                className="w-full h-auto"
                role="img"
                aria-label={`${productName} architecture separated into three verified layers`}
              >
                <defs>
                  <linearGradient id="stageSlabLightFallback" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgba(244, 247, 250, 0.14)" />
                    <stop offset="50%" stopColor="rgba(16, 36, 50, 0.9)" />
                    <stop offset="100%" stopColor="rgba(8, 20, 38, 0.96)" />
                  </linearGradient>
                </defs>

                {layers.map((layer, idx) => {
                  const y = 24 + idx * 154;
                  const isHighlighted =
                    hoveredIdx >= 0 ? hoveredIdx === idx : idx === 0;
                  return (
                    <g key={layer.id}>
                      {idx < layers.length - 1 && (
                        <line
                          x1="380"
                          y1={y + 116}
                          x2="380"
                          y2={y + 154}
                          stroke={isHighlighted ? '#22A9A2' : 'rgba(148, 190, 205, 0.22)'}
                          strokeWidth="1.2"
                        />
                      )}

                      <rect
                        x="24"
                        y={y}
                        width="712"
                        height="116"
                        fill={isHighlighted ? 'url(#stageSlabLightFallback)' : 'rgba(8, 20, 38, 0.72)'}
                        stroke={isHighlighted ? '#22A9A2' : 'rgba(148, 190, 205, 0.18)'}
                        strokeWidth="1"
                      />
                      <line
                        x1="24"
                        y1={y}
                        x2="736"
                        y2={y}
                        stroke={isHighlighted ? '#65DCD0' : 'rgba(244, 247, 250, 0.22)'}
                        strokeWidth="1"
                      />

                      <text
                        x="48"
                        y={y + 42}
                        fill="#F4F7FA"
                        fontSize="18"
                        fontWeight="700"
                        fontFamily="var(--font-display), sans-serif"
                      >
                        {layer.title}
                      </text>
                      <text
                        x="48"
                        y={y + 72}
                        fill={isHighlighted ? '#65DCD0' : '#8797AA'}
                        fontSize="13"
                        fontFamily="var(--font-mono), monospace"
                      >
                        {layer.systemName}
                      </text>
                      <text
                        x="712"
                        y={y + 42}
                        textAnchor="end"
                        fill="#8797AA"
                        fontSize="12"
                        fontFamily="var(--font-mono), monospace"
                      >
                        {layer.controls.length} controls
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
