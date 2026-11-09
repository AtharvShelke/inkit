'use client';

import { useState } from 'react';
import { globalOffices, OfficeLocation } from '@/data/company';
import { MapPin, Phone, Mail, Globe2, Building2, CheckCircle2, Clock } from 'lucide-react';

export function GlobalOfficesMap() {
  const [selectedOffice, setSelectedOffice] = useState<OfficeLocation>(globalOffices[0]);

  return (
    <div className="relative rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-8 lg:p-10 shadow-[0_15px_45px_-10px_rgba(0,0,0,0.05)]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-black/[0.06]">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Globe2 className="w-4 h-4 text-[#00a397]" />
            <span className="text-[11px] font-mono tracking-widest text-[#00a397] font-semibold uppercase">
              Follow-The-Sun Enterprise Delivery
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Global Footprint & Competency Hubs
          </h3>
          <p className="text-sm text-slate-600 mt-1 max-w-xl">
            Headquartered in Melbourne, Australia, with regional offices and state-of-the-art delivery centers across the Asia-Pacific, Middle East, USA, and India.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>10 Global Hubs · 24/7 Production Coverage</span>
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
                    ? 'bg-[#f0f7f5] border-[#00a397]/40 shadow-xs'
                    : 'bg-[#f8f9fa] border-black/[0.05] hover:bg-white hover:border-black/10'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-bold ${isSelected ? 'text-[#00a397]' : 'text-slate-900'}`}>
                      {office.name}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500 block">
                    {office.city}, {office.country}
                  </span>
                </div>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded uppercase tracking-wider shrink-0 ${
                  office.type === 'headquarters'
                    ? 'bg-[#00a397]/10 text-[#00a397] font-bold border border-[#00a397]/20'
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
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#00a397] font-bold block mb-1">
                  {selectedOffice.typeLabel}
                </span>
                <h4 className="text-xl font-bold text-slate-900 tracking-tight">
                  {selectedOffice.name}
                </h4>
              </div>
              <Building2 className="w-6 h-6 text-[#00a397]" />
            </div>

            {/* Address & Contact Info */}
            <div className="space-y-2.5 text-xs text-slate-700">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#00a397] shrink-0 mt-0.5" />
                <span>
                  {selectedOffice.address}, {selectedOffice.city}, {selectedOffice.country}
                </span>
              </div>

              {selectedOffice.phone && (
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#00a397] shrink-0" />
                  <a href={`tel:${selectedOffice.phone}`} className="hover:text-slate-900 font-mono transition-colors">
                    {selectedOffice.phone}
                  </a>
                </div>
              )}

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#00a397] shrink-0" />
                <a href={`mailto:${selectedOffice.email}`} className="hover:text-slate-900 transition-colors">
                  {selectedOffice.email}
                </a>
              </div>
            </div>

            {/* Operational Focus Pillars */}
            <div className="pt-2 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-800 block">
                Regional Competency & Practice Areas
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedOffice.focus.map((f, i) => (
                  <div key={i} className="flex items-center gap-2 p-2.5 rounded-lg bg-white border border-black/[0.06] text-xs text-slate-700 shadow-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00a397] shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1.5 font-mono">
              <Clock className="w-3.5 h-3.5 text-[#00a397]" />
              SLA Delivery Model: 24/7 Follow-the-Sun
            </span>
            <a
              href={`mailto:${selectedOffice.email}?subject=Inquiry for ${selectedOffice.name}`}
              className="text-[#00a397] hover:text-[#0d9488] font-bold"
            >
              Direct Regional Inquiry →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
