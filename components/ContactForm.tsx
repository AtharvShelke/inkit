'use client';

import { useState } from 'react';
import { CheckCircle2, AlertCircle, Sparkles, ArrowRight } from 'lucide-react';
import { Eyebrow } from '@/components/brand/Eyebrow';

interface ContactFormProps {
  defaultService?: string;
}

export function ContactForm({ defaultService }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    serviceOfInterest: defaultService || 'SAP S/4HANA Cloud (Clean Core)',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('loading');
    setFeedback('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (res.ok) {
        setStatus('success');
        setFeedback(data.message || 'Inquiry successfully submitted!');
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          serviceOfInterest: defaultService || 'SAP S/4HANA Cloud (Clean Core)',
          message: ''
        });
      } else {
        setStatus('error');
        setFeedback(data.error || 'Failed to submit inquiry.');
      }
    } catch {
      setStatus('error');
      setFeedback('Network error. Please try again or email info@inkitsolutions.com.au directly.');
    }
  };

  return (
    <div className="rounded-3xl bg-[#0B1928]/90 border border-[#94becd]/15 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl">
      <div className="mb-2">
        <Eyebrow variant="dark" icon={<Sparkles className="w-4 h-4 text-[#22A9A2]" />}>
          Executive enterprise advisory
        </Eyebrow>
      </div>
      <h3 className="text-xl font-extrabold text-[#F4F7FA] tracking-tight mb-6">
        Initiate a Confidential Project Consultation
      </h3>

      {status === 'success' ? (
        <div className="p-6 rounded-2xl bg-[#142D38]/80 border border-[#22A9A2]/40 text-slate-200 space-y-3 animate-in fade-in">
          <div className="flex items-center gap-2 font-bold text-[#F4F7FA]">
            <CheckCircle2 className="w-5 h-5 text-[#22A9A2]" />
            <span>Consultation Request Confirmed</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-300">
            {feedback} A Managing Enterprise Architect from our Melbourne headquarters or nearest regional hub will reach out within 24 business hours.
          </p>
          <button
            onClick={() => setStatus('idle')}
            className="text-xs font-bold text-[#22A9A2] hover:text-[#65DCD0] hover:underline pt-2 inline-block cursor-pointer"
          >
            Submit Another Request →
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="contact-name" className="text-xs font-bold text-slate-300">
                Full Name <span className="text-[#22A9A2]">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. David Harrison"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#050B17]/80 border border-white/10 text-[#F4F7FA] placeholder-slate-500 text-xs focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-email" className="text-xs font-bold text-slate-300">
                Work Email <span className="text-[#22A9A2]">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="david.harrison@enterprise.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#050B17]/80 border border-white/10 text-[#F4F7FA] placeholder-slate-500 text-xs focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="contact-company" className="text-xs font-bold text-slate-300">Company / Enterprise</label>
              <input
                id="contact-company"
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="e.g. Global Logistics Ltd"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#050B17]/80 border border-white/10 text-[#F4F7FA] placeholder-slate-500 text-xs focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-phone" className="text-xs font-bold text-slate-300">Direct Phone Number</label>
              <input
                id="contact-phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+61 400 000 000"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#050B17]/80 border border-white/10 text-[#F4F7FA] placeholder-slate-500 text-xs focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-service" className="text-xs font-bold text-slate-300">Capability of Interest</label>
            <select
              id="contact-service"
              value={formData.serviceOfInterest}
              onChange={(e) => setFormData({ ...formData, serviceOfInterest: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#050B17]/90 border border-white/10 text-[#F4F7FA] text-xs focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-all cursor-pointer"
            >
              <option value="SAP S/4HANA Cloud (Clean Core)">SAP S/4HANA Cloud (Clean Core Migration)</option>
              <option value="SAP Joule & Enterprise AI">SAP Joule &amp; Enterprise AI Copilot</option>
              <option value="SAP Sales & Service Cloud (CX)">SAP Sales &amp; Service Cloud (CX Suite)</option>
              <option value="Oracle PeopleSoft HCM & STP2">Oracle PeopleSoft HCM &amp; Single Touch Payroll Phase 2</option>
              <option value="ChatInk (conversational AI for SuccessFactors)">ChatInk (SAP SuccessFactors conversational AI)</option>
              <option value="Global Competency Centre (GCC)">Global Competency Centre (GCC) Talent Solutions</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-message" className="text-xs font-bold text-slate-300">
              Project Context / Transformation Scope <span className="text-[#22A9A2]">*</span>
            </label>
            <textarea
              id="contact-message"
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Outline your existing landscape, upgrade deadlines, or specific consulting objectives..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#050B17]/80 border border-white/10 text-[#F4F7FA] placeholder-slate-500 text-xs focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-all"
            />
          </div>

          {status === 'error' && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-950/40 border border-rose-800/50 text-rose-300 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{feedback}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="group w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] font-bold text-xs tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(34,169,162,0.3)] hover:shadow-[0_0_30px_rgba(34,169,162,0.5)] cursor-pointer disabled:opacity-50"
          >
            <span>{status === 'loading' ? 'Transmitting Details...' : 'Send Confidential Advisory Request'}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </form>
      )}
    </div>
  );
}
