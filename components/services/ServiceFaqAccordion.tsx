'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ServiceFaqItem } from '@/lib/cms-types';

export function ServiceFaqAccordion({ faqs }: { faqs: ServiceFaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faqs || faqs.length === 0) return null;

  return (
    <div className="divide-y divide-slate-200 rounded-2xl bg-white border border-slate-200 shadow-xs overflow-hidden">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className="p-5 sm:p-6">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
            >
              <span className="text-sm sm:text-base font-bold text-slate-900">
                {faq.question}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#00857b] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {faq.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
