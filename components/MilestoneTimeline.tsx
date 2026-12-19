'use client';

import { useState } from 'react';
import { Clock } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { companyMilestones } from '@/data/company';
import { Eyebrow } from '@/components/brand/Eyebrow';
import { MOTION } from '@/lib/motion';

export function MilestoneTimeline() {
  const reducedMotion = useReducedMotion();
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
          <Eyebrow variant="light" icon={<Clock className="w-3.5 h-3.5 text-[#22A9A2]" />}>
            Company history
          </Eyebrow>
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
          Company milestones
        </h2>
        <p className="text-xs text-slate-500">
          A short timeline of milestones listed in the company’s published story.
        </p>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {tags.map((tag) => (
          <button
            key={tag}
            aria-pressed={selectedTag === tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-3 py-1 rounded-lg text-xs font-medium tracking-normal transition-all cursor-pointer ${
              selectedTag === tag
                ? 'bg-[#22A9A2] text-white font-semibold shadow-xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            {tag === 'all' ? 'All Eras' : tag}
          </button>
        ))}
      </div>

      {/* Interactive Path Pipeline */}
      <div className="relative border-l border-[#22A9A2]/30 ml-4 md:ml-24 space-y-4 pl-5 md:pl-8">
        <AnimatePresence initial={false}>
          {filtered.map((m, idx) => {
            const isCurrent = expandedYear === m.year;
            return (
              <motion.div 
                key={m.year + idx}
                layout
                initial={reducedMotion ? false : { x: -8 }}
                animate={{ x: 0 }}
                exit={reducedMotion ? undefined : { x: -8 }}
                transition={{ duration: reducedMotion ? 0 : MOTION.durations.base, ease: MOTION.easings.smooth }}
                className="relative group cursor-pointer"
                role="button"
                tabIndex={0}
                aria-pressed={isCurrent}
                onClick={() => setExpandedYear(m.year)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setExpandedYear(m.year);
                  }
                }}
              >
                {/* Year Badge on Left Rail */}
                <div className="absolute -left-[29px] md:-left-[70px] top-4 flex items-center gap-2">
                  <span className="hidden md:inline text-xs font-bold text-slate-500 group-hover:text-[#00857b] transition-colors">
                    {m.year}
                  </span>
                  <div className={`w-2.5 h-2.5 rounded-full border transition-all ${
                    isCurrent 
                      ? 'bg-[#22A9A2] border-[#22A9A2] ring-3 ring-[#22A9A2]/30 scale-125' 
                      : 'bg-white border-slate-400 group-hover:border-[#22A9A2]'
                  }`} />
                </div>

                {/* Milestone Detail Card */}
                <div className={`p-3.5 sm:p-4 rounded-xl border transition-all ${
                  isCurrent 
                    ? 'bg-white border-[#22A9A2]/60 ring-1 ring-[#22A9A2]/25 shadow-sm' 
                    : 'bg-white/75 border-slate-200 hover:border-slate-300 hover:bg-white'
                }`}>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#22A9A2]/10 text-[#00857b] border border-[#22A9A2]/25">
                      {m.tag}
                    </span>
                    <span className="md:hidden text-xs font-bold text-slate-500">
                      {m.year}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#00857b] transition-colors">
                    {m.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed font-normal">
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
