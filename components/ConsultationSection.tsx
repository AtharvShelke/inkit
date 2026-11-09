'use client';

import { useState, useRef } from 'react';
import { 
  CheckCircle2, 
  ArrowRight, 
  Lock, 
  Workflow,
  Sparkles
} from 'lucide-react';
import { getReducedMotion } from '@/lib/motion';

export function ConsultationSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    jobTitle: '',
    solutionArea: 'SAP S/4HANA Clean Core Migration',
    preferredDate: '',
    timezone: 'Australia/Melbourne (AEST)',
    notes: ''
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [glowPos, setGlowPos] = useState({ x: 300, y: 200 });

  const containerRef = useRef<HTMLElement>(null);
  const submitBtnRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (getReducedMotion() || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setGlowPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleBtnMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (getReducedMotion() || !submitBtnRef.current) return;
    const rect = submitBtnRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    submitBtnRef.current.style.transform = `translate(${x * 0.18}px, ${y * 0.22}px)`;
  };

  const handleBtnMouseLeave = () => {
    if (!submitBtnRef.current) return;
    submitBtnRef.current.style.transform = 'translate(0px, 0px)';
  };

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.company) return;

    setStatus('loading');
    try {
      const res = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        setStatus('success');
        setFeedback(data.message || 'Consultation session requested successfully!');
      } else {
        setStatus('error');
        setFeedback(data.error || 'Unable to schedule at this moment.');
      }
    } catch {
      setStatus('error');
      setFeedback('Connection error. Please try again.');
    }
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      id="consultation" 
      className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      aria-label="Executive Architecture Consultation"
    >
      <div className="relative rounded-3xl bg-white border border-black/[0.08] p-8 sm:p-12 lg:p-14 shadow-[0_20px_50px_-15px_rgba(0,163,151,0.08)] overflow-hidden">
        {/* Dynamic Shader Glow reacting to cursor */}
        <div 
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-70"
          style={{
            background: `radial-gradient(500px circle at ${glowPos.x}px ${glowPos.y}px, rgba(0, 163, 151, 0.08), transparent 70%)`,
          }}
        />

        {/* Subtle Architectural Grid Accent */}
        <div className="absolute inset-0 bg-architectural-grid opacity-35 pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Conceptual Resolution */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00a397]/10 border border-[#00a397]/20 text-[#00a397] text-xs font-mono font-semibold">
              <Workflow className="w-3.5 h-3.5" />
              <span>Step 06: Connect Your Architecture</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#18181b] leading-tight">
              Where the Architecture Resolves into Measurable Enterprise Value.
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Meet directly with an INK IT Solutions Senior Enterprise Architect. We review your current system topology, Clean Core readiness, licensing landscape, and formulate a de-risked transition blueprint.
            </p>

            {/* Architectural Guarantees Checklist */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-xs text-slate-700">
                <div className="w-5 h-5 rounded-full bg-[#00a397]/10 border border-[#00a397]/30 text-[#00a397] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span>1-on-1 session with a certified Principal SAP Architect (not sales reps)</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-700">
                <div className="w-5 h-5 rounded-full bg-[#00a397]/10 border border-[#00a397]/30 text-[#00a397] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span>Architecture health check &amp; Clean Core compatibility assessment</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-700">
                <div className="w-5 h-5 rounded-full bg-[#00a397]/10 border border-[#00a397]/30 text-[#00a397] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span>Complimentary customized ROI model &amp; transformation roadmap</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-700">
                <div className="w-5 h-5 rounded-full bg-[#00a397]/10 border border-[#00a397]/30 text-[#00a397] flex items-center justify-center shrink-0">
                  <Lock className="w-3.5 h-3.5" />
                </div>
                <span>Protected under ISO/IEC 27001 enterprise confidentiality &amp; non-disclosure</span>
              </div>
            </div>
          </div>

          {/* Right Column: High-Precision Booking Form */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#fcfbf9] border border-black/[0.08] shadow-xs relative">
            {status === 'success' ? (
              <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-900 space-y-3 animate-in fade-in">
                <div className="flex items-center gap-2 font-bold text-emerald-900">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Consultation Request Confirmed</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-700">
                  {feedback} A Principal Enterprise Architect from our Melbourne headquarters or nearest regional hub will reach out within 24 business hours with calendar invites.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="text-xs font-bold text-[#00a397] hover:underline pt-2 block cursor-pointer"
                >
                  Book another briefing session →
                </button>
              </div>
            ) : (
              <form onSubmit={handleBooking} className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-black/[0.06]">
                  <h3 className="text-base font-bold text-[#18181b] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#00a397]" />
                    <span>Schedule Principal Architect Briefing</span>
                  </h3>
                  <span className="text-[10px] font-mono text-slate-500">
                    24h Response SLA
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label htmlFor="consultation-name" className="text-[11px] font-bold text-slate-700">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="consultation-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. David Harrison"
                      className="w-full px-3 py-2 rounded-xl bg-white border border-black/[0.1] text-slate-900 text-xs placeholder-slate-400 focus:outline-none focus:border-[#00a397] focus:ring-1 focus:ring-[#00a397] transition-all"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="consultation-email" className="text-[11px] font-bold text-slate-700">
                      Work Email <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="consultation-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="david@enterprise.com"
                      className="w-full px-3 py-2 rounded-xl bg-white border border-black/[0.1] text-slate-900 text-xs placeholder-slate-400 focus:outline-none focus:border-[#00a397] focus:ring-1 focus:ring-[#00a397] transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label htmlFor="consultation-company" className="text-[11px] font-bold text-slate-700">
                      Company Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="consultation-company"
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="e.g. Enterprise Group"
                      className="w-full px-3 py-2 rounded-xl bg-white border border-black/[0.1] text-slate-900 text-xs placeholder-slate-400 focus:outline-none focus:border-[#00a397] focus:ring-1 focus:ring-[#00a397] transition-all"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="consultation-job" className="text-[11px] font-bold text-slate-700">
                      Job Title
                    </label>
                    <input
                      id="consultation-job"
                      type="text"
                      value={formData.jobTitle}
                      onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                      placeholder="e.g. CIO / Enterprise Architect"
                      className="w-full px-3 py-2 rounded-xl bg-white border border-black/[0.1] text-slate-900 text-xs placeholder-slate-400 focus:outline-none focus:border-[#00a397] focus:ring-1 focus:ring-[#00a397] transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="consultation-solution" className="text-[11px] font-bold text-slate-700">
                    Primary Solution Area
                  </label>
                  <select
                    id="consultation-solution"
                    value={formData.solutionArea}
                    onChange={(e) => setFormData({ ...formData, solutionArea: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-black/[0.1] text-slate-900 text-xs focus:outline-none focus:border-[#00a397] focus:ring-1 focus:ring-[#00a397] transition-all cursor-pointer"
                  >
                    <option value="SAP S/4HANA Clean Core Migration">SAP S/4HANA Clean Core Migration (Greenfield / Brownfield)</option>
                    <option value="SAP Joule & Enterprise Generative AI">SAP Joule &amp; Enterprise Generative AI Copilot</option>
                    <option value="SAP Sales & Service Cloud (CX)">SAP Sales &amp; Service Cloud (CX Suite)</option>
                    <option value="Oracle PeopleSoft HCM & STP2">Oracle PeopleSoft HCM CoE &amp; STP Phase 2</option>
                    <option value="ChatINK / SAPBlox Products">Proprietary Software: ChatINK / SAPBlox</option>
                    <option value="Global Competency Center / GCC">Global Competency Center (GCC) Talent Advisory</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label htmlFor="consultation-notes" className="text-[11px] font-bold text-slate-700">
                    Project Context or Architecture Goals
                  </label>
                  <textarea
                    id="consultation-notes"
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Briefly describe your existing ERP version, timeline, or key objectives..."
                    className="w-full px-3 py-2 rounded-xl bg-white border border-black/[0.1] text-slate-900 text-xs placeholder-slate-400 focus:outline-none focus:border-[#00a397] focus:ring-1 focus:ring-[#00a397] transition-all"
                  />
                </div>

                <button
                  ref={submitBtnRef}
                  onMouseMove={handleBtnMouseMove}
                  onMouseLeave={handleBtnMouseLeave}
                  type="submit"
                  disabled={status === 'loading'}
                  className="group w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#00a397] hover:bg-[#00857b] text-white font-semibold text-xs tracking-wider uppercase transition-transform duration-150 shadow-[0_4px_16px_rgba(0,163,151,0.25)] hover:shadow-[0_8px_24px_rgba(0,163,151,0.35)] cursor-pointer disabled:opacity-50 will-change-transform"
                >
                  <span>{status === 'loading' ? 'Transmitting Request...' : 'Confirm Executive Briefing'}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
