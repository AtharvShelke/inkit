import Link from 'next/link';
import { ChevronRight, Scale } from 'lucide-react';
import { AtmosphericBackground } from '@/components/brand';

export const metadata = {
  title: 'Terms & Conditions of Business | Ink IT Solutions',
  description: 'Official Terms of Business and Engagement for INK IT Solutions Pty Ltd consulting, digital transformation, and SAP integration services.',
};

export default function TermsAndConditionsPage() {
  return (
    <div className="relative min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-12 bg-transparent text-[#F4F7FA]">
      <AtmosphericBackground variant="subtle" />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="relative z-10 flex items-center gap-2 text-xs text-slate-400 font-mono">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
        <span className="text-[#65DCD0] font-semibold">Terms &amp; Conditions</span>
      </nav>

      {/* Header */}
      <div className="relative z-10 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-mono font-semibold">
          <Scale className="w-3.5 h-3.5 text-[#22A9A2] shrink-0" />
          <span>Terms of Business · INK IT Solutions Pty Ltd</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F4F7FA] tracking-tight">
          Terms &amp; Conditions of Business
        </h1>
        <p className="text-xs font-mono text-slate-400">
          Last Updated: 2026 · Governed by the Laws of New South Wales, Australia
        </p>
      </div>

      {/* Body */}
      <div className="relative z-10 max-w-none text-slate-300 text-xs sm:text-sm leading-relaxed space-y-8 p-8 sm:p-10 rounded-3xl bg-black/75 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        <section className="space-y-3">
          <h2 className="text-base font-bold text-[#F4F7FA]">1. Professional Consulting Services</h2>
          <p>
            INK IT Solutions Pty Ltd (&quot;INK IT Solutions&quot;) provides enterprise information technology consulting, systems integration, cloud software deployment, and digital transformation services. Specific deliverables, sprint schedules, milestones, and project assumptions are established under individual Statements of Work (SOW) or Master Services Agreements (MSA) executed between INK IT Solutions and the Client.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-[#F4F7FA]">2. Scope of Engagement &amp; Change Governance</h2>
          <p>
            All engagements are conducted in strict accordance with the mutually agreed scope of work. Any proposed modifications to system architecture, integration interfaces, testing cycles, or project timelines must be formally documented in a written Change Request and mutually approved prior to implementation.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-[#F4F7FA]">3. Client Responsibilities</h2>
          <p>
            The successful delivery of enterprise technology solutions requires prompt collaboration. The Client agrees to provide timely access to necessary technical environments, sandboxes, stakeholder personnel, and third-party vendor APIs as outlined in the project timeline.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-[#F4F7FA]">4. Fees, Invoicing &amp; Payment Terms</h2>
          <p>
            Invoices are issued according to the agreed project milestone schedule or on a time-and-materials basis as specified in the relevant SOW. Standard enterprise payment terms are fourteen (14) days from the date of invoice issuance, unless otherwise negotiated in writing.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-[#F4F7FA]">5. Confidentiality &amp; Non-Disclosure</h2>
          <p>
            Both parties agree that all confidential information, business processes, trade secrets, system credentials, and client data shared during the engagement shall remain strictly confidential and will not be disclosed to any third party without explicit prior written consent.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-[#F4F7FA]">6. Intellectual Property Rights</h2>
          <p>
            Upon receipt of full payment for contracted services, all custom configurations, project documentation, and bespoke deliverables created specifically for the Client shall become the property of the Client. INK IT Solutions retains all rights, title, and interest in its pre-existing proprietary software accelerators, frameworks, and tools.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-[#F4F7FA]">7. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by applicable Australian law, INK IT Solutions shall not be liable for any indirect, incidental, special, or consequential damages arising out of or in connection with the services. Total aggregate liability under any agreement shall be capped at the total professional fees paid by the Client under the applicable SOW.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-[#F4F7FA]">8. Governing Law &amp; Jurisdiction</h2>
          <p>
            These terms and any disputes arising out of or related to our services are governed by and construed in accordance with the laws of New South Wales, Australia, and the parties submit to the exclusive jurisdiction of the courts of that State.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-[#F4F7FA]">9. Corporate Legal Inquiries</h2>
          <div className="p-5 rounded-xl bg-[#050B17]/90 border border-white/10 text-xs font-mono space-y-1.5 text-slate-300">
            <p className="text-[#F4F7FA] font-bold">Legal Counsel — INK IT Solutions Pty Ltd</p>
            <p>Suite 119, 370 St Kilda Road, Melbourne, VIC – 3004, Australia</p>
            <p>Email: <a href="mailto:info@inkitsolutions.com.au" className="text-[#22A9A2] hover:text-[#65DCD0] underline underline-offset-2 transition-colors font-semibold">info@inkitsolutions.com.au</a></p>
            <p>Phone: +61 423 29 7917</p>
          </div>
        </section>
      </div>
    </div>
  );
}
