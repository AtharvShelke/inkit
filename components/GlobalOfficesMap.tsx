'use client';

import { useState } from 'react';
import { globalOffices, OfficeLocation } from '@/data/company';
import { CONTENT_SOURCES } from '@/data/content-sources';
import { MapPin, Phone, Mail, Globe2, Building2, CheckCircle2, Clock, ExternalLink, ArrowRight } from 'lucide-react';
import { Eyebrow } from '@/components/brand';
import { handleSpotlightMove } from '@/lib/spotlight';

export function GlobalOfficesMap() {
  const [selectedOffice, setSelectedOffice] = useState<OfficeLocation>(globalOffices[0]);

  return (
    <div className="relative border-t border-white/10 pt-8 sm:pt-10 space-y-5">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div>
          <div className="mb-2">
            <Eyebrow variant="dark" icon={<Globe2 className="w-3.5 h-3.5 text-[#22A9A2]" />}>
              Company locations
            </Eyebrow>
          </div>
          <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-white text-balance">
            Melbourne Headquarters &amp; Global Delivery Hubs
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-[62ch]">
            INK IT Solutions lists its headquarters at Suite 119, 370 St Kilda Road, Melbourne, Victoria. Delivery teams operate across Australia, India, the Middle East, the United States, Malaysia, and Singapore.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-sans text-[#54F0E4] font-medium shrink-0">
          <span className="w-2 h-2 rounded-full bg-[#22A9A2]" />
          <a
            href={CONTENT_SOURCES.sapPartnerProfile}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 underline underline-offset-2 hover:text-white transition-colors"
          >
            <span>SAP partner profile</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        {/* Office Selection List */}
        <div className="lg:col-span-5 space-y-1.5 max-h-[440px] overflow-y-auto pr-2">
          {globalOffices.map((office) => {
            const isSelected = selectedOffice.id === office.id;
            return (
              <button
                key={office.id}
                onClick={() => setSelectedOffice(office)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-start justify-between group cursor-pointer ${
                  isSelected
                    ? 'bg-[#081322]/80 border-[#22A9A2]/70 text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.10),0_8px_24px_rgba(0,0,0,0.4)]'
                    : 'bg-white/[0.025] border-white/[0.08] hover:border-white/20 hover:bg-white/[0.05]'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={`text-xs sm:text-sm font-semibold ${isSelected ? 'text-[#54F0E4]' : 'text-white'}`}>
                      {office.name}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 block">
                    {office.city}, {office.country}
                  </span>
                </div>
                <span className={`text-xs font-sans font-medium px-2 py-0.5 rounded tracking-normal shrink-0 ${
                  (office.type || office.category) === 'headquarters'
                    ? 'bg-[#22A9A2]/20 text-[#54F0E4] font-semibold border border-[#22A9A2]/40'
                    : 'bg-white/[0.04] text-slate-400 border border-white/5'
                }`}>
                  {office.type || office.categoryLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Hub Detail Card */}
        <div
          onPointerMove={handleSpotlightMove}
          className="linear-spotlight lg:col-span-7 p-5 sm:p-6 rounded-2xl liquid-glass space-y-4 flex flex-col justify-between"
        >
          <div className="space-y-3.5">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <div>
                <span className="text-xs font-semibold text-[#54F0E4] block mb-0.5">
                  {selectedOffice.typeLabel || selectedOffice.categoryLabel}
                </span>
                <h4 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  {selectedOffice.name}
                </h4>
              </div>
              <Building2 className="w-5 h-5 text-[#22A9A2]" />
            </div>

            {/* Address & Contact Info */}
            <div className="space-y-2 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#22A9A2] shrink-0 mt-0.5" />
                <span>
                  {selectedOffice.address}, {selectedOffice.city}, {selectedOffice.country}
                </span>
              </div>

              {selectedOffice.phone && (
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#22A9A2] shrink-0" />
                  <a href={`tel:${selectedOffice.phone}`} className="hover:text-white font-mono transition-colors">
                    {selectedOffice.phone}
                  </a>
                </div>
              )}

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#22A9A2] shrink-0" />
                <a href={`mailto:${selectedOffice.email}`} className="hover:text-white transition-colors">
                  {selectedOffice.email}
                </a>
              </div>
            </div>

            {/* Operational Focus Pillars */}
            <div className="pt-2 space-y-2">
              <span className="text-xs font-medium text-slate-400 block">
                Regional competency &amp; practice areas
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(selectedOffice.focus || ['Enterprise Delivery', 'Systems Integration']).map((f: string, i: number) => (
                  <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-white/[0.03] border border-white/5 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#22A9A2] shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5 font-sans">
              <Clock className="w-3.5 h-3.5 text-[#22A9A2]" />
              Official Office Presence
            </span>
            <a
              href={`mailto:${selectedOffice.email}?subject=Inquiry for ${selectedOffice.name}`}
              className="inline-flex items-center gap-1.5 text-[#22A9A2] hover:text-[#54F0E4] font-semibold transition-colors group"
            >
              <span>Direct Regional Inquiry</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
