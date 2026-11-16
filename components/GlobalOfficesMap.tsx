'use client';

import { useState } from 'react';
import { globalOffices, OfficeLocation } from '@/data/company';
import { CONTENT_SOURCES } from '@/data/content-sources';
import { MapPin, Phone, Mail, Globe2, Building2, CheckCircle2, Clock } from 'lucide-react';
import { Eyebrow } from '@/components/brand';

export function GlobalOfficesMap() {
  const [selectedOffice, setSelectedOffice] = useState<OfficeLocation>(globalOffices[0]);

  return (
    <div className="relative rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-8 lg:p-10 shadow-[0_15px_45px_-10px_rgba(0,0,0,0.05)]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-black/[0.06]">
        <div>
          <div className="mb-2">
            <Eyebrow icon={<Globe2 className="w-4 h-4 text-[#007f74]" />}>
              Company locations
            </Eyebrow>
          </div>
          <h3 className="font-display text-h2 font-extrabold tracking-tight text-slate-900 text-balance">
            Melbourne Headquarters
          </h3>
          <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-[62ch]">
            INK IT Solutions lists its headquarters at Suite 119, 370 St Kilda Road, Melbourne, Victoria. SAP’s partner profile describes delivery teams across India, the Middle East, the United States, Malaysia, and Singapore.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-sans text-slate-600 font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <a href={CONTENT_SOURCES.sapPartnerProfile} target="_blank" rel="noreferrer" className="underline underline-offset-2">SAP partner profile</a>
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
                className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start justify-between group ${
                  isSelected
                    ? 'bg-[#f0f7f5] border-[#007f74]/40 shadow-xs'
                    : 'bg-[#f8f9fa] border-black/[0.05] hover:bg-white hover:border-black/10'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-sm font-bold ${isSelected ? 'text-[#00756c]' : 'text-slate-900'}`}>
                      {office.name}
                    </span>
                  </div>
                  <span className="text-xs text-slate-600 block">
                    {office.city}, {office.country}
                  </span>
                </div>
                <span className={`text-xs font-sans font-semibold px-2.5 py-1 rounded tracking-normal shrink-0 ${
                  office.type === 'headquarters'
                    ? 'bg-teal-50 text-teal-800 font-bold border border-teal-200'
                    : 'bg-black/[0.04] text-slate-600'
                }`}>
                  {office.type}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Hub Detail Card */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#fafaf8] border border-black/[0.08] shadow-sm space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-black/[0.06]">
              <div>
                <span className="text-xs font-sans font-bold text-teal-700 block mb-1">
                  {selectedOffice.typeLabel}
                </span>
                <h4 className="font-display text-h3 font-bold text-slate-900 tracking-tight">
                  {selectedOffice.name}
                </h4>
              </div>
              <Building2 className="w-6 h-6 text-[#00756c]" />
            </div>

            {/* Address & Contact Info */}
            <div className="space-y-2.5 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#00756c] shrink-0 mt-0.5" />
                <span>
                  {selectedOffice.address}, {selectedOffice.city}, {selectedOffice.country}
                </span>
              </div>

              {selectedOffice.phone && (
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#00756c] shrink-0" />
                  <a href={`tel:${selectedOffice.phone}`} className="hover:text-slate-900 font-mono transition-colors">
                    {selectedOffice.phone}
                  </a>
                </div>
              )}

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#00756c] shrink-0" />
                <a href={`mailto:${selectedOffice.email}`} className="hover:text-slate-900 transition-colors">
                  {selectedOffice.email}
                </a>
              </div>
            </div>

            {/* Operational Focus Pillars */}
            <div className="pt-2 space-y-2">
              <span className="text-xs font-sans font-bold tracking-wide text-slate-800 block">
                Regional competency &amp; practice areas
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedOffice.focus.map((f, i) => (
                  <div key={i} className="flex items-center gap-2 p-2.5 rounded-lg bg-white border border-black/[0.06] text-sm text-slate-700 shadow-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00756c] shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between text-sm text-slate-600">
            <span className="flex items-center gap-1.5 font-sans">
              <Clock className="w-3.5 h-3.5 text-[#00756c]" />
              Headquarters contact details
            </span>
            <a
              href={`mailto:${selectedOffice.email}?subject=Inquiry for ${selectedOffice.name}`}
              className="text-teal-700 hover:text-teal-800 font-bold"
            >
              Direct Regional Inquiry →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
