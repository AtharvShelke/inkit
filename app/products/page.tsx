import Link from 'next/link';
import { productsData } from '@/data/products';
import { 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck,
  Cpu
} from 'lucide-react';
import { ChatInkSimulator } from '@/components/ChatInkSimulator';
import { ConsultationSection } from '@/components/ConsultationSection';
import { LiquidRippleCanvas } from '@/components/LiquidRippleCanvas';

export const metadata = {
  title: 'Proprietary Enterprise Products | Ink IT Solutions',
  description: 'Explore ChatINK (SAP Store Certified bi-directional SMS for SuccessFactors) and SAPBlox (Enterprise Blockchain Connector for SAP BTP).',
};

export default function ProductsPage() {
  return (
    <div className="relative min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20 bg-transparent text-[#18181b]">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00a397]/10 border border-[#00a397]/20 text-[#00a397] text-xs font-mono font-semibold">
          <Cpu className="w-3.5 h-3.5" />
          <span>In-House Software Engineering Division</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#18181b] tracking-tight leading-tight">
          Proprietary Enterprise Software
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Beyond IT consulting, INK IT Solutions engineers enterprise-grade software products that eliminate friction in talent acquisition, employee communications, and decentralized master record verification.
        </p>
      </div>

      {/* Featured Products Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {productsData.map((prod) => (
          <div
            key={prod.id}
            className="p-8 sm:p-10 rounded-3xl bg-white border border-black/[0.08] hover:border-[#00a397]/40 transition-all flex flex-col justify-between group shadow-2xs relative overflow-hidden"
          >
            <LiquidRippleCanvas color="#00a397" />
            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-semibold px-3 py-1 rounded-full bg-[#00a397]/10 border border-[#00a397]/20 text-[#00a397]">
                  {prod.badge}
                </span>
                {prod.sapStoreCertified && (
                  <span className="text-[10px] font-mono font-semibold text-emerald-800 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-emerald-600" />
                    Official SAP Store App
                  </span>
                )}
              </div>

              <div>
                <span className="text-xs font-mono text-slate-500 uppercase tracking-widest block font-medium">
                  {prod.tagline}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 group-hover:text-[#00a397] transition-colors mt-1">
                  {prod.name}
                </h2>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {prod.summary}
              </p>

              {/* Key Metrics Grid */}
              <div className="grid grid-cols-2 gap-3 py-2">
                {prod.heroMetrics.slice(0, 2).map((metric, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-[#f8f7f4] border border-black/[0.06]">
                    <span className="text-xl font-bold font-mono text-[#00a397] block">
                      {metric.value}
                    </span>
                    <span className="text-[11px] text-slate-600 mt-0.5 block font-medium">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Highlights */}
              <div className="space-y-2 pt-2 border-t border-black/[0.06]">
                {prod.keyPillars.slice(0, 3).map((pillar, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00a397] shrink-0 mt-0.5" />
                    <span><strong>{pillar.title}</strong>: {pillar.description}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-black/[0.06] flex items-center justify-between relative z-10">
              <span className="text-xs text-slate-500 font-mono">
                BTP Native Extension
              </span>
              <Link
                href={prod.id === 'chatink' ? '/products/chatink' : '/products/sapblox'}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00a397] hover:bg-[#00857b] text-white text-xs font-semibold tracking-wide transition-all shadow-xs cursor-pointer"
              >
                <span>Explore Technical Specs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Signature Interactive Live ChatINK Simulator */}
      <ChatInkSimulator />

      <ConsultationSection />
    </div>
  );
}
