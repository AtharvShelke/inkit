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
import { AtmosphericBackground } from '@/components/brand';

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
    <div className="relative min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20 bg-transparent text-[#F4F7FA]">
      <AtmosphericBackground variant="subtle" />

      {/* 1. HERO HEADER */}
      <div className="text-center max-w-3xl mx-auto space-y-4 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-mono font-semibold">
          <Users className="w-3.5 h-3.5 text-[#22A9A2]" />
          <span>International Talent Acceleration · Australia · Malaysia · India</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#F4F7FA] tracking-tight leading-tight">
          Global Competency Centre (GCC)
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          {gccData.overview}
        </p>
      </div>

      {/* 2. STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
        {gccData.stats.map((s, idx) => (
          <div key={idx} className="p-6 rounded-2xl bg-black/60 border border-white/10 shadow-[0_15px_35px_rgba(0,0,0,0.6)] text-center space-y-1 backdrop-blur-xl transition-all">
            <span className="text-3xl sm:text-4xl font-extrabold font-mono text-[#65DCD0] block">
              {s.value}
            </span>
            <span className="text-xs text-slate-300 block font-medium">
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* 3. TWO GCC PILLARS / PROGRAMS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        {gccData.programs.map((prog) => (
          <div
            key={prog.id}
            id={prog.id === 'young-talent-program' ? 'young-talent' : 'incubation'}
            className="p-8 sm:p-10 rounded-3xl bg-black/70 border border-white/10 hover:border-[#22A9A2]/40 backdrop-blur-xl transition-all flex flex-col justify-between group shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.8)] relative overflow-hidden space-y-8"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#65DCD0] px-3 py-1 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30">
                  {prog.duration}
                </span>
                {prog.id === 'young-talent-program' ? (
                  <GraduationCap className="w-6 h-6 text-[#22A9A2]" />
                ) : (
                  <Rocket className="w-6 h-6 text-[#65DCD0]" />
                )}
              </div>

              <div>
                <span className="text-xs font-mono text-slate-400 block font-medium">
                  {prog.subtitle}
                </span>
                <h2 className="text-2xl font-bold text-[#F4F7FA] group-hover:text-[#65DCD0] transition-colors mt-1">
                  {prog.title}
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {prog.description}
              </p>

              {/* Pillars */}
              <div className="space-y-3 pt-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#F4F7FA] block">
                  Program Pillars
                </span>
                {prog.pillars.map((p, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-black/50 border border-white/8 space-y-1">
                    <h4 className="text-xs font-bold text-[#F4F7FA]">{p.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{p.desc}</p>
                  </div>
                ))}
              </div>

              {/* Curriculum */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#F4F7FA] block">
                  Curriculum Highlights
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {prog.curriculum.map((c, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#22A9A2] shrink-0" />
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/8 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-mono">
                Cohort Admissions Open
              </span>
              <a
                href="#apply"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] text-xs font-bold tracking-wide transition-all shadow-[0_0_20px_rgba(34,169,162,0.3)] cursor-pointer"
              >
                <span>Apply for {prog.title.split('(')[0]}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* 4. APPLICATION FORM */}
      <div id="apply" className="relative z-10 rounded-3xl bg-black/75 border border-white/10 p-8 sm:p-12 shadow-[0_25px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl max-w-3xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-mono font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#22A9A2]" />
            <span>Fast-Track Selection Portal</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F4F7FA] tracking-tight">
            Apply to the INK IT Talent Community
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Submit your credentials below for the Young Talent Program (YTP) or Discoverr.AI Incubation cohorts.
          </p>
        </div>

        {status === 'success' ? (
          <div className="p-6 rounded-2xl bg-black/80 border border-[#22A9A2]/40 text-slate-200 space-y-3 text-center animate-in fade-in">
            <CheckCircle2 className="w-8 h-8 text-[#22A9A2] mx-auto" />
            <h3 className="text-base font-bold text-[#F4F7FA]">Application Received</h3>
            <p className="text-xs text-slate-300 max-w-md mx-auto">{feedback}</p>
            <button
              onClick={() => setStatus('idle')}
              className="text-xs font-bold text-[#22A9A2] hover:text-[#65DCD0] hover:underline pt-2 block mx-auto cursor-pointer"
            >
              Submit another application →
            </button>
          </div>
        ) : (
          <form onSubmit={handleApply} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="gcc-name" className="text-xs font-bold text-slate-300">Full Name *</label>
                <input
                  id="gcc-name"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="e.g. Liam Anderson"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/70 border border-white/10 text-[#F4F7FA] placeholder-slate-500 text-xs focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="gcc-email" className="text-xs font-bold text-slate-300">Email Address *</label>
                <input
                  id="gcc-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="liam.anderson@student.edu.au"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/70 border border-white/10 text-[#F4F7FA] placeholder-slate-500 text-xs focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="gcc-track" className="text-xs font-bold text-slate-300">Program Track *</label>
                <select
                  id="gcc-track"
                  value={formData.roleApplied}
                  onChange={(e) => setFormData({ ...formData, roleApplied: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/80 border border-white/10 text-[#F4F7FA] text-xs focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-all cursor-pointer"
                >
                  <option value="Young Talent Program (YTP)">Young Talent Program (YTP)</option>
                  <option value="Discoverr.AI Incubation Program">Discoverr.AI Incubation Program</option>
                  <option value="Senior SAP Cloud Consultant">Senior SAP Cloud Consultant (Experienced)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="gcc-location" className="text-xs font-bold text-slate-300">Target Hub Location</label>
                <select
                  id="gcc-location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/80 border border-white/10 text-[#F4F7FA] text-xs focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-all cursor-pointer"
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
                <label htmlFor="gcc-phone" className="text-xs font-bold text-slate-300">Direct Phone Number</label>
                <input
                  id="gcc-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+61 400 000 000"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/70 border border-white/10 text-[#F4F7FA] placeholder-slate-500 text-xs focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="gcc-linkedin" className="text-xs font-bold text-slate-300">LinkedIn Profile URL</label>
                <input
                  id="gcc-linkedin"
                  type="url"
                  value={formData.linkedinUrl}
                  onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                  placeholder="https://linkedin.com/in/username"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/70 border border-white/10 text-[#F4F7FA] placeholder-slate-500 text-xs focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="gcc-summary" className="text-xs font-bold text-slate-300">Tell Us About Yourself / Project Idea</label>
              <textarea
                id="gcc-summary"
                rows={4}
                value={formData.summary}
                onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                placeholder="Share your academic background, coding experience, or enterprise AI project idea..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/70 border border-white/10 text-[#F4F7FA] placeholder-slate-500 text-xs focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] resize-none transition-all"
              />
            </div>

            {status === 'error' && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-950/40 border border-rose-800/50 text-rose-300 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{feedback}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full py-3.5 px-6 rounded-xl bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] font-bold text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(34,169,162,0.3)] hover:shadow-[0_0_30px_rgba(34,169,162,0.5)] transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {status === 'loading' ? (
                <span>Submitting to GCC Selection Board...</span>
              ) : (
                <>
                  <Send className="w-4 h-4" />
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
