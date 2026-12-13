'use client';

import { useEffect, useRef, useState } from 'react';
import type { ProductItem } from '@/data/products';

interface ProductStickyDissectionProps {
  product: ProductItem;
}

export function ProductStickyDissection({ product }: ProductStickyDissectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    chapterRefs.current.forEach((el, index) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(index);
            }
          });
        },
        { rootMargin: '-35% 0px -45% 0px', threshold: 0.1 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [product.keyPillars.length]);

  const isSapBlox = product.id === 'sapblox';

  return (
    <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 pt-[140px] lg:pt-[180px]">
      {/* One-sentence thesis band (40px to 56px, ~70% open space) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-[100px] lg:pb-[140px]">
        <div className="lg:col-span-9">
          <h2
            className="font-display font-bold tracking-[-0.025em] text-[#F4F7FA] leading-[1.12]"
            style={{ fontSize: 'clamp(2.5rem, 3.6vw, 3.5rem)' }}
          >
            {product.summary}
          </h2>
        </div>
      </div>

      {/* 55/45 Sticky Dissection */}
      <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-12 lg:gap-16 items-start">
        {/* Left 55%: Sticky Architectural Dissection Visual */}
        <div className="lg:sticky lg:top-28">
          <div className="relative py-6">
            <svg
              viewBox="0 0 600 440"
              className="w-full h-auto"
              role="img"
              aria-label={`${product.name} architectural dissection`}
            >
              {product.keyPillars.map((pillar, idx) => {
                const isActive = activeIndex === idx;
                const yOffset = 32 + idx * 136;
                const layerLabel = isSapBlox
                  ? ['ERP Validation Gate', 'Supply Chain Ledger', 'BTP Integration Layer'][idx]
                  : ['Messaging Channel', 'SAP BTP Extension', 'Workflow Engine'][idx];

                return (
                  <g key={pillar.title}>
                    {/* Connector line between layers */}
                    {idx < product.keyPillars.length - 1 && (
                      <line
                        x1="300"
                        y1={yOffset + 104}
                        x2="300"
                        y2={yOffset + 136}
                        stroke={isActive ? '#22A9A2' : 'rgba(148, 190, 205, 0.16)'}
                        strokeWidth="1"
                      />
                    )}

                    {/* 1px --border-accent highlight line when active */}
                    <rect
                      x="24"
                      y={yOffset}
                      width="552"
                      height="104"
                      fill={isActive ? 'rgba(16, 36, 50, 0.72)' : 'rgba(8, 20, 38, 0.42)'}
                      stroke={isActive ? '#22A9A2' : 'rgba(148, 190, 205, 0.12)'}
                      strokeWidth="1"
                    />

                    {/* Accent top hairline for the active layer */}
                    {isActive && (
                      <line
                        x1="24"
                        y1={yOffset}
                        x2="576"
                        y2={yOffset}
                        stroke="#65DCD0"
                        strokeWidth="1"
                      />
                    )}

                    <text
                      x="48"
                      y={yOffset + 38}
                      fill={isActive ? '#F4F7FA' : '#8797AA'}
                      fontSize="18"
                      fontWeight="700"
                      fontFamily="var(--font-display), sans-serif"
                    >
                      {pillar.title}
                    </text>

                    <text
                      x="48"
                      y={yOffset + 66}
                      fill={isActive ? '#65DCD0' : '#8797AA'}
                      fontSize="13"
                      fontFamily="var(--font-mono), monospace"
                    >
                      {layerLabel ?? product.name}
                    </text>

                    <text
                      x="552"
                      y={yOffset + 38}
                      textAnchor="end"
                      fill={isActive ? '#F4F7FA' : '#8797AA'}
                      fontSize="12"
                      fontFamily="var(--font-mono), monospace"
                    >
                      {pillar.points.length} verified controls
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Right 45%: Three Short Chapters */}
        <div className="space-y-16 lg:space-y-24">
          {product.keyPillars.map((pillar, idx) => {
            const isActive = activeIndex === idx;
            return (
              <article
                key={pillar.title}
                ref={(el) => {
                  chapterRefs.current[idx] = el;
                }}
                onClick={() => setActiveIndex(idx)}
                className="cursor-pointer pt-6 transition-colors"
                style={{
                  borderTop: isActive
                    ? '1px solid #22A9A2'
                    : '1px solid var(--border-accent)',
                }}
              >
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F7FA] tracking-[-0.02em]">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#8797AA]">
                  {pillar.description}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {pillar.points.map((point) => (
                    <li
                      key={point}
                      className="text-sm leading-relaxed text-[#F4F7FA]"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
