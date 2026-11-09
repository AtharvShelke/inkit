'use client';

import React, { useRef } from 'react';
import { Clock, Zap, TrendingUp, Users } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { getReducedMotion } from '@/lib/motion';
import { FingerprintMark } from '@/components/brand';
import { Blob, BlobColor, BlobShape } from '@/components/brand/Blob';
import { Eyebrow } from '@/components/brand/Eyebrow';
import { MaskLines } from '@/components/motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface FeatureTile {
  title: string;
  description: string;
  color: BlobColor;
  accentHex: string;
  shape: BlobShape;
  icon: React.ComponentType<{ className?: string }>;
}

const WHY_CHOOSE_TILES: FeatureTile[] = [
  {
    title: 'Around the clock support',
    description:
      'Follow-the-sun global delivery centers across Australia, USA, Middle East, and India providing 24/7 mission-critical response SLAs.',
    color: 'coral',
    accentHex: '#ff6f59',
    shape: 1,
    icon: Clock,
  },
  {
    title: 'Swift implementation',
    description:
      'Pre-built Clean Core accelerators, verified migration playbooks, and automated testing pipelines reducing deployment cycles by up to 40%.',
    color: 'amber',
    accentHex: '#f59e0b',
    shape: 2,
    icon: Zap,
  },
  {
    title: 'ROI-driven strategy',
    description:
      'Decoupled architectures that eliminate legacy technical debt, dramatically reduce ongoing TCO, and unlock measurable productivity dividends.',
    color: 'plum',
    accentHex: '#544d80',
    shape: 3,
    icon: TrendingUp,
  },
  {
    title: 'Customer-driven focus',
    description:
      'ISO/IEC 27001:2022 certified governance with executive co-sponsorship, high-touch empathy, and guaranteed zero-disruption cutovers.',
    color: 'teal',
    accentHex: '#007f74',
    shape: 4,
    icon: Users,
  },
];

export function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const tilesRef = useRef<HTMLDivElement>(null);

  // Tile entrance stagger .08 with elastic pop
  useGSAP(
    () => {
      if (getReducedMotion() || !tilesRef.current || !sectionRef.current) return;

      const tiles = tilesRef.current.children;

      gsap.fromTo(
        tiles,
        {
          scale: 0.88,
          opacity: 0,
          y: 28,
        },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="why-choose-us"
      className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      aria-label="Why Choose Ink IT Solutions"
    >
      {/* Header with Fingerprint Mark on the left */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-12 sm:mb-16">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-teal-50 border border-teal-500/20 flex items-center justify-center shrink-0 shadow-sm">
          <FingerprintMark size={48} glow={true} />
        </div>
        <div>
          <div className="mb-2">
            <Eyebrow>Enterprise modernization pedigree</Eyebrow>
          </div>
          <MaskLines as="h2" className="font-display text-h2 font-extrabold text-slate-900 tracking-tight text-balance">
            Why choose us
          </MaskLines>
          <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-[62ch]">
            We fuse deep SAP and cloud architectural rigor with boutique agility, ensuring every digital investment delivers immediate, quantifiable enterprise value.
          </p>
        </div>
      </div>

      {/* 4 Blob-Icon Tiles Grid */}
      <div
        ref={tilesRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {WHY_CHOOSE_TILES.map((tile, idx) => {
          const Icon = tile.icon;
          return (
            <div
              key={idx}
              className="group relative p-7 rounded-[22px] bg-white border border-black/[0.08] shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden cursor-default min-h-[290px]"
            >
              {/* Organic Animated Blob Accent in Card Background */}
              <div className="absolute -right-10 -bottom-10 pointer-events-none opacity-20 group-hover:opacity-35 group-hover:scale-125 transition-all duration-500 will-change-transform">
                <Blob
                  color={tile.color}
                  shape={tile.shape}
                  size={170}
                  morph={true}
                  parallax={false}
                />
              </div>

              {/* Foreground Card Content */}
              <div className="relative z-10 space-y-4">
                <div
                  className="w-13 h-13 rounded-2xl flex items-center justify-center text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-2"
                  style={{ backgroundColor: tile.accentHex }}
                >
                  <Icon className="w-6 h-6 stroke-[2.2]" />
                </div>

                <h3 className="font-display text-h3 font-bold text-slate-900 group-hover:text-teal-800 transition-colors">
                  {tile.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed max-w-[62ch]">
                  {tile.description}
                </p>
              </div>

              {/* Bottom Subtle Proof Tag */}
              <div className="relative z-10 pt-4 mt-4 border-t border-black/[0.05] flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: tile.accentHex }} />
                <span>Verified Client Pillar</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

