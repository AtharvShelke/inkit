import Link from 'next/link';
import { ShieldCheck, ChevronRight } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy | Ink IT Solutions',
  description: 'INK IT Solutions Privacy Policy complying with the Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs).',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="relative min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-12 bg-transparent text-[#18181b]">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-600 font-mono">
        <Link href="/" className="hover:text-slate-900 transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#005a52] font-semibold">Privacy Policy</span>
      </nav>

      {/* Header */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 text-xs font-mono font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Australian Privacy Principles (APPs) · ISO/IEC 27001 Certified</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#18181b] tracking-tight">
          INK IT Solutions — Privacy Policy
        </h1>
        <p className="text-xs font-mono text-slate-600">
          Last Updated: 2026 · Governed by Privacy Act 1988 (Cth)
        </p>
      </div>

      {/* Body */}
      <div className="max-w-none text-slate-700 text-xs sm:text-sm leading-relaxed space-y-8 p-8 sm:p-10 rounded-3xl bg-white border border-black/[0.08] shadow-[0_15px_40px_-10px_rgba(0,0,0,0.05)]">
        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900">1. Introduction</h2>
          <p>
            INK IT Solutions Pty Ltd (&quot;INK IT Solutions&quot;, &quot;we&quot;, &quot;our&quot;, &quot;us&quot;) is deeply committed to protecting your privacy and complying with the <em>Privacy Act 1988 (Cth)</em>, the <em>Australian Privacy Principles (APPs)</em>, and international data protection standards including ISO/IEC 27001:2022. This policy outlines how we collect, use, store, and disclose personal and corporate information.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900">2. What Information We Collect</h2>
          <p>We may collect personal and corporate information, including but not limited to:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>Full Name, Corporate Email Address, and Direct Phone Numbers.</li>
            <li>Organization Name, Business Size, and Current Enterprise Software Landscape (e.g. ERP, CRM, HCM version).</li>
            <li>Job title and executive area of responsibility.</li>
            <li>Curriculum vitae, academic transcripts, and portfolio materials submitted for the Global Competency Centre (GCC) or Young Talent Program.</li>
            <li>Technical telemetry and session metadata when interacting with our digital web applications and product simulators.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900">3. How We Collect Information</h2>
          <p>We collect information directly when you:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>Contact us via our website forms, phone, or corporate email.</li>
            <li>Schedule an executive architecture briefing or consultation.</li>
            <li>Subscribe to our enterprise insight publications or webinars.</li>
            <li>Submit proposals, project scopes, or career applications.</li>
            <li>Interact with our proprietary product sandboxes (ChatINK, SAPBlox).</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900">4. How We Use Your Information</h2>
          <p>We utilize your data strictly to:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>Provide professional enterprise IT consulting and systems integration services.</li>
            <li>Respond to technical inquiries, project scopes, and requests for quotes.</li>
            <li>Evaluate candidate suitability for the Young Talent Program and open consulting roles.</li>
            <li>Send service updates, security advisories, and industry insights (when opted-in).</li>
            <li>Comply with statutory reporting and legal obligations under Australian law.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900">5. Information Security & Data Governance</h2>
          <p>
            As an ISO/IEC 27001:2022 certified organization, INK IT Solutions maintains stringent technical, administrative, and physical security measures. All communications are encrypted in transit via modern TLS protocols, and stored data is protected by role-based access control (RBAC), multi-factor authentication (MFA), and audit logging.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900">6. Disclosure of Personal Information</h2>
          <p>
            We never sell, rent, or trade your personal information. Information may only be disclosed to authorized employees, contractors, and cloud hosting infrastructure providers (operating under strict confidentiality agreements) on a need-to-know basis to fulfill contracted services.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900">7. Contact the Privacy Officer</h2>
          <p>
            For any queries regarding this policy, to request access to your records, or to lodge a privacy inquiry, please reach out to:
          </p>
          <div className="p-4 rounded-xl bg-[#f8f7f4] border border-black/[0.06] text-xs font-mono space-y-1 text-slate-700">
            <p className="text-slate-900 font-bold">Privacy Officer — INK IT Solutions Pty Ltd</p>
            <p>Suite 119, 370 St Kilda Road, Melbourne, VIC – 3004, Australia</p>
            <p>Email: <a href="mailto:info@inkitsolutions.com.au" className="text-[#005a52] hover:underline font-semibold">info@inkitsolutions.com.au</a></p>
          </div>
        </section>
      </div>
    </div>
  );
}
