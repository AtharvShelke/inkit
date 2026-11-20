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

  const tags = ['all', ...new Set(companyMilestones.map((milestone) => milestone.tag))];

  const filtered = companyMilestones.filter((m) => {
    return selectedTag === 'all' || m.tag.toLowerCase() === selectedTag.toLowerCase();
  });

  return (
    <div className="space-y-10">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <div className="flex justify-center">
          <Eyebrow variant="dark" icon={<Clock className="w-3.5 h-3.5 text-[#22A9A2]" />}>
            Company history
          </Eyebrow>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F4F7FA] tracking-tight">
          Company milestones
        </h2>
        <p className="text-xs text-slate-400">
          A short timeline of milestones listed in the company’s published story.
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
                ? 'bg-[#22A9A2] text-[#050B17] font-bold shadow-[0_0_15px_rgba(34,169,162,0.35)]'
                : 'bg-black/60 border border-white/10 text-slate-300 hover:text-white hover:border-[#22A9A2]/40 hover:bg-black/80 backdrop-blur-md'
            }`}
          >
            {tag === 'all' ? 'All Eras' : tag}
          </button>
        ))}
      </div>

      {/* Interactive Path Pipeline */}
      <div className="relative border-l-2 border-[#22A9A2]/30 ml-4 md:ml-28 space-y-8 pl-6 md:pl-10">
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
                  <span className="hidden md:inline text-xs font-mono font-bold text-slate-400 group-hover:text-[#65DCD0] transition-colors">
                    {m.year}
                  </span>
                  <div className={`w-3.5 h-3.5 rounded-full border-2 transition-all ${
                    isCurrent 
                      ? 'bg-[#22A9A2] border-[#050B17] ring-4 ring-[#22A9A2]/40 scale-125' 
                      : 'bg-black border-[#22A9A2] group-hover:bg-[#22A9A2]'
                  }`} />
                </div>

                {/* Milestone Detail Card */}
                <div className={`p-5 rounded-2xl border transition-all ${
                  isCurrent 
                    ? 'bg-black/90 border-[#22A9A2]/50 shadow-[0_0_30px_rgba(34,169,162,0.15)] ring-1 ring-[#22A9A2]/30' 
                    : 'bg-black/60 border border-white/10 hover:bg-black/80 hover:border-[#22A9A2]/40 backdrop-blur-xl'
                }`}>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#22A9A2]/15 text-[#65DCD0] font-bold">
                      {m.tag}
                    </span>
                    <span className="md:hidden text-xs font-mono font-bold text-slate-400">
                      {m.year}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#F4F7FA] group-hover:text-[#65DCD0] transition-colors">
                    {m.title}
                  </h3>

                  <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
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
