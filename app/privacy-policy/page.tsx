import Link from 'next/link';
import { ShieldCheck, ChevronRight } from 'lucide-react';
import { AtmosphericBackground } from '@/components/brand';

export const metadata = {
  alternates: { canonical: "/privacy-policy" },
  title: 'Privacy Policy | Ink IT Solutions',
  description: 'INK IT Solutions Privacy Policy complying with the Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs).',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="relative min-h-screen bg-[#fcfbf9] text-[#18181b] overflow-x-hidden">
      <AtmosphericBackground variant="subtle" />

      {/* Main Expansive Container */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 space-y-8">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="relative z-10 flex items-center gap-2 text-xs text-slate-500 font-sans">
          <Link href="/" className="hover:text-slate-900 transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="text-[#00857b] font-medium">Privacy Policy</span>
        </nav>

        {/* Header */}
        <div className="relative z-10 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/25 text-[#00857b] text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-[#22A9A2] shrink-0" />
            <span>Australian Privacy Principles (APPs) · ISO/IEC 27001 Certified</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500 font-sans">
            Last Updated: 2026 · Governed by Privacy Act 1988 (Cth)
          </p>
        </div>

        {/* Body — Clean Editorial Flow */}
        <div className="relative z-10 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-6 border-t border-slate-200 pt-6">
          <section className="space-y-2">
            <h2 className="text-sm sm:text-base font-bold text-slate-900">1. Introduction</h2>
            <p>
              INK IT Solutions Pty Ltd (&quot;INK IT Solutions&quot;, &quot;we&quot;, &quot;our&quot;, &quot;us&quot;) is committed to protecting your privacy and complying with the <em>Privacy Act 1988 (Cth)</em>, the <em>Australian Privacy Principles (APPs)</em>, and applicable information security standards. This policy outlines how we collect, use, store, and disclose personal and corporate information.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">2. What Information We Collect</h2>
            <p>We may collect personal and corporate information, including but not limited to:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
              <li>Full Name, Corporate Email Address, and Direct Phone Numbers.</li>
              <li>Organization Name, Business Size, and Current Enterprise Software Landscape (e.g. ERP, CRM, HCM version).</li>
              <li>Job title and executive area of responsibility.</li>
              <li>Curriculum vitae, academic transcripts, and portfolio materials submitted for the Global Competency Centre (GCC) or Young Talent Program.</li>
              <li>Technical telemetry and session metadata when interacting with our digital web applications and product simulators.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">3. How We Collect Information</h2>
            <p>We collect information directly when you:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
              <li>Contact us via our website forms, phone, or corporate email.</li>
              <li>Schedule an executive architecture briefing or consultation.</li>
              <li>Subscribe to our enterprise insight publications or webinars.</li>
              <li>Submit proposals, project scopes, or career applications.</li>
              <li>Interact with our products and services.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">4. How We Use Your Information</h2>
            <p>We utilize your data strictly to:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
              <li>Provide professional enterprise IT consulting and systems integration services.</li>
              <li>Respond to technical inquiries, project scopes, and requests for quotes.</li>
              <li>Evaluate candidate suitability for the Young Talent Program and open consulting roles.</li>
              <li>Send service updates, security advisories, and industry insights (when opted-in).</li>
              <li>Comply with statutory reporting and legal obligations under Australian law.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">5. Information Security &amp; Data Governance</h2>
            <p>
              INK IT Solutions’ company story states that the organization is ISO 27001 certified. For current information about the certification scope and specific security controls, contact the company.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">6. Disclosure of Personal Information</h2>
            <p>
              We never sell, rent, or trade your personal information. Information may only be disclosed to authorized employees, contractors, and cloud hosting infrastructure providers (operating under strict confidentiality agreements) on a need-to-know basis to fulfill contracted services.
            </p>
          </section>

          <section className="space-y-3 pt-2">
            <h2 className="text-sm sm:text-base font-bold text-slate-900">7. Contact the Privacy Officer</h2>
            <p>
              For any queries regarding this policy, to request access to your records, or to lodge a privacy inquiry, please reach out to:
            </p>
            <div className="p-5 rounded-md bg-white border border-slate-200 text-xs sm:text-sm space-y-1 text-slate-600">
              <p className="font-semibold text-slate-900">Privacy Officer — INK IT Solutions Pty Ltd</p>
              <p>Suite 119, 370 St Kilda Road, Melbourne, VIC – 3004, Australia</p>
              <p>Email: <a href="mailto:privacy@inkitsolutions.com.au" className="text-[#00857b] hover:underline transition-colors">privacy@inkitsolutions.com.au</a></p>
              <p>Phone: +61 423 29 7917</p>
            </div>
          </section>
        </div>

      </div>
    </div>
  );
}
