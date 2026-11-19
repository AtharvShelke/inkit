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
  tag: string;
  stat?: string;
}

const WHY_CHOOSE_TILES: FeatureTile[] = [
  {
    title: 'Regional delivery teams',
    description:
      'SAP’s partner profile describes INK IT Solutions delivery teams across Australia, India, the Middle East, the United States, Malaysia, and Singapore.',
    color: 'coral',
    accentHex: '#ff6f59',
    shape: 1,
    icon: Clock,
    tag: 'Regional presence',
  },
  {
    title: 'SAP expertise',
    description:
      'SAP lists expertise across SuccessFactors, SAP CX, S/4HANA, Ariba, SAP BTP, and business AI.',
    color: 'amber',
    accentHex: '#f59e0b',
    shape: 2,
    icon: Zap,
    tag: 'SAP Gold Partner',
    stat: 'SAP Gold Partner',
  },
  {
    title: 'Enterprise technology services',
    description:
      'INK IT Solutions lists services across enterprise applications, customer experience, human experience, integration, and cloud platforms.',
    color: 'plum',
    accentHex: '#544d80',
    shape: 3,
    icon: TrendingUp,
    tag: 'Service portfolio',
  },
  {
    title: 'Information security',
    description:
      'The company story states that INK IT Solutions is ISO 27001 certified.',
    color: 'teal',
    accentHex: '#007f74',
    shape: 4,
    icon: Users,
    tag: 'ISO 27001 certified',
    stat: 'ISO 27001 certified',
  },
];

export function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const tilesRef = useRef<HTMLDivElement>(null);

  // Tile entrance stagger .08 with elastic pop
  useGSAP(
    () => {
      if (getReducedMotion() || !tilesRef.current || !sectionRef.current) return;

      const tiles = tilesRef.current.querySelectorAll('.why-tile');

      gsap.fromTo(
        tiles,
        {
          scale: 0.9,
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

  const [leadTile, ...secondaryTiles] = WHY_CHOOSE_TILES;
  const LeadIcon = leadTile.icon;

  return (
    <section
      ref={sectionRef}
      id="why-choose-us"
      className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      aria-label="Why Choose Ink IT Solutions"
    >
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12 sm:mb-16">
        <div className="flex items-start gap-4 sm:gap-6">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center shrink-0 shadow-lg shadow-teal-500/5 mt-1">
            <FingerprintMark size={48} glow={true} />
          </div>
          <div>
            <div className="mb-2">
              <Eyebrow variant="dark">Enterprise modernization pedigree</Eyebrow>
            </div>
            <MaskLines as="h2" className="font-display text-h2 font-extrabold text-white tracking-tight text-balance">
              Why choose us
            </MaskLines>
            <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-[62ch]">
              We fuse deep SAP and cloud architectural rigor with boutique agility, ensuring every digital investment delivers immediate, quantifiable enterprise value.
            </p>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-2 self-end text-xs font-mono text-slate-300 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
          <span className="w-2 h-2 rounded-full bg-[#22A9A2] shadow-[0_0_8px_rgba(34,169,162,0.8)]" />
          <span>4 ARCHITECTURAL PILLARS</span>
        </div>
      </div>

      {/* Asymmetric Editorial Bento Composition */}
      <div
        ref={tilesRef}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
      >
        {/* Lead Featured Tile (Cols 1-5): Around the clock support with delivery centers */}
        <div className="why-tile lg:col-span-5 group relative p-8 rounded-[24px] bg-[#0B1928]/85 backdrop-blur-xl border border-white/[0.08] hover:border-[#22A9A2]/40 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.6)] hover:shadow-[0_16px_48px_-10px_rgba(0,0,0,0.7),0_0_24px_rgba(34,169,162,0.15)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden cursor-default min-h-[380px]">
          {/* Subtle Directional Top Rim Light */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
          />

          {/* Organic Animated Blob Accent in Card Background */}
          <div className="absolute -right-12 -bottom-12 pointer-events-none opacity-20 group-hover:opacity-35 group-hover:scale-125 transition-all duration-500 will-change-transform">
            <Blob
              color={leadTile.color}
              shape={leadTile.shape}
              size={220}
              morph={true}
              parallax={false}
            />
          </div>

          <div className="relative z-10 space-y-5">
            <div className="flex items-center justify-between">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-2"
                style={{ backgroundColor: leadTile.accentHex }}
              >
                <LeadIcon className="w-7 h-7 stroke-[2.2]" />
              </div>
              <span className="text-xs font-sans font-semibold tracking-normal px-3 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                {leadTile.tag}
              </span>
            </div>

            <h3 className="font-display text-2xl font-bold text-white group-hover:text-teal-200 transition-colors">
              {leadTile.title}
            </h3>

            <p className="text-sm text-slate-300 leading-relaxed">
              {leadTile.description}
            </p>

            {/* Global Follow-The-Sun GDC Hubs */}
            <div className="pt-3 grid grid-cols-2 gap-2 text-xs font-sans text-slate-300 border-t border-white/10">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-teal-400" />
                <span>Melbourne (HQ)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-teal-400" />
                <span>Dubai (EMEA)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-teal-400" />
                <span>Houston (Americas)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-teal-400" />
                <span>Bengaluru (GDC)</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-4 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-slate-300">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: leadTile.accentHex }} />
              <span>{leadTile.stat}</span>
            </span>
            <span className="text-teal-300 font-mono">100% SOURCED</span>
          </div>
        </div>

        {/* Secondary Tiles (Cols 6-12): 3 Rhythmic Architectural Dossiers */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
          {secondaryTiles.map((tile, idx) => {
            const Icon = tile.icon;
            return (
              <div
                key={idx}
                className="why-tile group relative p-7 rounded-[22px] bg-[#0B1928]/80 backdrop-blur-xl border border-white/[0.08] hover:border-[#22A9A2]/40 shadow-[0_10px_32px_-10px_rgba(0,0,0,0.5)] hover:shadow-[0_14px_40px_-10px_rgba(0,0,0,0.6),0_0_20px_rgba(34,169,162,0.12)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col lg:flex-row lg:items-center justify-between gap-6 overflow-hidden cursor-default"
              >
                {/* Subtle Directional Top Rim Light */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
                />

                {/* Organic Animated Blob Accent in Card Background */}
                <div className="absolute -right-10 -bottom-10 pointer-events-none opacity-15 group-hover:opacity-30 group-hover:scale-125 transition-all duration-500 will-change-transform">
                  <Blob
                    color={tile.color}
                    shape={tile.shape}
                    size={180}
                    morph={true}
                    parallax={false}
                  />
                </div>

                <div className="relative z-10 flex items-start gap-5 flex-1">
                  <div
                    className="w-13 h-13 rounded-2xl flex items-center justify-center text-white shadow-md shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-2 mt-0.5"
                    style={{ backgroundColor: tile.accentHex }}
                  >
                    <Icon className="w-6 h-6 stroke-[2.2]" />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-sans font-semibold tracking-normal px-2.5 py-0.5 rounded bg-white/5 border border-white/10 text-slate-300">
                        {tile.tag}
                      </span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-teal-200 transition-colors">
                      {tile.title}
                    </h3>

                    <p className="text-sm text-slate-300 leading-relaxed max-w-[54ch]">
                      {tile.description}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 shrink-0 self-start lg:self-center pt-3 lg:pt-0 border-t lg:border-t-0 lg:border-l border-white/10 lg:pl-6 text-xs font-semibold text-slate-300">
                  <div className="flex items-center gap-1.5 font-mono text-slate-300">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: tile.accentHex }} />
                    <span>{tile.stat}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

