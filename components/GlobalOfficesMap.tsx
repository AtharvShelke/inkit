'use client';

import { useState } from 'react';
import { globalOffices, OfficeLocation } from '@/data/company';
import { CONTENT_SOURCES } from '@/data/content-sources';
import { MapPin, Phone, Mail, Globe2, Building2, CheckCircle2, Clock, ExternalLink, ArrowRight } from 'lucide-react';
import { Eyebrow } from '@/components/brand';

export function GlobalOfficesMap() {
  const [selectedOffice, setSelectedOffice] = useState<OfficeLocation>(globalOffices[0]);

  return (
    <div className="relative rounded-3xl bg-black/75 border border-white/10 p-6 sm:p-8 lg:p-10 shadow-[0_25px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/[0.08]">
        <div>
          <div className="mb-2">
            <Eyebrow variant="dark" icon={<Globe2 className="w-4 h-4 text-[#22A9A2]" />}>
              Company locations
            </Eyebrow>
          </div>
          <h3 className="font-display text-h2 font-extrabold tracking-tight text-[#F4F7FA] text-balance">
            Melbourne Headquarters
          </h3>
          <p className="text-sm sm:text-base text-slate-300 mt-1 max-w-[62ch]">
            INK IT Solutions lists its headquarters at Suite 119, 370 St Kilda Road, Melbourne, Victoria. SAP’s partner profile describes delivery teams across India, the Middle East, the United States, Malaysia, and Singapore.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-sans text-[#65DCD0] font-medium">
          <span className="w-2 h-2 rounded-full bg-[#22A9A2] shadow-[0_0_8px_#22A9A2]" />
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
        {/* Office Selection List */}
        <div className="lg:col-span-5 space-y-2 max-h-[440px] overflow-y-auto pr-2">
          {globalOffices.map((office) => {
            const isSelected = selectedOffice.id === office.id;
            return (
              <button
                key={office.id}
                onClick={() => setSelectedOffice(office)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start justify-between group cursor-pointer ${
                  isSelected
                    ? 'bg-black border-[#22A9A2]/60 shadow-[0_0_20px_rgba(34,169,162,0.15)] ring-1 ring-[#22A9A2]/40'
                    : 'bg-black/40 border-white/[0.08] hover:bg-black/80 hover:border-[#22A9A2]/40'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-sm font-bold ${isSelected ? 'text-[#65DCD0]' : 'text-[#F4F7FA]'}`}>
                      {office.name}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 block">
                    {office.city}, {office.country}
                  </span>
                </div>
                <span className={`text-xs font-sans font-semibold px-2.5 py-1 rounded tracking-normal shrink-0 ${
                  (office.type || office.category) === 'headquarters'
                    ? 'bg-[#22A9A2]/15 text-[#65DCD0] font-bold border border-[#22A9A2]/30'
                    : 'bg-white/[0.05] text-slate-400 border border-white/5'
                }`}>
                  {office.type || office.categoryLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Hub Detail Card */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-black/60 border border-white/10 shadow-xl space-y-6 flex flex-col justify-between backdrop-blur-xl">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
              <div>
                <span className="text-xs font-sans font-bold text-[#65DCD0] block mb-1">
                  {selectedOffice.typeLabel || selectedOffice.categoryLabel}
                </span>
                <h4 className="font-display text-h3 font-bold text-[#F4F7FA] tracking-tight">
                  {selectedOffice.name}
                </h4>
              </div>
              <Building2 className="w-6 h-6 text-[#22A9A2]" />
            </div>

            {/* Address & Contact Info */}
            <div className="space-y-2.5 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#22A9A2] shrink-0 mt-0.5" />
                <span>
                  {selectedOffice.address}, {selectedOffice.city}, {selectedOffice.country}
                </span>
              </div>

              {selectedOffice.phone && (
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#22A9A2] shrink-0" />
                  <a href={`tel:${selectedOffice.phone}`} className="hover:text-white font-mono transition-colors">
                    {selectedOffice.phone}
                  </a>
                </div>
              )}

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#22A9A2] shrink-0" />
                <a href={`mailto:${selectedOffice.email}`} className="hover:text-white transition-colors">
                  {selectedOffice.email}
                </a>
              </div>
            </div>

            {/* Operational Focus Pillars */}
            <div className="pt-2 space-y-2">
              <span className="text-xs font-sans font-bold tracking-wide text-slate-200 block">
                Regional competency &amp; practice areas
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(selectedOffice.focus || ['Enterprise Delivery', 'Systems Integration']).map((f: string, i: number) => (
                  <div key={i} className="flex items-center gap-2 p-2.5 rounded-lg bg-black/60 border border-white/10 text-sm text-slate-300 shadow-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#22A9A2] shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-sm text-slate-400">
            <span className="flex items-center gap-1.5 font-sans">
              <Clock className="w-3.5 h-3.5 text-[#22A9A2]" />
              Headquarters contact details
            </span>
            <a
              href={`mailto:${selectedOffice.email}?subject=Inquiry for ${selectedOffice.name}`}
              className="inline-flex items-center gap-1.5 text-[#22A9A2] hover:text-[#65DCD0] font-bold transition-colors group"
            >
              <span>Direct Regional Inquiry</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
