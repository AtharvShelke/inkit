'use client';

import React from 'react';
import { FingerprintMark } from '@/components/brand/FingerprintMark';
import { Eyebrow } from '@/components/brand/Eyebrow';

interface SatelliteNode {
  slug: string;
  name: string;
  x: number;
  y: number;
  ring: number;
}

const CONSTELLATION_NODES: SatelliteNode[] = [
  { slug: 'sap-s-4-hana', name: 'S/4HANA', x: 260, y: 85, ring: 1 },
  { slug: 'sap-cloud-alm-service', name: 'Cloud ALM', x: 440, y: 70, ring: 1 },
  { slug: 'sap-btp-service', name: 'BTP Suite', x: 580, y: 130, ring: 2 },
  { slug: 'sap-joule-service', name: 'Joule AI', x: 160, y: 140, ring: 2 },
  { slug: 'sap-ariba-service', name: 'Ariba', x: 220, y: 195, ring: 3 },
  { slug: 'sap-signavio', name: 'Signavio', x: 510, y: 190, ring: 3 },
];

interface OrbitalConstellationHeaderProps {
  activeSlug?: string;
  activeCategory?: string;
  title: string;
  subtitle?: string;
  eyebrow?: string;
}

export function OrbitalConstellationHeader({
  activeSlug,
  title,
  subtitle,
  eyebrow = 'Enterprise Architecture · Ecosystem Constellation',
}: OrbitalConstellationHeaderProps) {
  return (
    <div className="relative w-full pt-8 pb-12 overflow-hidden select-none">
      {/* 2D Orbital SVG Header Backdrop */}
      <div className="relative max-w-4xl mx-auto h-[220px] flex items-center justify-center">
        <svg
          viewBox="0 0 720 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full max-w-[720px] pointer-events-none"
          aria-hidden="true"
        >
          {/* Subtle Ambient Light Cone */}
          <radialGradient id="constellation-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22A9A2" stopOpacity="0.14" />
            <stop offset="60%" stopColor="#22A9A2" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#22A9A2" stopOpacity="0" />
          </radialGradient>
          <ellipse cx="360" cy="120" rx="320" ry="100" fill="url(#constellation-glow)" />

          {/* Elliptical Orbital Path 1 */}
          <ellipse
            cx="360"
            cy="120"
            rx="160"
            ry="60"
            stroke="#22A9A2"
            strokeWidth="1.2"
            strokeOpacity="0.4"
            strokeDasharray="4 3"
          />

          {/* Elliptical Orbital Path 2 (Inclined) */}
          <ellipse
            cx="360"
            cy="120"
            rx="240"
            ry="82"
            stroke="#22A9A2"
            strokeWidth="1.5"
            strokeOpacity="0.25"
            transform="rotate(-4 360 120)"
          />

          {/* Elliptical Orbital Path 3 (Broad Outermost) */}
          <ellipse
            cx="360"
            cy="120"
            rx="310"
            ry="95"
            stroke="#00857b"
            strokeWidth="1.2"
            strokeOpacity="0.2"
            strokeDasharray="8 6"
            transform="rotate(3 360 120)"
          />

          {/* Constellation Satellites */}
          {CONSTELLATION_NODES.map((node) => {
            const isActive = activeSlug === node.slug;
            return (
              <g key={node.slug} className="pointer-events-auto">
                {/* Active Pulsing Ring */}
                {isActive && (
                  <>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="16"
                      stroke="#22A9A2"
                      strokeWidth="1.5"
                      strokeOpacity="0.6"
                      className="animate-ping"
                      style={{ animationDuration: '3s' }}
                    />
                    <line
                      x1={node.x}
                      y1={node.y}
                      x2={360}
                      y2={120}
                      stroke="#22A9A2"
                      strokeWidth="1"
                      strokeOpacity="0.4"
                      strokeDasharray="3 3"
                    />
                  </>
                )}

                {/* Satellite Body */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isActive ? 8 : 5}
                  fill={isActive ? '#00857b' : '#ffffff'}
                  stroke={isActive ? '#2dd4bf' : '#22A9A2'}
                  strokeWidth={isActive ? 2 : 1.5}
                  className="transition-all duration-300"
                />

                {/* Satellite Label */}
                <text
                  x={node.x}
                  y={node.y + (node.y > 120 ? 18 : -12)}
                  textAnchor="middle"
                  className={`text-[11px] font-mono font-medium transition-colors ${
                    isActive ? 'fill-[#005a52] font-bold' : 'fill-slate-500'
                  }`}
                >
                  {node.name}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Central Core Gravitational Anchor */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-16 h-16 rounded-full bg-white/90 backdrop-blur-md border border-teal-500/30 flex items-center justify-center shadow-[0_0_30px_rgba(34,169,162,0.2)]">
            <FingerprintMark size={36} glow={true} />
          </div>
        </div>
      </div>

      {/* Editorial Narrative Typography */}
      <div className="text-center max-w-3xl mx-auto space-y-3 px-4 relative z-10 -mt-2">
        <div className="flex items-center justify-center">
          <Eyebrow textColor="text-teal-800">
            {eyebrow}
          </Eyebrow>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight text-balance">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-[62ch] mx-auto font-sans">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

