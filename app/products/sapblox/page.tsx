import Link from 'next/link';
import { getProductById } from '@/data/products';
import { notFound } from 'next/navigation';
import { 
  CheckCircle2, 
  Lock, 
  ChevronRight,
  Database
} from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { AtmosphericBackground } from '@/components/brand';

export const metadata = {
  title: 'Product not available | INK IT Solutions',
  description: 'This product is not currently listed by INK IT Solutions.',
};

export default function SapBloxPage() {
  const product = getProductById('sapblox');
  if (!product) notFound();

  return (
    <div className="relative min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 bg-transparent text-[#F4F7FA]">
      <AtmosphericBackground variant="subtle" />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="relative z-10 flex items-center gap-2 text-xs text-slate-400 font-mono">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
        <Link href="/products" className="hover:text-white transition-colors">Products</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
        <span className="text-[#65DCD0] font-semibold">SAPBlox</span>
      </nav>

      {/* Hero Header */}
      <div className="relative z-10 rounded-3xl bg-black/75 border border-white/10 p-8 sm:p-12 lg:p-16 shadow-[0_25px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl overflow-hidden space-y-8">
        <div className="ambient-glow-teal -top-24 -right-24 opacity-20" />
        <div className="ambient-glow-blue -bottom-24 -left-24 opacity-15" />

        <div className="space-y-4 max-w-3xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-mono font-semibold">
            <Lock className="w-3.5 h-3.5 text-[#22A9A2] shrink-0" />
            <span>{product.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#F4F7FA] tracking-tight leading-tight">
            {product.headline}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            {product.description}
          </p>
        </div>

        {/* Quantified Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/8 relative z-10">
          {product.heroMetrics.map((m, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-black/60 border border-white/10 shadow-lg">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-[#65DCD0] block">
                {m.value}
              </span>
              <span className="text-xs text-slate-300 mt-1 block font-medium">
                {m.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Architecture Flow & Key Pillars */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Pillars & Ledger Flow */}
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#F4F7FA] tracking-tight">
              Cryptographic Consensus &amp; ERP Synchronization
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              SAPBlox allows enterprises to validate customer, vendor, asset, and material master records on an immutable ledger before transactions are committed to SAP S/4HANA.
            </p>

            <div className="space-y-3 pt-2">
              {product.architecturePoints.map((point, idx) => (
                <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-black/60 border border-white/10 shadow-lg backdrop-blur-xl">
                  <span className="w-6 h-6 rounded-full bg-[#22A9A2]/15 border border-[#22A9A2]/30 text-[#65DCD0] flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-xs text-slate-300 leading-relaxed">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Product Pillars */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#F4F7FA] tracking-tight">
              Core Capabilities &amp; Use Cases
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {product.keyPillars.map((pillar, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-black/60 border border-white/10 shadow-[0_15px_35px_rgba(0,0,0,0.6)] space-y-3 backdrop-blur-xl">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-[#22A9A2] shrink-0" />
                    <h4 className="text-sm font-bold text-[#F4F7FA]">{pillar.title}</h4>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {pillar.points.map((pt, i) => (
                      <div key={i} className="flex items-center gap-2 text-[11px] text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#22A9A2] shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Specifications */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#F4F7FA] tracking-tight">
              Technical Specifications &amp; Compatibility
            </h3>
            <div className="rounded-2xl bg-black/60 border border-white/10 shadow-[0_15px_35px_rgba(0,0,0,0.6)] overflow-hidden backdrop-blur-xl">
              <dl className="divide-y divide-white/8">
                {product.technicalSpecs.map((spec, i) => (
                  <div key={i} className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    <dt className="font-semibold text-slate-400">{spec.label}</dt>
                    <dd className="sm:col-span-2 text-[#65DCD0] font-mono text-[11px] sm:text-xs">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Right Sticky Inquiry Form */}
        <div className="lg:col-span-5 sticky top-28">
          <ContactForm defaultService="SAPBlox (Blockchain SAP Connector)" />
        </div>
      </div>
    </div>
  );
}
