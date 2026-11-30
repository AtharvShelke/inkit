'use client';

import { useState } from 'react';
import { Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { companyMilestones } from '@/data/company';
import { Eyebrow } from '@/components/brand/Eyebrow';
import { MOTION } from '@/lib/motion';
import { handleSpotlightMove } from '@/lib/spotlight';

export function MilestoneTimeline() {
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [expandedYear, setExpandedYear] = useState<string>(companyMilestones[companyMilestones.length - 1].year);

  const tags = ['all', ...new Set(companyMilestones.map((milestone) => milestone.tag))];

  const filtered = companyMilestones.filter((m) => {
    return selectedTag === 'all' || m.tag.toLowerCase() === selectedTag.toLowerCase();
  });

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="text-center max-w-xl mx-auto space-y-1.5">
        <div className="flex justify-center">
          <Eyebrow variant="dark" icon={<Clock className="w-3.5 h-3.5 text-[#22A9A2]" />}>
            Company history
          </Eyebrow>
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-[#F4F7FA] tracking-tight">
          Company milestones
        </h2>
        <p className="text-xs text-slate-400">
          A short timeline of milestones listed in the company’s published story.
        </p>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {tags.map((tag) => {
          const isSelected = selectedTag === tag;
          return (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium tracking-normal transition-colors cursor-pointer ${
                isSelected
                  ? 'text-[#041817] font-semibold'
                  : 'bg-white/[0.03] border border-white/10 text-slate-300 hover:text-white hover:border-white/20'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="milestone-tag-pill"
                  transition={MOTION.springs.snappy}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-gradient-to-b from-[#25BFB7] to-[#1A948E] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3)]"
                />
              )}
              <span className="relative z-10">{tag === 'all' ? 'All Eras' : tag}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Path Pipeline */}
      <div className="relative border-l border-[#22A9A2]/30 ml-4 md:ml-24 space-y-4 pl-5 md:pl-8">
        <AnimatePresence>
          {filtered.map((m, idx) => {
            const isCurrent = expandedYear === m.year;
            return (
              <motion.div 
                key={m.year + idx}
                layout
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: MOTION.durations.base, ease: MOTION.easings.smooth }}
                className="relative group cursor-pointer"
                onClick={() => setExpandedYear(m.year)}
              >
                {/* Year Badge on Left Rail */}
                <div className="absolute -left-[29px] md:-left-[70px] top-4 flex items-center gap-2">
                  <span className="hidden md:inline text-xs font-bold text-slate-400 group-hover:text-[#54F0E4] transition-colors">
                    {m.year}
                  </span>
                  <div className={`w-2.5 h-2.5 rounded-full border transition-all ${
                    isCurrent 
                      ? 'bg-[#22A9A2] border-[#22A9A2] ring-3 ring-[#22A9A2]/30 scale-125' 
                      : 'bg-[#050B17] border-slate-500 group-hover:border-[#22A9A2]'
                  }`} />
                </div>

                {/* Milestone Detail Card */}
                <div
                  onPointerMove={handleSpotlightMove}
                  className={`linear-spotlight p-3.5 sm:p-4 rounded-xl border transition-all ${
                    isCurrent
                      ? 'liquid-glass border-[#22A9A2]/60 ring-1 ring-[#22A9A2]/30'
                      : 'bg-white/[0.015] border-white/10 hover:border-white/20 hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#22A9A2]/15 text-[#54F0E4] border border-[#22A9A2]/30">
                      {m.tag}
                    </span>
                    <span className="md:hidden text-xs font-bold text-slate-400">
                      {m.year}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#54F0E4] transition-colors">
                    {m.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed font-normal">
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
