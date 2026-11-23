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
  AlertCircle,
  Quote,
  Award
} from 'lucide-react';
import { gccData } from '@/data/gcc';
import { AtmosphericBackground } from '@/components/brand';
import { Eyebrow } from '@/components/brand/Eyebrow';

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
    <div className="relative min-h-screen bg-[#050B17] text-[#F4F7FA] overflow-x-hidden">
      <AtmosphericBackground variant="subtle" />

      {/* Main Expansive Container */}
      <div className="relative z-10 w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 pt-28 sm:pt-32 pb-24 space-y-12 sm:space-y-16">
        
        {/* 1. HERO HEADER */}
        <div className="text-center max-w-4xl mx-auto space-y-4 relative z-10">
          <div>
            <Eyebrow variant="dark" icon={<Users className="w-3.5 h-3.5 text-[#22A9A2]" />}>
              International Talent Acceleration · Australia · Malaysia · India
            </Eyebrow>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white tracking-tight leading-[1.08]">
            Global Competency Centre (GCC)
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-3xl mx-auto font-normal">
            {gccData.overview}
          </p>
        </div>

        {/* 2. STATS STRIP — Full-Width Border-Y Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10 border-y border-white/10 py-6 sm:py-8 relative z-10 text-center">
          {gccData.stats.map((s, idx) => (
            <div key={idx} className="py-4 md:py-0 px-4 space-y-1.5">
              <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#54F0E4] block tracking-tight font-mono" data-numeric="true">
                {s.value}
              </span>
              <span className="text-xs sm:text-sm text-slate-300 block font-medium">
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* 3. TWO GCC PILLARS / PROGRAMS — Expansive 2-Column Grid */}
        <div className="relative z-10 space-y-8">
          <div className="max-w-3xl space-y-2">
            <Eyebrow variant="dark" icon={<Sparkles className="w-3.5 h-3.5 text-[#22A9A2]" />}>
              Flagship Programs
            </Eyebrow>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Curated Pathways for Future Enterprise Leaders
            </h2>
            <p className="text-sm sm:text-base text-slate-300 font-normal">
              Direct immersion into SAP Clean Core architectures, cloud integrations, and enterprise AI incubations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {gccData.programs.map((prog) => (
              <div
                key={prog.id}
                id={prog.id === 'young-talent-program' ? 'young-talent' : 'incubation'}
                className="p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/40 transition-all flex flex-col justify-between group space-y-6"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#22A9A2]/15 text-[#54F0E4] border border-[#22A9A2]/30">
                      {prog.duration}
                    </span>
                    {prog.id === 'young-talent-program' ? (
                      <GraduationCap className="w-6 h-6 text-[#22A9A2]" />
                    ) : (
                      <Rocket className="w-6 h-6 text-[#54F0E4]" />
                    )}
                  </div>

                  <div>
                    <span className="text-xs text-slate-400 block font-medium">
                      {prog.subtitle}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#54F0E4] transition-colors mt-1 leading-snug">
                      {prog.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    {prog.description}
                  </p>

                  {/* Pillars */}
                  <div className="space-y-2.5 pt-3 border-t border-white/[0.08]">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                      Program Pillars
                    </span>
                    <div className="space-y-2.5">
                      {prog.pillars.map((p, i) => (
                        <div key={i} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                          <h4 className="text-xs sm:text-sm font-bold text-white">{p.title}</h4>
                          <p className="text-xs text-slate-300 leading-relaxed font-normal">{p.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Curriculum */}
                  <div className="space-y-2.5 pt-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                      Curriculum Highlights
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {prog.curriculum.map((c, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#22A9A2] shrink-0" />
                          <span>{c}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-sans">
                    Cohort Admissions Open
                  </span>
                  <a
                    href="#apply"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] text-xs font-semibold tracking-wide transition-all shadow-[0_0_15px_rgba(34,169,162,0.3)] cursor-pointer"
                  >
                    <span>Apply for {prog.title.split('(')[0]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. OUTCOMES & PARTICIPANT FEEDBACK — 2 Wide Columns */}
        <div className="space-y-6 relative z-10 border-t border-white/10 pt-10 sm:pt-14">
          <div className="max-w-3xl space-y-2">
            <Eyebrow variant="dark" icon={<Award className="w-3.5 h-3.5 text-[#22A9A2]" />}>
              Competency Impact
            </Eyebrow>
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Nurturing Tomorrow’s Cloud Architects
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-normal">
              Graduates of our Competency Centre are deployed on frontline enterprise engagements across Australia, Malaysia, and global client sites.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 pt-2">
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
              <Quote className="w-5 h-5 text-[#22A9A2]" />
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal italic">
                &ldquo;The YTP curriculum gave me hands-on project exposure to SAP S/4HANA migrations from day one. Working with senior architects in Melbourne while collaborating with teams in Bengaluru accelerated my career by years.&rdquo;
              </p>
              <div className="text-xs text-slate-400 pt-1 font-semibold">
                Associate Cloud Consultant · Melbourne Cohort
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
              <Quote className="w-5 h-5 text-[#22A9A2]" />
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal italic">
                &ldquo;Discoverr.AI incubator enabled our team to build and test generative AI copilot prototypes against live SAP testbeds. The mentorship and real client scenarios were invaluable.&rdquo;
              </p>
              <div className="text-xs text-slate-400 pt-1 font-semibold">
                Enterprise AI Fellow · Discoverr.AI Cohort
              </div>
            </div>
          </div>
        </div>

        {/* 5. APPLICATION FORM */}
        <div id="apply" className="relative z-10 p-6 sm:p-10 rounded-2xl bg-white/[0.02] border border-white/10 max-w-3xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22A9A2]/15 border border-[#22A9A2]/30 text-[#54F0E4] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#22A9A2]" />
              <span>Fast-Track Selection Portal</span>
            </div>
            <h2 className="text-xl sm:text-3xl font-bold text-white tracking-tight">
              Apply to the INK IT Talent Community
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-normal">
              Submit your credentials below for the Young Talent Program (YTP) or Discoverr.AI Incubation cohorts.
            </p>
          </div>

          {status === 'success' ? (
            <div className="p-6 rounded-xl bg-[#0D2429] border border-[#22A9A2]/40 text-slate-200 space-y-2 text-center animate-in fade-in">
              <CheckCircle2 className="w-7 h-7 text-[#22A9A2] mx-auto" />
              <h3 className="text-base font-bold text-white">Application Received</h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">{feedback}</p>
              <button
                onClick={() => setStatus('idle')}
                className="text-xs font-bold text-[#22A9A2] hover:text-[#54F0E4] hover:underline pt-2 block mx-auto cursor-pointer"
              >
                Submit another application →
              </button>
            </div>
          ) : (
            <form onSubmit={handleApply} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="gcc-name" className="text-xs font-medium text-slate-300">Full Name *</label>
                  <input
                    id="gcc-name"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Liam Anderson"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="gcc-email" className="text-xs font-medium text-slate-300">Email Address *</label>
                  <input
                    id="gcc-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="liam.anderson@student.edu.au"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="gcc-track" className="text-xs font-medium text-slate-300">Program Track *</label>
                  <select
                    id="gcc-track"
                    value={formData.roleApplied}
                    onChange={(e) => setFormData({ ...formData, roleApplied: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-white text-xs sm:text-sm focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-all cursor-pointer"
                  >
                    <option value="Young Talent Program (YTP)" className="bg-[#050B17] text-white">Young Talent Program (YTP)</option>
                    <option value="Discoverr.AI Incubation Program" className="bg-[#050B17] text-white">Discoverr.AI Incubation Program</option>
                    <option value="Senior SAP Cloud Consultant" className="bg-[#050B17] text-white">Senior SAP Cloud Consultant (Experienced)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="gcc-location" className="text-xs font-medium text-slate-300">Target Hub Location</label>
                  <select
                    id="gcc-location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-white text-xs sm:text-sm focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-all cursor-pointer"
                  >
                    <option value="Melbourne, Australia" className="bg-[#050B17] text-white">Melbourne, Australia</option>
                    <option value="Adelaide, Australia" className="bg-[#050B17] text-white">Adelaide, Australia</option>
                    <option value="Kuala Lumpur, Malaysia" className="bg-[#050B17] text-white">Kuala Lumpur, Malaysia</option>
                    <option value="Bengaluru, India" className="bg-[#050B17] text-white">Bengaluru, India</option>
                    <option value="Jaipur, India" className="bg-[#050B17] text-white">Jaipur, India</option>
                    <option value="Hyderabad, India" className="bg-[#050B17] text-white">Hyderabad, India</option>
                    <option value="Noida, India" className="bg-[#050B17] text-white">Noida, India</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="gcc-phone" className="text-xs font-medium text-slate-300">Direct Phone Number</label>
                  <input
                    id="gcc-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+61 400 000 000"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="gcc-linkedin" className="text-xs font-medium text-slate-300">LinkedIn Profile URL</label>
                  <input
                    id="gcc-linkedin"
                    type="url"
                    value={formData.linkedinUrl}
                    onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                    placeholder="https://linkedin.com/in/username"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="gcc-summary" className="text-xs font-medium text-slate-300">Tell Us About Yourself / Project Idea</label>
                <textarea
                  id="gcc-summary"
                  rows={3}
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  placeholder="Share your academic background, coding experience, or enterprise AI project idea..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] resize-none transition-all"
                />
              </div>

              {status === 'error' && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-rose-950/40 border border-rose-800/50 text-rose-300 text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full h-11 px-5 rounded-lg bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer shadow-[0_0_15px_rgba(34,169,162,0.3)]"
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
    </div>
  );
}
