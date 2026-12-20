'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { globalOffices, OfficeLocation } from '@/data/company';
import { CONTENT_SOURCES } from '@/data/content-sources';
import { MapPin, Phone, Mail, Globe2, Building2, CheckCircle2, Clock, ExternalLink, ArrowRight } from 'lucide-react';
import { Eyebrow } from '@/components/brand';

export function GlobalOfficesMap() {
  const [selectedOffice, setSelectedOffice] = useState<OfficeLocation>(globalOffices[0]);
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative border-t border-slate-200 pt-8 sm:pt-10 space-y-5">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="mb-2">
            <Eyebrow variant="light" icon={<Globe2 className="w-3.5 h-3.5 text-[#22A9A2]" />}>
              Company locations
            </Eyebrow>
          </div>
          <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 text-balance">
            Melbourne Headquarters &amp; Global Delivery Hubs
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-[62ch]">
            INK IT Solutions lists its headquarters at Suite 119, 370 St Kilda Road, Melbourne, Victoria. Delivery teams operate across Australia, India, the Middle East, the United States, Malaysia, and Singapore.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-sans text-[#00857b] font-medium shrink-0">
          <span className="w-2 h-2 rounded-full bg-[#22A9A2]" />
          <a
            href={CONTENT_SOURCES.sapPartnerProfile}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 underline underline-offset-2 hover:text-slate-900 transition-colors"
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
                className={`relative w-full text-left p-3 rounded-xl border transition-all duration-200 flex items-start justify-between group cursor-pointer overflow-hidden hover:-translate-y-0.5 ${
                  isSelected
                    ? 'bg-white border-[#22A9A2] text-slate-900 shadow-sm'
                    : 'bg-white/70 border-slate-200 hover:border-slate-300 hover:bg-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="office-active-rail"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-[#22A9A2]"
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 34 }
                    }
                    aria-hidden="true"
                  />
                )}
                <div className="pl-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={`text-xs sm:text-sm font-semibold ${isSelected ? 'text-[#00857b]' : 'text-slate-900'}`}>
                      {office.name}
                    </span>
                  </div>
                  <span className="text-xs text-slate-500 block">
                    {office.city}, {office.country}
                  </span>
                </div>
                <span className={`text-xs font-sans font-medium px-2 py-0.5 rounded tracking-normal shrink-0 ${
                  (office.type || office.category) === 'headquarters'
                    ? 'bg-[#22A9A2]/15 text-[#00857b] font-semibold border border-[#22A9A2]/30'
                    : 'bg-slate-100 text-slate-600 border border-slate-200'
                }`}>
                  {office.type || office.categoryLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Hub Detail Card */}
        <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selectedOffice.id}
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4 flex flex-col justify-between h-full"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div>
                    <span className="text-xs font-semibold text-[#00857b] block mb-0.5">
                      {selectedOffice.typeLabel || selectedOffice.categoryLabel}
                    </span>
                    <h4 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                      {selectedOffice.name}
                    </h4>
                  </div>
                  <Building2 className="w-5 h-5 text-[#22A9A2]" />
                </div>

                {/* Address & Contact Info */}
                <div className="space-y-2 text-xs sm:text-sm text-slate-600">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#22A9A2] shrink-0 mt-0.5" />
                    <span>
                      {selectedOffice.address}, {selectedOffice.city}, {selectedOffice.country}
                    </span>
                  </div>

                  {selectedOffice.phone && (
                    <div className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-[#22A9A2] shrink-0" />
                      <a href={`tel:${selectedOffice.phone}`} className="hover:text-slate-900 font-mono transition-colors">
                        {selectedOffice.phone}
                      </a>
                    </div>
                  )}

                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#22A9A2] shrink-0" />
                    <a href={`mailto:${selectedOffice.email}`} className="hover:text-slate-900 transition-colors">
                      {selectedOffice.email}
                    </a>
                  </div>
                </div>

                {/* Operational Focus Pillars */}
                <div className="pt-2 space-y-2">
                  <span className="text-xs font-medium text-slate-500 block">
                    Regional competency &amp; practice areas
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(selectedOffice.focus || ['Enterprise Delivery', 'Systems Integration']).map((f: string, i: number) => (
                      <motion.div
                        key={`${selectedOffice.id}-${f}`}
                        initial={reducedMotion ? false : { opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.28,
                          delay: reducedMotion ? 0 : i * 0.05,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 transition-all hover:border-[#22A9A2]/40 hover:bg-white"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#22A9A2] shrink-0" />
                        <span>{f}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1.5 font-sans">
                  <Clock className="w-3.5 h-3.5 text-[#22A9A2]" />
                  Official Office Presence
                </span>
                <a
                  href={`mailto:${selectedOffice.email}?subject=Inquiry for ${selectedOffice.name}`}
                  className="inline-flex items-center gap-1.5 text-[#00857b] hover:text-[#006e65] font-semibold transition-colors group"
                >
                  <span>Direct Regional Inquiry</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
