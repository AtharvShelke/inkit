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

export const metadata = {
  title: 'SAPBlox | Enterprise Blockchain Connector for SAP BTP | Ink IT Solutions',
  description: 'Single version of truth across decentralized systems, enabling insightful business decisions powered by blockchain and SAP BTP.',
};

export default function SapBloxPage() {
  const product = getProductById('sapblox');
  if (!product) notFound();

  return (
    <div className="relative min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 bg-transparent text-[#18181b]">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 font-mono">
        <Link href="/" className="hover:text-slate-900 transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/products" className="hover:text-slate-900 transition-colors">Products</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#00a397] font-semibold">SAPBlox</span>
      </nav>

      {/* Hero Header */}
      <div className="relative rounded-3xl bg-gradient-to-br from-[#f8fcfb] via-[#ffffff] to-[#f4f8f6] border border-black/[0.08] p-8 sm:p-12 lg:p-16 shadow-[0_20px_50px_-15px_rgba(0,163,151,0.1)] overflow-hidden space-y-8">
        <div className="ambient-glow-teal -top-24 -right-24 opacity-20" />
        <div className="ambient-glow-blue -bottom-24 -left-24 opacity-15" />

        <div className="space-y-4 max-w-3xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00a397]/10 border border-[#00a397]/20 text-[#00a397] text-xs font-mono font-semibold">
            <Lock className="w-3.5 h-3.5" />
            <span>{product.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#18181b] tracking-tight leading-tight">
            {product.headline}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            {product.description}
          </p>
        </div>

        {/* Quantified Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-black/[0.06] relative z-10">
          {product.heroMetrics.map((m, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-[#f8f7f4] border border-black/[0.06]">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-[#00a397] block">
                {m.value}
              </span>
              <span className="text-xs text-slate-600 mt-1 block font-medium">
                {m.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Architecture Flow & Key Pillars */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Pillars & Ledger Flow */}
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#18181b] tracking-tight">
              Cryptographic Consensus & ERP Synchronization
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              SAPBlox allows enterprises to validate customer, vendor, asset, and material master records on an immutable ledger before transactions are committed to SAP S/4HANA.
            </p>

            <div className="space-y-3 pt-2">
              {product.architecturePoints.map((point, idx) => (
                <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-white border border-black/[0.06] shadow-2xs">
                  <span className="w-6 h-6 rounded-full bg-[#00a397]/10 border border-[#00a397]/30 text-[#00a397] flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-xs text-slate-700 leading-relaxed">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Product Pillars */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#18181b] tracking-tight">
              Core Capabilities & Use Cases
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {product.keyPillars.map((pillar, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-white border border-black/[0.08] shadow-2xs space-y-3">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-[#00a397]" />
                    <h4 className="text-sm font-bold text-slate-900">{pillar.title}</h4>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {pillar.points.map((pt, i) => (
                      <div key={i} className="flex items-center gap-2 text-[11px] text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#00a397] shrink-0" />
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
            <h3 className="text-lg font-bold text-[#18181b] tracking-tight">
              Technical Specifications & Compatibility
            </h3>
            <div className="rounded-2xl bg-white border border-black/[0.08] shadow-2xs overflow-hidden">
              <dl className="divide-y divide-black/[0.06]">
                {product.technicalSpecs.map((spec, i) => (
                  <div key={i} className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    <dt className="font-semibold text-slate-500">{spec.label}</dt>
                    <dd className="sm:col-span-2 text-slate-900 font-mono text-[11px] sm:text-xs">{spec.value}</dd>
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
