'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface ProgressiveDisclosureProps {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export function ProgressiveDisclosure({
  title,
  eyebrow,
  children,
  defaultOpen = false,
}: ProgressiveDisclosureProps) {
  const [open, setOpen] = useState(defaultOpen);
  const reducedMotion = useReducedMotion();

  return (
    <div className="rounded-xl bg-white border border-slate-200 overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
      >
        <div className="space-y-0.5 min-w-0">
          {eyebrow && (
            <span className="block text-xs font-mono uppercase tracking-wider text-[#08766E] font-semibold">
              {eyebrow}
            </span>
          )}
          <span className="block text-sm sm:text-base font-bold text-[#0B1924]">
            {title}
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-[#08766E] shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={reducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-2 border-t border-slate-200/80 text-sm text-slate-600 leading-relaxed">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
