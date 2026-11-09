'use client';

import React, { useState, useEffect, useRef, useSyncExternalStore, useCallback } from 'react';
import gsap from 'gsap';
import { Calculator, ArrowRight } from 'lucide-react';
import { Eyebrow, Mascot } from '@/components/brand';
import { InkButton } from '@/components/motion';

function useReducedMotion(): boolean {
  const subscribe = useCallback((callback: () => void) => {
    if (typeof window === 'undefined') return () => {};
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    media.addEventListener('change', callback);
    return () => media.removeEventListener('change', callback);
  }, []);

  const getSnapshot = () => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };

  const getServerSnapshot = () => false;

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function RoiCalculator() {
  const [erpUsers, setErpUsers] = useState<number>(350);
  const [annualTickets, setAnnualTickets] = useState<number>(45000);
  const [fieldTechs, setFieldTechs] = useState<number>(35);

  // Animated display values (tweened over 0.6s)
  const [displaySavings, setDisplaySavings] = useState<number>(550000);
  const [displayHours, setDisplayHours] = useState<number>(28000);
  const [mascotState, setMascotState] = useState<'idle' | 'celebrate' | 'think'>('idle');

  const prevSavingsRef = useRef<number>(550000);
  const tweenObjRef = useRef<{ savings: number; hours: number }>({ savings: 550000, hours: 28000 });
  const isReducedMotion = useReducedMotion();

  // Calculate targets
  const erpSavings = erpUsers * 3.2 * 12 * 65 * 0.45;
  const ticketSavings = annualTickets * 11.5 * 0.6;
  const fieldSavings = fieldTechs * 4200;

  const targetSavings = Math.round(erpSavings + ticketSavings + fieldSavings);
  const paybackMonths = Math.max(3.2, 8.5 - (erpUsers / 300)).toFixed(1);
  const targetHours = Math.round(erpUsers * 3.2 * 12 * 0.45 + (annualTickets * 0.4));

  // Animate numbers with GSAP tween (0.6s) and check for >20% change for mascot celebrate
  useEffect(() => {
    const prev = prevSavingsRef.current;
    const diffRatio = Math.abs(targetSavings - prev) / (prev || 1);

    if (diffRatio > 0.2) {
      setMascotState('celebrate');
      const timer = setTimeout(() => {
        setMascotState('idle');
      }, 2500);
      return () => clearTimeout(timer);
    }
    prevSavingsRef.current = targetSavings;
  }, [targetSavings]);

  useEffect(() => {
    if (isReducedMotion) return;

    const tween = gsap.to(tweenObjRef.current, {
      savings: targetSavings,
      hours: targetHours,
      duration: 0.6,
      ease: 'power2.out',
      onUpdate: () => {
        setDisplaySavings(Math.round(tweenObjRef.current.savings));
        setDisplayHours(Math.round(tweenObjRef.current.hours));
      },
    });

    return () => {
      tween.kill();
    };
  }, [targetSavings, targetHours, isReducedMotion]);

  const finalSavings = isReducedMotion ? targetSavings : displaySavings;
  const finalHours = isReducedMotion ? targetHours : displayHours;

  return (
    <div className="relative rounded-3xl bg-[#021c17] border border-white/10 p-6 sm:p-10 lg:p-12 text-white shadow-2xl select-none">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
        <div className="space-y-2">
          <Eyebrow variant="forest" icon={<Calculator className="w-3.5 h-3.5 text-teal-300" />}>
            Financial impact model
          </Eyebrow>
          <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white text-balance">
            Enterprise ROI &amp; Operational Efficiency
          </h3>
          <p className="text-sm sm:text-base text-slate-300 font-sans max-w-[62ch]">
            Simulate your projected cost reductions and labor velocity when transitioning to SAP S/4HANA Clean Core, SAP Joule AI, and BTP microservices.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start md:self-auto">
          {/* Peeking Mascot Reacting to Calculation Results */}
          <div className="w-14 h-14 flex items-center justify-center shrink-0">
            <Mascot state={mascotState} size={52} lookAtPointer={true} />
          </div>
          <div className="text-xs font-sans px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-teal-200">
            APAC &amp; Middle East Enterprise Model
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-start">
        {/* Sliders Input Column (No Nested Cards - Clean Rows) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Slider 1: ERP Users */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-white/5 space-y-3">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="font-semibold text-slate-200">Enterprise ERP Users / Seats</span>
              <span className="font-mono text-teal-300 font-bold text-sm sm:text-base">{erpUsers} users</span>
            </div>
            <input
              type="range"
              aria-label="Enterprise ERP Users / Seats"
              min={25}
              max={2500}
              step={25}
              value={erpUsers}
              onChange={(e) => setErpUsers(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#22A9A2]"
            />
            <div className="flex justify-between text-xs font-mono text-slate-400">
              <span>25</span>
              <span>1,250</span>
              <span>2,500+ users</span>
            </div>
          </div>

          {/* Slider 2: Annual Support Tickets */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-white/5 space-y-3">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="font-semibold text-slate-200">Annual Customer Support Requests</span>
              <span className="font-mono text-teal-300 font-bold text-sm sm:text-base">{annualTickets.toLocaleString('en-US')} req/yr</span>
            </div>
            <input
              type="range"
              aria-label="Annual Customer Service Requests"
              min={5000}
              max={250000}
              step={5000}
              value={annualTickets}
              onChange={(e) => setAnnualTickets(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#22A9A2]"
            />
            <div className="flex justify-between text-xs font-mono text-slate-400">
              <span>5,000</span>
              <span>125,000</span>
              <span>250,000+</span>
            </div>
          </div>

          {/* Slider 3: Field Technicians */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-white/5 space-y-3">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="font-semibold text-slate-200">Field Service Technicians</span>
              <span className="font-mono text-teal-300 font-bold text-sm sm:text-base">{fieldTechs} engineers</span>
            </div>
            <input
              type="range"
              aria-label="Field Service Technicians"
              min={5}
              max={200}
              step={5}
              value={fieldTechs}
              onChange={(e) => setFieldTechs(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#22A9A2]"
            />
            <div className="flex justify-between text-xs font-mono text-slate-400">
              <span>5</span>
              <span>100</span>
              <span>200+ engineers</span>
            </div>
          </div>
        </div>

        {/* Results Column (No Nested Cards) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#042821] to-[#011410] border border-[#22A9A2]/30 space-y-6">
            <div aria-live="polite" aria-atomic="true">
              <span className="text-xs font-sans text-slate-300 uppercase tracking-wider block">
                Estimated Annual Net Savings
              </span>
              <span className="font-display text-4xl sm:text-5xl font-extrabold text-teal-300 tracking-tight block mt-1">
                ${finalSavings.toLocaleString('en-US')}
              </span>
              <span className="text-xs font-sans text-teal-200 mt-1 block">
                AUD · Direct cost recovery &amp; labor reallocation
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div>
                <span className="font-display text-2xl font-bold text-white block">
                  {paybackMonths} mo
                </span>
                <span className="text-xs font-sans text-slate-400">
                  Target Breakeven
                </span>
              </div>

              <div>
                <span className="font-display text-2xl font-bold text-white block">
                  {finalHours.toLocaleString('en-US')} hrs
                </span>
                <span className="text-xs font-sans text-slate-400">
                  Productive Hours Saved
                </span>
              </div>
            </div>

            <div className="pt-2">
              <InkButton
                href="/contact-us"
                variant="primary"
                className="w-full py-3.5 text-sm font-semibold tracking-wide justify-center"
              >
                <span>Request Custom ROI Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </InkButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
