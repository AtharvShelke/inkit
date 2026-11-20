import Link from 'next/link';
import { productsData } from '@/data/products';
import { 
  ArrowRight, 
  CheckCircle2,
  ShieldCheck,
  Cpu
} from 'lucide-react';
import { ConsultationSection } from '@/components/ConsultationSection';
import { LiquidRippleCanvas } from '@/components/LiquidRippleCanvas';
import { AtmosphericBackground } from '@/components/brand';

export const metadata = {
  title: 'Proprietary Enterprise Products | Ink IT Solutions',
  description: 'Explore ChatInk, listed by SAP as a two-way conversational AI app for SAP SuccessFactors.',
};

export default function ProductsPage() {
  return (
    <div className="relative min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20 bg-transparent text-[#F4F7FA]">
      <AtmosphericBackground variant="subtle" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-mono font-semibold">
          <Cpu className="w-3.5 h-3.5 text-[#22A9A2]" />
          <span>INK IT Solutions product</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#F4F7FA] tracking-tight leading-tight">
          Products
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          ChatInk is listed in SAP’s partner profile as a two-way conversational AI app for SAP SuccessFactors.
        </p>
      </div>

      {/* Featured Products Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        {productsData.map((prod) => (
          <div
            key={prod.id}
            className="p-8 sm:p-10 rounded-3xl bg-black/70 border border-white/10 hover:border-[#22A9A2]/50 backdrop-blur-xl transition-all flex flex-col justify-between group shadow-[0_20px_50px_rgba(0,0,0,0.8)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.95)] relative overflow-hidden"
          >
            <LiquidRippleCanvas color="#22A9A2" />
            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0]">
                  {prod.badge}
                </span>
                {prod.sapStoreCertified && (
                  <span className="text-xs font-mono font-semibold text-[#65DCD0] bg-[#22A9A2]/10 border border-[#22A9A2]/30 px-2.5 py-0.5 rounded flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#22A9A2] shrink-0" />
                    Official SAP Store App
                  </span>
                )}
              </div>

              <div>
                <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block font-medium">
                  {prod.tagline}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F4F7FA] group-hover:text-[#65DCD0] transition-colors mt-1">
                  {prod.name}
                </h2>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {prod.summary}
              </p>

              {/* Key Metrics Grid */}
              {prod.heroMetrics.length > 0 && <div className="grid grid-cols-2 gap-3 py-2">
                {prod.heroMetrics.slice(0, 2).map((metric, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-black/60 border border-white/10 shadow-lg">
                    <span className="text-xl font-bold font-mono text-[#65DCD0] block">
                      {metric.value}
                    </span>
                    <span className="text-xs text-slate-300 mt-0.5 block font-medium">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>}

              {/* Highlights */}
              {prod.keyPillars.length > 0 && <div className="space-y-2 pt-2 border-t border-white/8">
                {prod.keyPillars.slice(0, 3).map((pillar, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-[#22A9A2] shrink-0 mt-0.5" />
                    <span><strong>{pillar.title}</strong>: {pillar.description}</span>
                  </div>
                ))}
              </div>}
            </div>

            <div className="pt-6 mt-6 border-t border-white/8 flex items-center justify-between relative z-10">
              <span className="text-xs text-slate-400 font-mono">
                Listed by SAP
              </span>
              <Link
                href={prod.id === 'chatink' ? '/products/chatink' : '/products/sapblox'}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] text-xs font-bold tracking-wide transition-all shadow-[0_0_20px_rgba(34,169,162,0.3)] cursor-pointer"
              >
                <span>Learn more</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10">
        <ConsultationSection />
      </div>
    </div>
  );
}
