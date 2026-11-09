import Link from 'next/link';
import { Sparkles, Home, Workflow, PhoneCall } from 'lucide-react';

export const metadata = {
  title: '404 - Page Not Found | Ink IT Solutions',
  description: 'The requested enterprise node or page does not exist or has been relocated.',
};

export default function NotFound() {
  return (
    <div className="relative min-h-[80dvh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 overflow-hidden bg-[#fcfbf9] text-[#18181b]">
      <div className="ambient-glow-teal top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-25" />

      <div className="relative z-10 max-w-xl mx-auto text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00a397]/10 border border-[#00a397]/20 text-[#00a397] text-xs font-mono font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>SYSTEM_STATUS: 404_NODE_NOT_FOUND</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-[#18181b] tracking-tight leading-tight">
          Enterprise Endpoint Not Located
        </h1>

        <p className="text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
          The requested system route has been relocated or reorganized as part of our Clean Core platform architecture.
        </p>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00a397] hover:bg-[#008f84] text-white text-xs font-semibold tracking-wide transition-all shadow-[0_4px_15px_rgba(0,163,151,0.3)] cursor-pointer"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Return to Homepage</span>
          </Link>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-black/[0.1] text-slate-800 hover:text-black text-xs font-semibold tracking-wide transition-all shadow-2xs cursor-pointer"
          >
            <Workflow className="w-3.5 h-3.5 text-[#00a397]" />
            <span>Browse 45 Services</span>
          </Link>

          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-black/[0.1] text-slate-800 hover:text-black text-xs font-semibold tracking-wide transition-all shadow-2xs cursor-pointer"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#41704c]" />
            <span>Contact Advisory Desk</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
