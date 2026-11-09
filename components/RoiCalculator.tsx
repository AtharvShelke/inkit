'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calculator, ArrowRight, TrendingUp, Clock, Sparkles } from 'lucide-react';

export function RoiCalculator() {
  const [erpUsers, setErpUsers] = useState<number>(350);
  const [annualTickets, setAnnualTickets] = useState<number>(45000);
  const [fieldTechs, setFieldTechs] = useState<number>(35);

  const erpSavings = erpUsers * 3.2 * 12 * 65 * 0.45;
  const ticketSavings = annualTickets * 11.5 * 0.6;
  const fieldSavings = fieldTechs * 4200;

  const totalAnnualSavings = Math.round(erpSavings + ticketSavings + fieldSavings);
  const paybackMonths = (Math.max(3.2, 8.5 - (erpUsers / 300))).toFixed(1);
  const hoursSavedAnnual = Math.round(erpUsers * 3.2 * 12 * 0.45 + (annualTickets * 0.4));

  return (
    <div className="relative rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-8 lg:p-10 shadow-[0_15px_45px_-10px_rgba(0,0,0,0.05)]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-black/[0.06]">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Calculator className="w-4 h-4 text-[#00a397]" />
            <span className="text-[11px] font-mono tracking-widest text-[#00a397] font-semibold uppercase">
              Financial Impact Model
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Enterprise ROI & Efficiency Calculator
          </h3>
          <p className="text-sm text-slate-600 mt-1 max-w-xl">
            Simulate your operational efficiency gains and projected cost reductions when modernizing to SAP S/4HANA Clean Core, SAP Joule AI, and SAP CX.
          </p>
        </div>

        <div className="px-3.5 py-1.5 rounded-full bg-[#00a397]/10 border border-[#00a397]/20 text-[#00a397] text-xs font-mono font-bold">
          Benchmark: APAC & Middle East Tier-1 Enterprises
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
        {/* Sliders Input Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Slider 1: ERP Users */}
          <div className="p-4 rounded-2xl bg-[#f8f9fa] border border-black/[0.06] space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-800">Enterprise ERP Users / Seats</span>
              <span className="font-mono text-[#00a397] font-bold text-sm">{erpUsers} users</span>
            </div>
            <input
              type="range"
              aria-label="Enterprise ERP Users / Seats"
              min={25}
              max={2500}
              step={25}
              value={erpUsers}
              onChange={(e) => setErpUsers(parseInt(e.target.value, 10))}
              className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#00a397]"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>25 users</span>
              <span>1,250</span>
              <span>2,500+ users</span>
            </div>
          </div>

          {/* Slider 2: Annual Support Tickets */}
          <div className="p-4 rounded-2xl bg-[#f8f9fa] border border-black/[0.06] space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-800">Annual Customer Service & Support Requests</span>
              <span className="font-mono text-[#00a397] font-bold text-sm">{annualTickets.toLocaleString()} req/yr</span>
            </div>
            <input
              type="range"
              aria-label="Annual Customer Service & Support Requests"
              min={5000}
              max={250000}
              step={5000}
              value={annualTickets}
              onChange={(e) => setAnnualTickets(parseInt(e.target.value, 10))}
              className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#00a397]"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>5,000</span>
              <span>125,000</span>
              <span>250,000+</span>
            </div>
          </div>

          {/* Slider 3: Field Technicians */}
          <div className="p-4 rounded-2xl bg-[#f8f9fa] border border-black/[0.06] space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-800">Field Service Engineers / Mobile Technicians</span>
              <span className="font-mono text-[#00a397] font-bold text-sm">{fieldTechs} technicians</span>
            </div>
            <input
              type="range"
              aria-label="Field Service Engineers / Mobile Technicians"
              min={0}
              max={200}
              step={5}
              value={fieldTechs}
              onChange={(e) => setFieldTechs(parseInt(e.target.value, 10))}
              className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#00a397]"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>0 (None)</span>
              <span>100</span>
              <span>200+ techs</span>
            </div>
          </div>
        </div>

        {/* Output Metrics Card */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-[#f0f7f5] border border-[#00a397]/30 shadow-sm flex flex-col justify-between space-y-6">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-600 font-semibold flex items-center gap-1.5 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#00a397]" />
              Projected Annual Value
            </span>
            <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight flex items-baseline gap-1 font-mono">
              <span className="text-[#00a397]">$</span>
              <span>{(totalAnnualSavings / 1000).toFixed(0)}k</span>
              <span className="text-xs font-normal text-slate-500 font-sans">/ year</span>
            </div>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Estimated recurrent direct savings across transactional automation, accelerated ticket turnaround, and optimized technician routing.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 py-4 border-y border-black/[0.06]">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-slate-600 text-[11px]">
                <Clock className="w-3.5 h-3.5 text-[#00a397]" />
                <span>Payback Horizon</span>
              </div>
              <span className="text-base font-bold text-slate-900 font-mono">{paybackMonths} Months</span>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-slate-600 text-[11px]">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                <span>Hours Reclaimed</span>
              </div>
              <span className="text-base font-bold text-slate-900 font-mono">{hoursSavedAnnual.toLocaleString()} hrs</span>
            </div>
          </div>

          <Link
            href={`/contact-us?interest=Transformation+Advisory&savings=${Math.round(totalAnnualSavings)}`}
            className="group flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-[#00a397] hover:bg-[#0d9488] text-white font-bold text-xs tracking-wide transition-all shadow-sm"
          >
            <span>Request Full Business Case Audit</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
