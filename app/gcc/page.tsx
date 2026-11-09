'use client';

import { useState } from 'react';
import { 
  Users, 
  Sparkles, 
  GraduationCap, 
  Rocket, 
  CheckCircle2, 
  ArrowRight, 
  Send, 
  AlertCircle 
} from 'lucide-react';
import { gccData } from '@/data/gcc';

export default function GCCPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    roleApplied: 'Young Talent Program (YTP)',
    location: 'Melbourne, Australia',
    experienceYrs: '0',
    linkedinUrl: '',
    summary: ''
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email) return;

    setStatus('loading');
    try {
      const res = await fetch('/api/careers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        setStatus('success');
        setFeedback(data.message || 'Application submitted successfully!');
      } else {
        setStatus('error');
        setFeedback(data.error || 'Failed to submit application.');
      }
    } catch {
      setStatus('error');
      setFeedback('Network error. Please try again.');
    }
  };

  return (
    <div className="relative min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20 bg-transparent text-[#18181b]">
      {/* 1. HERO HEADER */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00a397]/10 border border-[#00a397]/20 text-[#00a397] text-xs font-mono font-semibold">
          <Users className="w-3.5 h-3.5" />
          <span>International Talent Acceleration · Australia · Malaysia · India</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#18181b] tracking-tight leading-tight">
          Global Competency Centre (GCC)
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {gccData.overview}
        </p>
      </div>

      {/* 2. STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {gccData.stats.map((s, idx) => (
          <div key={idx} className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-2xs text-center space-y-1">
            <span className="text-3xl sm:text-4xl font-extrabold font-mono text-[#00a397] block">
              {s.value}
            </span>
            <span className="text-xs text-slate-600 block font-medium">
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* 3. TWO GCC PILLARS / PROGRAMS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {gccData.programs.map((prog) => (
          <div
            key={prog.id}
            id={prog.id === 'young-talent-program' ? 'young-talent' : 'incubation'}
            className="p-8 sm:p-10 rounded-3xl bg-white border border-black/[0.08] hover:border-[#00a397]/40 transition-all flex flex-col justify-between group shadow-2xs relative overflow-hidden space-y-8"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#00a397] px-3 py-1 rounded-full bg-[#00a397]/10 border border-[#00a397]/20">
                  {prog.duration}
                </span>
                {prog.id === 'young-talent-program' ? (
                  <GraduationCap className="w-6 h-6 text-[#00a397]" />
                ) : (
                  <Rocket className="w-6 h-6 text-[#1976d2]" />
                )}
              </div>

              <div>
                <span className="text-xs font-mono text-slate-500 block font-medium">
                  {prog.subtitle}
                </span>
                <h2 className="text-2xl font-bold text-slate-900 group-hover:text-[#00a397] transition-colors mt-1">
                  {prog.title}
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {prog.description}
              </p>

              {/* Pillars */}
              <div className="space-y-3 pt-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-900 block">
                  Program Pillars
                </span>
                {prog.pillars.map((p, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-[#f8f7f4] border border-black/[0.06] space-y-1">
                    <h4 className="text-xs font-bold text-slate-900">{p.title}</h4>
                    <p className="text-[11px] text-slate-600 leading-relaxed">{p.desc}</p>
                  </div>
                ))}
              </div>

              {/* Curriculum */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-900 block">
                  Curriculum Highlights
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {prog.curriculum.map((c, i) => (
                    <div key={i} className="flex items-center gap-2 text-[11px] text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00a397] shrink-0" />
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-black/[0.06] flex items-center justify-between">
              <span className="text-xs text-slate-500 font-mono">
                Cohort Admissions Open
              </span>
              <a
                href="#apply"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00a397] hover:bg-[#00857b] text-white text-xs font-semibold tracking-wide transition-all shadow-xs cursor-pointer"
              >
                <span>Apply for {prog.title.split('(')[0]}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* 4. APPLICATION FORM */}
      <div id="apply" className="rounded-3xl bg-white border border-black/[0.08] p-8 sm:p-12 shadow-2xs max-w-3xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00a397]/10 border border-[#00a397]/20 text-[#00a397] text-xs font-mono font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Fast-Track Selection Portal</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181b] tracking-tight">
            Apply to the INK IT Talent Community
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Submit your credentials below for the Young Talent Program (YTP) or Discoverr.AI Incubation cohorts.
          </p>
        </div>

        {status === 'success' ? (
          <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-900 space-y-3 text-center animate-in fade-in">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
            <h3 className="text-base font-bold text-emerald-900">Application Received</h3>
            <p className="text-xs text-slate-600 max-w-md mx-auto">{feedback}</p>
            <button
              onClick={() => setStatus('idle')}
              className="text-xs font-bold text-[#00a397] hover:underline pt-2 block mx-auto cursor-pointer"
            >
              Submit another application →
            </button>
          </div>
        ) : (
          <form onSubmit={handleApply} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="gcc-name" className="text-xs font-bold text-slate-700">Full Name *</label>
                <input
                  id="gcc-name"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="e.g. Liam Anderson"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#fcfbf9] border border-black/[0.1] text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-[#00a397] focus:ring-1 focus:ring-[#00a397] transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="gcc-email" className="text-xs font-bold text-slate-700">Email Address *</label>
                <input
                  id="gcc-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="liam.anderson@student.edu.au"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#fcfbf9] border border-black/[0.1] text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-[#00a397] focus:ring-1 focus:ring-[#00a397] transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="gcc-track" className="text-xs font-bold text-slate-700">Program Track *</label>
                <select
                  id="gcc-track"
                  value={formData.roleApplied}
                  onChange={(e) => setFormData({ ...formData, roleApplied: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#fcfbf9] border border-black/[0.1] text-slate-900 text-xs focus:outline-none focus:border-[#00a397] focus:ring-1 focus:ring-[#00a397] transition-all cursor-pointer"
                >
                  <option value="Young Talent Program (YTP)">Young Talent Program (YTP)</option>
                  <option value="Discoverr.AI Incubation Program">Discoverr.AI Incubation Program</option>
                  <option value="Senior SAP Cloud Consultant">Senior SAP Cloud Consultant (Experienced)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="gcc-location" className="text-xs font-bold text-slate-700">Target Hub Location</label>
                <select
                  id="gcc-location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#fcfbf9] border border-black/[0.1] text-slate-900 text-xs focus:outline-none focus:border-[#00a397] focus:ring-1 focus:ring-[#00a397] transition-all cursor-pointer"
                >
                  <option value="Melbourne, Australia">Melbourne, Australia</option>
                  <option value="Adelaide, Australia">Adelaide, Australia</option>
                  <option value="Kuala Lumpur, Malaysia">Kuala Lumpur, Malaysia</option>
                  <option value="Bengaluru, India">Bengaluru, India</option>
                  <option value="Jaipur, India">Jaipur, India</option>
                  <option value="Hyderabad, India">Hyderabad, India</option>
                  <option value="Noida, India">Noida, India</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="gcc-phone" className="text-xs font-bold text-slate-700">Direct Phone Number</label>
                <input
                  id="gcc-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+61 400 000 000"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#fcfbf9] border border-black/[0.1] text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-[#00a397] focus:ring-1 focus:ring-[#00a397] transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="gcc-linkedin" className="text-xs font-bold text-slate-700">LinkedIn Profile URL</label>
                <input
                  id="gcc-linkedin"
                  type="url"
                  value={formData.linkedinUrl}
                  onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                  placeholder="https://linkedin.com/in/username"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#fcfbf9] border border-black/[0.1] text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-[#00a397] focus:ring-1 focus:ring-[#00a397] transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="gcc-summary" className="text-xs font-bold text-slate-700">Tell Us About Yourself / Project Idea</label>
              <textarea
                id="gcc-summary"
                rows={4}
                value={formData.summary}
                onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                placeholder="Share your academic background, coding experience, or enterprise AI project idea..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#fcfbf9] border border-black/[0.1] text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-[#00a397] focus:ring-1 focus:ring-[#00a397] resize-none transition-all"
              />
            </div>

            {status === 'error' && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-700 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
                <span>{feedback}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full py-3.5 px-6 rounded-xl bg-[#00a397] hover:bg-[#00857b] text-white font-semibold text-xs tracking-wider uppercase shadow-[0_4px_16px_rgba(0,163,151,0.25)] hover:shadow-[0_8px_24px_rgba(0,163,151,0.35)] transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {status === 'loading' ? (
                <span>Submitting to GCC Selection Board...</span>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit GCC Application</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
