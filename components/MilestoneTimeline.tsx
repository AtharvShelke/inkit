'use client';

import { useState } from 'react';
import { Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { companyMilestones } from '@/data/company';
import { Eyebrow } from '@/components/brand/Eyebrow';
import { MOTION } from '@/lib/motion';

export function MilestoneTimeline() {
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [expandedYear, setExpandedYear] = useState<string>(companyMilestones[companyMilestones.length - 1].year);

  const tags = ['all', 'Foundation', 'Global Scale', 'SAP Partnership', 'Accreditation', 'AI Frontier'];

  const filtered = companyMilestones.filter((m) => {
    return selectedTag === 'all' || m.tag.toLowerCase() === selectedTag.toLowerCase();
  });

  return (
    <div className="space-y-10">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <div className="flex justify-center">
          <Eyebrow icon={<Clock className="w-3.5 h-3.5" />}>
            The historical evolution (2014 – 2026)
          </Eyebrow>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181b] tracking-tight">
          Over a Decade of Breakthrough Milestones
        </h2>
        <p className="text-xs text-slate-600">
          From a two-person engineering desk in Melbourne to an award-winning SAP Gold Partner with 10 global delivery hubs.
        </p>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
              selectedTag === tag
                ? 'bg-[#007f74] text-white shadow-xs'
                : 'bg-white border border-black/[0.08] text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            {tag === 'all' ? 'All Eras' : tag}
          </button>
        ))}
      </div>

      {/* Interactive Path Pipeline */}
      <div className="relative border-l-2 border-[#007f74]/25 ml-4 md:ml-28 space-y-8 pl-6 md:pl-10">
        <AnimatePresence>
          {filtered.map((m, idx) => {
            const isCurrent = expandedYear === m.year;
            return (
              <motion.div 
                key={m.year + idx}
                layout
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: MOTION.durations.base, ease: MOTION.easings.smooth }}
                className="relative group cursor-pointer"
                onClick={() => setExpandedYear(m.year)}
              >
                {/* Year Badge on Left Rail */}
                <div className="absolute -left-[37px] md:-left-[88px] top-1.5 flex items-center gap-2">
                  <span className="hidden md:inline text-xs font-mono font-bold text-slate-600 group-hover:text-[#007f74] transition-colors">
                    {m.year}
                  </span>
                  <div className={`w-3.5 h-3.5 rounded-full border-2 transition-all ${
                    isCurrent 
                      ? 'bg-[#007f74] border-white ring-4 ring-[#007f74]/30 scale-125' 
                      : 'bg-white border-[#007f74] group-hover:bg-[#007f74]'
                  }`} />
                </div>

                {/* Milestone Detail Card */}
                <div className={`p-5 rounded-2xl border transition-all ${
                  isCurrent 
                    ? 'bg-white border-[#007f74] shadow-[0_8px_24px_-6px_rgba(0,127,116,0.18)] ring-1 ring-[#007f74]/25' 
                    : 'bg-white/70 border-black/[0.06] hover:bg-white hover:border-black/15'
                }`}>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#007f74]/10 text-[#005a52] font-bold">
                      {m.tag}
                    </span>
                    <span className="md:hidden text-xs font-mono font-bold text-slate-600">
                      {m.year}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-[#007f74] transition-colors">
                    {m.title}
                  </h3>

                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {m.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
