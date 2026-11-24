import Link from 'next/link';
import { getProductById } from '@/data/products';
import { notFound } from 'next/navigation';
import { 
  CheckCircle2, 
  Lock, 
  ChevronRight,
  Database,
  ArrowRight
} from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { AtmosphericBackground } from '@/components/brand';

export const metadata = {
  title: 'SAPBlox | Blockchain Master Data Ledger for SAP | INK IT Solutions',
  description: 'SAPBlox connects SAP S/4HANA to distributed cryptographic ledgers, providing immutable master record verification and fraud prevention.',
};

export default function SapBloxPage() {
  const product = getProductById('sapblox');
  if (!product) notFound();

  return (
    <div className="relative min-h-screen bg-[#050B17] text-[#F4F7FA] overflow-x-hidden">
      <AtmosphericBackground variant="subtle" />

      {/* Main Expansive Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 space-y-10 sm:space-y-12">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="relative z-10 flex items-center gap-2 text-xs text-slate-400 font-sans">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          <Link href="/products" className="hover:text-white transition-colors">Products</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          <span className="text-[#54F0E4] font-medium">SAPBlox</span>
        </nav>

        {/* Hero Header */}
        <div className="relative z-10 space-y-4">
          <div className="space-y-2.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#22A9A2]/15 border border-[#22A9A2]/30 text-[#54F0E4] text-xs font-semibold">
              <Lock className="w-3.5 h-3.5 text-[#22A9A2] shrink-0" />
              <span>{product.badge}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
              {product.headline}
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal max-w-2xl">
              {product.description}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <Link
                href="/docs/sapblox"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] text-xs font-semibold shadow-[0_0_15px_rgba(34,169,162,0.3)] transition-all cursor-pointer"
              >
                <span>Read Technical Documentation</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 text-xs font-semibold text-slate-200 transition-all cursor-pointer"
              >
                <span>All Products</span>
              </Link>
            </div>
          </div>

          {/* Quantified Metrics — Full-Width Border-Y Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10 border-y border-white/10 py-4 sm:py-5 text-center">
            {product.heroMetrics.map((m, idx) => (
              <div key={idx} className="py-2.5 sm:py-0 px-4 space-y-1">
                <span className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-mono text-[#54F0E4] block" data-numeric="true">
                  {m.value}
                </span>
                <span className="text-xs text-slate-300 block font-medium">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Architecture Flow & Key Pillars — 12-Column Layout */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start border-t border-white/10 pt-8">
          
          {/* Left: Pillars & Ledger Flow */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-6 sm:space-y-8">
            
            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                Cryptographic Consensus &amp; ERP Synchronization
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                SAPBlox allows enterprises to validate customer, vendor, asset, and material master records on an immutable ledger before transactions are committed to SAP S/4HANA.
              </p>

              <div className="space-y-2 pt-1">
                {product.architecturePoints.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/10">
                    <span className="w-5 h-5 rounded-full bg-[#22A9A2]/15 border border-[#22A9A2]/30 text-[#54F0E4] flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5" data-numeric="true">
                      {idx + 1}
                    </span>
                    <span className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Product Pillars */}
            <div className="space-y-3">
              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Core Capabilities &amp; Use Cases
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {product.keyPillars.map((pillar, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/40 transition-all space-y-2">
                    <div className="flex items-center gap-2">
                      <Database className="w-4 h-4 text-[#22A9A2] shrink-0" />
                      <h4 className="text-xs sm:text-sm font-bold text-white">{pillar.title}</h4>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed font-normal">
                      {pillar.description}
                    </p>
                    <div className="space-y-1 pt-1.5 border-t border-white/[0.06]">
                      {pillar.points.map((pt, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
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
            <div className="space-y-3">
              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Technical Specifications &amp; Compatibility
              </h3>
              <div className="rounded-xl bg-white/[0.02] border border-white/10 overflow-hidden">
                <dl className="divide-y divide-white/[0.08]">
                  {product.technicalSpecs.map((spec, i) => (
                    <div key={i} className="px-4 py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs sm:text-sm">
                      <dt className="font-semibold text-slate-400">{spec.label}</dt>
                      <dd className="sm:col-span-2 text-[#54F0E4] font-mono text-xs sm:text-sm" data-numeric="true">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

          </div>

          {/* Right Sticky Inquiry Form */}
          <div className="lg:col-span-5 xl:col-span-4 sticky top-28">
            <ContactForm defaultService="SAPBlox (Blockchain SAP Connector)" />
          </div>

        </div>

      </div>
    </div>
  );
}
