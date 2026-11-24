import Link from 'next/link';
import { ChevronRight, ExternalLink, Bot, ShieldCheck, Zap, Workflow, Lock, ArrowRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import { getProductById } from '@/data/products';
import { ContactForm } from '@/components/ContactForm';
import { AtmosphericBackground } from '@/components/brand';

export const metadata = {
  title: 'ChatInk | Conversational AI for SAP SuccessFactors | INK IT Solutions',
  description: 'ChatInk is listed by SAP as a two-way conversational AI app for SAP SuccessFactors.',
};

export default function ChatInkPage() {
  const product = getProductById('chatink');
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
          <span className="text-[#54F0E4] font-medium">{product.name}</span>
        </nav>

        {/* 12-Column Responsive Layout */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Left Main Overview & Value Proposition */}
          <section className="lg:col-span-7 xl:col-span-8 space-y-6">
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#22A9A2]/15 border border-[#22A9A2]/30 text-[#54F0E4] text-xs font-semibold">
                  <Bot className="w-3.5 h-3.5 text-[#22A9A2]" />
                  <span>{product.badge}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-xs text-slate-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#22A9A2]" />
                  <span>Official SAP Partner Product</span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15] text-white">
                {product.name}: Two-Way Conversational AI for SAP SuccessFactors
              </h1>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal max-w-2xl">
                {product.description} Built natively to integrate with SAP Business Technology Platform (BTP), ChatInk resolves HR queries, streamlines leave approvals, and automates employee communications in natural conversational English.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <a
                  href={product.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] text-xs font-semibold shadow-[0_0_15px_rgba(34,169,162,0.3)] transition-all cursor-pointer"
                >
                  <span>View SAP Partner Finder Profile</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>

                <Link
                  href="/docs/chatink"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 text-xs font-semibold text-[#54F0E4] hover:text-white transition-all cursor-pointer"
                >
                  <span>Technical Documentation</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#54F0E4]" />
                </Link>

                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 text-xs font-semibold text-slate-200 transition-all cursor-pointer"
                >
                  <span>All Products</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </Link>
              </div>
            </div>

            {/* Core Capability Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-3 border-t border-white/[0.08]">
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-1">
                <Zap className="w-4 h-4 text-[#22A9A2]" />
                <h3 className="text-xs sm:text-sm font-bold text-white">Zero Ticket Latency</h3>
                <p className="text-xs text-slate-300">Instant answers to leave, payroll, and benefits queries 24/7.</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-1">
                <Workflow className="w-4 h-4 text-[#54F0E4]" />
                <h3 className="text-xs sm:text-sm font-bold text-white">Two-Way Actions</h3>
                <p className="text-xs text-slate-300">Submit requests and trigger manager approvals directly in chat.</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-1">
                <Lock className="w-4 h-4 text-[#38E8C6]" />
                <h3 className="text-xs sm:text-sm font-bold text-white">SAP RBAC Native</h3>
                <p className="text-xs text-slate-300">Strictly adheres to SuccessFactors permissions and ISO 27001 data isolation.</p>
              </div>
            </div>
          </section>

          {/* Right Sticky Inquiry Form */}
          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-28">
            <ContactForm defaultService="ChatInk (conversational AI for SuccessFactors)" />
          </div>

        </div>

      </div>
    </div>
  );
}
