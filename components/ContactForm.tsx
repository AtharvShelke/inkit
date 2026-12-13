'use client';

import React, { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Eyebrow } from '@/components/brand/Eyebrow';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Loader2,
  Mail,
  MessageSquare,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export interface ContactFormProps {
  defaultService?: string;
  defaultMode?: 'enquiry' | 'consultation';
}

const SOLUTION_OPTIONS = [
  'SAP S/4HANA Transformation',
  'SAP BTP & Clean-Core Extensions',
  'SAP SuccessFactors & HR IMPRINT',
  'SAP Field Service Management (FSM)',
  'SAP Cloud ALM & DevSecOps',
  'Oracle PeopleSoft & PTF Automation',
  'ChatInk AI / SAPBlox',
  'Global Capability Center (GCC / CoE)',
  'Managed AMS & 24x7 Support',
];

const TIMEZONE_OPTIONS = [
  'AEST (Melbourne / Sydney)',
  'IST (Bengaluru / India)',
  'SGT (Singapore)',
  'GST (Dubai / UAE)',
  'CST / EST (North America)',
  'GMT / CET (Europe)',
];

function formatSlugLabel(slug: string): string {
  return slug
    .split('-')
    .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : ''))
    .join(' ');
}

function ContactFormInner({ defaultService, defaultMode }: ContactFormProps) {
  const searchParams = useSearchParams();

  const paramMode = searchParams.get('mode');
  const paramService = searchParams.get('service') || searchParams.get('solution') || '';
  const paramCaseStudy = searchParams.get('caseStudy') || '';
  const paramTask = searchParams.get('task') || '';

  const [mode, setMode] = useState<'enquiry' | 'consultation'>(
    paramMode === 'consultation' || defaultMode === 'consultation'
      ? 'consultation'
      : 'enquiry'
  );
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Shared & Enquiry fields -> POST /api/contact
  const normalizedParamService =
    paramService.toLowerCase() === 'sapblox' || paramService.toLowerCase() === 'chatink'
      ? 'ChatInk AI / SAPBlox'
      : paramService
        ? formatSlugLabel(paramService)
        : '';
  const [serviceOfInterest, setServiceOfInterest] = useState(
    defaultService || normalizedParamService
  );
  const [message, setMessage] = useState(
    paramTask
      ? paramTask
      : paramCaseStudy
        ? `Interested in discussing scope related to case study: ${formatSlugLabel(paramCaseStudy)}.`
        : ''
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');

  // Consultation-specific fields -> POST /api/consultation
  const [jobTitle, setJobTitle] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [timezone, setTimezone] = useState(TIMEZONE_OPTIONS[0]);
  const [notes, setNotes] = useState(paramTask);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone: phone || undefined,
          company: company || undefined,
          serviceOfInterest: serviceOfInterest || 'General Enterprise Advisory',
          message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Unable to submit enquiry. Please check required fields.');
      }
      setSuccessMsg(
        data.message ||
          'Thank you. Your enquiry has been logged and assigned to an enterprise advisory lead.'
      );
      setStep(1);
      setMessage('');
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Submission failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleConsultationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const res = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          company,
          jobTitle: jobTitle || undefined,
          solutionArea: serviceOfInterest || SOLUTION_OPTIONS[0],
          preferredDate: preferredDate || undefined,
          timezone,
          notes: notes || message || undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          data.error || 'Please fill in your name, corporate email, company, and solution area.'
        );
      }
      setSuccessMsg(
        data.message ||
          'Consultation request confirmed. Our Managing Enterprise Architect team will follow up with calendar slots.'
      );
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Consultation request failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1.5">
          <Eyebrow variant="light" icon={<Sparkles className="w-3.5 h-3.5 text-[#22A9A2]" />}>
            Executive advisory
          </Eyebrow>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
            {mode === 'enquiry' ? 'Initiate a Project Enquiry' : 'Schedule an Architecture Consultation'}
          </h2>
          <p className="text-xs text-slate-600">
            {mode === 'enquiry'
              ? 'Structured scope capture routed directly to our global SAP & Cloud practice leads.'
              : 'Request a 1:1 technical briefing with an INK IT principal architect.'}
          </p>
        </div>

        <div
          className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 self-start"
          role="tablist"
          aria-label="Contact mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'enquiry'}
            onClick={() => {
              setMode('enquiry');
              setErrorMsg(null);
              setSuccessMsg(null);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              mode === 'enquiry'
                ? 'bg-[#22A9A2] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Project Enquiry</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'consultation'}
            onClick={() => {
              setMode('consultation');
              setErrorMsg(null);
              setSuccessMsg(null);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              mode === 'consultation'
                ? 'bg-[#22A9A2] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book Consultation</span>
          </button>
        </div>
      </div>

      {/* Feedback Banner */}
      {successMsg && (
        <div
          role="status"
          className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>{successMsg}</div>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm"
        >
          {errorMsg}
        </div>
      )}

      {/* Mode 1: Progressive 3-Step Project Enquiry -> /api/contact */}
      {mode === 'enquiry' ? (
        <form onSubmit={handleEnquirySubmit} className="space-y-6">
          {/* Stepper Header */}
          <div className="grid grid-cols-3 gap-2 text-xs">
            {[
              { id: 1, label: '1. Solution Focus' },
              { id: 2, label: '2. Project Context' },
              { id: 3, label: '3. Contact Info' },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStep(s.id as 1 | 2 | 3)}
                className={`py-2 px-3 rounded-lg border text-left font-semibold cursor-pointer transition-colors ${
                  step === s.id
                    ? 'bg-[#22A9A2]/10 border-[#22A9A2] text-[#00857b]'
                    : step > s.id
                      ? 'bg-slate-100 border-slate-300 text-slate-900'
                      : 'bg-slate-50 border-slate-200 text-slate-500'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Primary Practice or Solution Area
                </label>
                <div className="flex flex-wrap gap-2">
                  {SOLUTION_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setServiceOfInterest(opt)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                        serviceOfInterest === opt
                          ? 'bg-[#22A9A2] text-white border-[#22A9A2] font-semibold'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:text-slate-900 hover:border-slate-300'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="enquiry-custom-focus" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Or Specify Custom Service / Topic
                </label>
                <input
                  id="enquiry-custom-focus"
                  type="text"
                  value={serviceOfInterest}
                  onChange={(e) => setServiceOfInterest(e.target.value)}
                  placeholder="e.g., SAP S/4HANA Brownfield Migration"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#22A9A2]"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#22A9A2] hover:bg-[#1C8F89] text-white text-xs sm:text-sm font-semibold cursor-pointer"
                >
                  <span>Next: Project Scope</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label htmlFor="enquiry-message" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Tell us about your objectives, timeline, and current landscape *
                </label>
                <textarea
                  id="enquiry-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your current ERP/HR/CX landscape, key bottlenecks, and desired timeline..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#22A9A2]"
                />
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!message.trim()) {
                      setErrorMsg('Please briefly describe your project scope before continuing.');
                      return;
                    }
                    setErrorMsg(null);
                    setStep(3);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#22A9A2] hover:bg-[#1C8F89] text-white text-xs sm:text-sm font-semibold cursor-pointer"
                >
                  <span>Next: Your Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="enquiry-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="enquiry-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#22A9A2]"
                  />
                </div>
                <div>
                  <label htmlFor="enquiry-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Corporate Email *
                  </label>
                  <input
                    id="enquiry-email"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex.morgan@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#22A9A2]"
                  />
                </div>
                <div>
                  <label htmlFor="enquiry-company" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Organization / Company
                  </label>
                  <input
                    id="enquiry-company"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Enterprise Pty Ltd"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#22A9A2]"
                  />
                </div>
                <div>
                  <label htmlFor="enquiry-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="enquiry-phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+61 4XX XXX XXX"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#22A9A2]"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#22A9A2] shrink-0" />
                <span>
                  Focus: <strong className="text-slate-900">{serviceOfInterest || 'General Advisory'}</strong>
                </span>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#22A9A2] hover:bg-[#1C8F89] text-white text-xs sm:text-sm font-semibold disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Enquiry</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>
      ) : (
        /* Mode 2: Direct Consultation Booking -> /api/consultation */
        <form onSubmit={handleConsultationSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="consult-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Full Name *
              </label>
              <input
                id="consult-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#22A9A2]"
              />
            </div>
            <div>
              <label htmlFor="consult-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Corporate Email *
              </label>
              <input
                id="consult-email"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex.morgan@company.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#22A9A2]"
              />
            </div>
            <div>
              <label htmlFor="consult-company" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Company / Organization *
              </label>
              <input
                id="consult-company"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Enterprise Pty Ltd"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#22A9A2]"
              />
            </div>
            <div>
              <label htmlFor="consult-role" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Job Title / Role
              </label>
              <input
                id="consult-role"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="CIO / Enterprise Architect"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#22A9A2]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="consult-solution" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Solution Area *
              </label>
              <select
                id="consult-solution"
                required
                value={serviceOfInterest || SOLUTION_OPTIONS[0]}
                onChange={(e) => setServiceOfInterest(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#22A9A2]"
              >
                {SOLUTION_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="consult-date" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Preferred Date
              </label>
              <input
                id="consult-date"
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#22A9A2]"
              />
            </div>
            <div>
              <label htmlFor="consult-tz" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Preferred Timezone
              </label>
              <select
                id="consult-tz"
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#22A9A2]"
              >
                {TIMEZONE_OPTIONS.map((tz) => (
                  <option key={tz} value={tz}>
                    {tz}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="consult-notes" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Briefing Agenda / Questions
            </label>
            <textarea
              id="consult-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Outline key architecture questions, migration targets, or stakeholders joining the session..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#22A9A2]"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-slate-500 inline-flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#22A9A2]" />
              Calendar invitation sent by our advisory team
            </span>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#22A9A2] hover:bg-[#1C8F89] text-white text-xs sm:text-sm font-semibold disabled:opacity-60 cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Requesting...</span>
                </>
              ) : (
                <>
                  <Calendar className="w-4 h-4" />
                  <span>Request Consultation</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export function ContactForm(props: ContactFormProps) {
  return (
    <Suspense
      fallback={
        <div className="p-8 rounded-2xl bg-white border border-slate-200 text-sm text-slate-600">
          Loading enquiry workspace...
        </div>
      }
    >
      <ContactFormInner {...props} />
    </Suspense>
  );
}
