'use client';

import { useState } from 'react';
import { getReducedMotion } from '@/lib/motion';
import { Eyebrow } from '@/components/brand';

interface ClientItem {
  name: string;
  sector: string;
}

const CLIENT_LOGOS: ClientItem[] = [
  { name: 'Bapcor', sector: 'Automotive & Parts' },
  { name: 'Deakin University', sector: 'Higher Education' },
  { name: 'MaxiTRANS', sector: 'Commercial Transport' },
  { name: 'Mediclinic', sector: 'Healthcare Networks' },
  { name: 'Renaissance Services', sector: 'Facilities & Logistics' },
  { name: 'UniSC', sector: 'Higher Education' },
  { name: 'Electrolux', sector: 'Consumer Manufacturing' },
  { name: 'Essity', sector: 'Hygiene & Health' },
  { name: 'Mitre10', sector: 'Retail & Hardware' },
  { name: 'Zespri', sector: 'Global Agriculture' },
  { name: 'Titan ICT', sector: 'Telecom Engineering' },
  { name: 'Alfanar', sector: 'Energy & Infrastructure' },
  { name: 'Abunayyan Group', sector: 'Water & Power' },
];

export function ClientProofWall() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const isReduced = getReducedMotion();

  return (
    <section 
      aria-label="Enterprise Client Credentials"
      className="relative py-14 border-b border-black/[0.06] bg-[#f8f7f4]/80 backdrop-blur-xs overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <Eyebrow className="justify-center" textColor="text-slate-600">
          Trusted by tier-1 enterprises across APAC, Middle East &amp; global markets
        </Eyebrow>
      </div>

      {/* Floating horizontal drift container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 transition-all">
          {CLIENT_LOGOS.map((client, idx) => {
            const isHovered = hoveredIdx === idx;
            const isBlurred = hoveredIdx !== null && !isHovered && !isReduced;

            return (
              <div
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{
                  filter: isBlurred ? 'blur(1.2px)' : 'blur(0px)',
                  opacity: isBlurred ? 0.45 : 1,
                  transform: isHovered ? 'scale(1.04) translateY(-2px)' : 'scale(1)',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className={`group px-4 py-2.5 rounded-xl bg-white border cursor-default flex items-center gap-2 will-change-transform shadow-2xs ${
                  isHovered ? 'border-[#00a397] ring-2 ring-[#00a397]/20 shadow-xs' : 'border-black/[0.07]'
                }`}
              >
                <span className={`text-xs font-bold font-sans tracking-normal transition-colors ${
                  isHovered ? 'text-[#00a397]' : 'text-slate-800'
                }`}>
                  {client.name}
                </span>
                <span className="text-xs font-sans text-slate-600 border-l border-black/[0.08] pl-2">
                  {client.sector}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

