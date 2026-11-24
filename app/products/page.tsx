import Link from 'next/link';
import { 
  ArrowRight, 
  ShieldCheck,
  Cpu,
  Bot,
  Zap,
  Lock,
  MessageSquare,
  Sparkles,
  ExternalLink,
  Workflow,
  Activity
} from 'lucide-react';
import { productsData } from '@/data/products';
import { ConsultationSection } from '@/components/ConsultationSection';
import { AtmosphericBackground } from '@/components/brand';
import { Eyebrow } from '@/components/brand/Eyebrow';

export const metadata = {
  title: 'Proprietary Enterprise Products | ChatInk | Ink IT Solutions',
  description: 'Explore ChatInk, listed by SAP as a two-way conversational AI app for SAP SuccessFactors.',
};

export default function ProductsPage() {
  const chatink = productsData.find((p) => p.id === 'chatink') || productsData[0];

  return (
    <div className="relative min-h-screen bg-[#050B17] text-[#F4F7FA] overflow-x-hidden">
      <AtmosphericBackground variant="subtle" />

      {/* Main Expansive Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 space-y-10 sm:space-y-12">
        
        {/* 1. PRODUCT HERO - Panoramic Split Layout */}
        <section className="relative z-10 border-b border-white/[0.08] pb-8 sm:pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
            
            {/* Left Narrative */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#22A9A2]/15 border border-[#22A9A2]/35 text-[#54F0E4] text-xs font-semibold tracking-wide">
                  <Bot className="w-3.5 h-3.5 text-[#22A9A2]" />
                  <span>Official SAP Store App</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-xs text-slate-300 font-sans">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#22A9A2]" />
                  <span>Verified SAP Partner Product</span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
                ChatInk: Two-Way Conversational AI for SAP SuccessFactors
              </h1>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal max-w-3xl">
                Transform employee experience with intelligent, real-time HR self-service. ChatInk connects directly to SAP SuccessFactors to resolve workforce inquiries, automate leave requests, and orchestrate approvals via natural conversations.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <Link
                  href="#consultation"
                  className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] font-semibold text-xs shadow-[0_0_20px_rgba(34,169,162,0.3)] transition-all cursor-pointer"
                >
                  <span>Schedule a ChatInk Demo</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <Link
                  href="/docs/chatink"
                  className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg border border-white/15 hover:border-white/30 bg-white/[0.03] hover:bg-white/[0.06] text-[#54F0E4] hover:text-white font-medium text-xs transition-all cursor-pointer"
                >
                  <span>Product Documentation</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#54F0E4]" />
                </Link>

                <a
                  href={chatink.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg border border-white/15 hover:border-white/30 bg-white/[0.03] hover:bg-white/[0.06] text-white font-medium text-xs transition-all cursor-pointer"
                >
                  <span>View on SAP Partner Profile</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CORE CAPABILITIES & BENEFITS — Expansive Multi-Column Grid */}
        <section className="space-y-6 relative z-10">
          <div className="max-w-2xl space-y-1.5">
            <Eyebrow variant="dark" icon={<Sparkles className="w-3.5 h-3.5 text-[#22A9A2]" />}>
              Intelligent Automation
            </Eyebrow>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
              Why Enterprise Leaders Choose ChatInk
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed font-normal">
              Eliminating repetitive HR ticket bottlenecks while maintaining strict SAP enterprise security and zero core tampering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-6 gap-4">
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/50 hover:bg-white/[0.04] transition-all space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#22A9A2]/10 text-[#54F0E4] flex items-center justify-center border border-[#22A9A2]/25">
                <Zap className="w-3.5 h-3.5" />
              </div>
              <h3 className="text-sm font-bold text-white">Instant HR Self-Service</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Employees retrieve leave balances, payroll summaries, and corporate policy answers in seconds without raising helpdesk tickets.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/50 hover:bg-white/[0.04] transition-all space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#22A9A2]/10 text-[#54F0E4] flex items-center justify-center border border-[#22A9A2]/25">
                <Workflow className="w-3.5 h-3.5" />
              </div>
              <h3 className="text-sm font-bold text-white">Two-Way Execution</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Not merely a Q&amp;A bot: ChatInk submits leave applications, triggers manager approvals, and updates SAP records directly within chat.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/50 hover:bg-white/[0.04] transition-all space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#22A9A2]/10 text-[#54F0E4] flex items-center justify-center border border-[#22A9A2]/25">
                <Lock className="w-3.5 h-3.5" />
              </div>
              <h3 className="text-sm font-bold text-white">Role-Based SAP RBAC</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Inherits SAP SuccessFactors permission matrices and ISO 27001 data isolation policies to guarantee confidential payroll data remains secure.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/50 hover:bg-white/[0.04] transition-all space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#22A9A2]/10 text-[#54F0E4] flex items-center justify-center border border-[#22A9A2]/25">
                <MessageSquare className="w-3.5 h-3.5" />
              </div>
              <h3 className="text-sm font-bold text-white">Omnichannel Integration</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Embed effortlessly into Microsoft Teams, WhatsApp Enterprise, Slack, or directly inside your SAP Fiori launchpad.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/50 hover:bg-white/[0.04] transition-all space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#22A9A2]/10 text-[#54F0E4] flex items-center justify-center border border-[#22A9A2]/25">
                <Cpu className="w-3.5 h-3.5" />
              </div>
              <h3 className="text-sm font-bold text-white">Clean Core Compatible</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Built on standard SAP Business Technology Platform (BTP) APIs to guarantee seamless compatibility with regular SAP release upgrades.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/50 hover:bg-white/[0.04] transition-all space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#22A9A2]/10 text-[#54F0E4] flex items-center justify-center border border-[#22A9A2]/25">
                <ShieldCheck className="w-3.5 h-3.5" />
              </div>
              <h3 className="text-sm font-bold text-white">Certified Store Quality</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Vetted and listed under official SAP partner guidelines, ensuring rapid deployment and enterprise reliability.
              </p>
            </div>
          </div>
        </section>

        {/* 3. HOW IT WORKS (ARCHITECTURE PIPELINE) — Full-Width Pipeline */}
        <section className="space-y-6 relative z-10 border-t border-white/10 pt-8 sm:pt-10">
          <div className="max-w-2xl space-y-1.5">
            <Eyebrow variant="dark" icon={<Cpu className="w-3.5 h-3.5 text-[#22A9A2]" />}>
              System Architecture
            </Eyebrow>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              How ChatInk Connects to Your Enterprise Estate
            </h2>
            <p className="text-xs text-slate-400 font-normal">
              A 4-step secure pipeline connecting workforce frontends with your core SuccessFactors backend.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5 relative overflow-hidden">
              <div className="text-xs font-semibold text-[#54F0E4] font-mono uppercase tracking-wider" data-numeric="true">Step 01</div>
              <h4 className="text-xs sm:text-sm font-bold text-white">User Interaction</h4>
              <p className="text-xs text-slate-300 font-normal leading-relaxed">
                Employee queries via MS Teams, mobile app, or Fiori portal in everyday natural language.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5 relative overflow-hidden">
              <div className="text-xs font-semibold text-[#54F0E4] font-mono uppercase tracking-wider" data-numeric="true">Step 02</div>
              <h4 className="text-xs sm:text-sm font-bold text-white">Semantic AI Gateway</h4>
              <p className="text-xs text-slate-300 font-normal leading-relaxed">
                Domain-trained intent parser extracts intent, validates user permissions, and sanitizes input.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5 relative overflow-hidden">
              <div className="text-xs font-semibold text-[#54F0E4] font-mono uppercase tracking-wider" data-numeric="true">Step 03</div>
              <h4 className="text-xs sm:text-sm font-bold text-white">SAP BTP Connector</h4>
              <p className="text-xs text-slate-300 font-normal leading-relaxed">
                Queries SAP SuccessFactors via secure OData REST endpoints adhering to user RBAC scopes.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5 relative overflow-hidden">
              <div className="text-xs font-semibold text-[#54F0E4] font-mono uppercase tracking-wider" data-numeric="true">Step 04</div>
              <h4 className="text-xs sm:text-sm font-bold text-white">Two-Way Execution</h4>
              <p className="text-xs text-slate-300 font-normal leading-relaxed">
                Returns formatted response or updates HR transaction records with audit logs preserved.
              </p>
            </div>
          </div>
        </section>

        {/* 4. CONSULTATION & DEMO BOOKING */}
        <section id="consultation" className="relative z-10 pt-6">
          <ConsultationSection />
        </section>

      </div>
    </div>
  );
}
