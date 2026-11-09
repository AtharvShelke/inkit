import Link from 'next/link';
import { getProductById } from '@/data/products';
import { notFound } from 'next/navigation';
import { 
  ShieldCheck, 
  ChevronRight 
} from 'lucide-react';
import { ChatInkSimulator } from '@/components/ChatInkSimulator';
import { ContactForm } from '@/components/ContactForm';

export const metadata = {
  title: 'ChatINK | Bi-Directional SMS for SAP SuccessFactors | Ink IT Solutions',
  description: 'Revolutionize recruitment with BTP bi-directional API for SuccessFactors Recruiting 2-way messaging. SAP Store certified partner application.',
};

export default function ChatInkPage() {
  const product = getProductById('chatink');
  if (!product) notFound();

  return (
    <div className="relative min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 bg-transparent text-[#18181b]">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 font-mono">
        <Link href="/" className="hover:text-slate-900 transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/products" className="hover:text-slate-900 transition-colors">Products</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#00a397] font-semibold">ChatINK</span>
      </nav>

      {/* Hero Header */}
      <div className="relative rounded-3xl bg-gradient-to-br from-[#f8fcfb] via-[#ffffff] to-[#f4f8f6] border border-black/[0.08] p-8 sm:p-12 lg:p-16 shadow-[0_20px_50px_-15px_rgba(0,163,151,0.1)] overflow-hidden space-y-8">
        <div className="ambient-glow-teal -top-24 -right-24 opacity-20" />
        <div className="ambient-glow-blue -bottom-24 -left-24 opacity-15" />

        <div className="space-y-4 max-w-3xl relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-[11px] font-mono font-semibold px-3 py-1 rounded-full bg-[#00a397]/10 border border-[#00a397]/20 text-[#00a397]">
              {product.badge}
            </span>
            <span className="text-[10px] font-mono font-semibold text-emerald-800 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              SAP Certified Integration for SAP BTP
            </span>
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

      {/* Live Interactive Simulator Section */}
      <ChatInkSimulator />

      {/* Architecture Flow & Technical Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Architecture Flow & Specifications */}
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#18181b] tracking-tight">
              End-to-End Architectural Data Flow
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Engineered natively on SAP Business Technology Platform (BTP), ChatINK uses secure webhooks and event-mesh triggers to orchestrate candidate messages without creating on-premise infrastructure burden.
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

          {/* Technical Specifications Table */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#18181b] tracking-tight">
              Enterprise Technical Specifications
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

        {/* Right Sticky Trial / Pilot Request Form */}
        <div className="lg:col-span-5 sticky top-28">
          <ContactForm defaultService="ChatINK (Bi-directional SMS for SuccessFactors)" />
        </div>
      </div>
    </div>
  );
}
