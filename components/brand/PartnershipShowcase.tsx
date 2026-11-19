'use client';

import React from 'react';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { VERIFIED_CREDENTIALS } from '@/data/partners';

export function PartnershipShowcase() {
  return (
    <section
      id="partnerships-accreditations"
      aria-label="Partnerships and Accreditations"
      className="relative w-full py-16 sm:py-24 bg-[#081426]/60 border-t border-b border-white/10 z-20 backdrop-blur-xl"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-semibold tracking-wider uppercase">
              <span>Verified Enterprise Trust</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Global Ecosystem &amp; Industry Certifications
            </h2>
            <p className="text-sm text-slate-300 font-light leading-relaxed">
              Our enterprise delivery standards are certified and governed by global software leaders and accredited auditing bodies.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <span className="w-2 h-2 rounded-full bg-[#22A9A2] animate-pulse" />
            <span>Active Certifications · 2026 Audit Complete</span>
          </div>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VERIFIED_CREDENTIALS.map((cred) => {
            return (
              <div
                key={cred.id}
                className="group relative flex flex-col justify-between p-6 rounded-2xl bg-[#0B1928]/90 border border-white/10 hover:border-[#22A9A2]/50 transition-all duration-300 hover:shadow-[0_12px_32px_-8px_rgba(34,169,162,0.22)]"
              >
                <div className="space-y-4">
                  {/* Top Bar with Badge Logo */}
                  <div className="flex items-center justify-between">
                    <div className="h-10 px-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
                      <Image
                        src={cred.logoSrc}
                        alt={cred.title}
                        width={90}
                        height={32}
                        className="max-h-7 w-auto object-contain brightness-110"
                      />
                    </div>

                    <span className="text-xs font-mono tracking-wider px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#65DCD0] uppercase">
                      {cred.shortLabel}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-[#65DCD0] transition-colors flex items-center gap-1.5">
                      {cred.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed font-light mt-2">
                      {cred.description}
                    </p>
                  </div>
                </div>

                <div className="pt-5 mt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-slate-400">{cred.verifiedStatus}</span>
                  {cred.officialUrl && (
                    <a
                      href={cred.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${cred.title} on official registry`}
                      className="inline-flex items-center gap-1 text-[#21C9BE] hover:underline font-semibold"
                    >
                      <span>Verify</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
