'use client';

import  { useState, useMemo, useRef } from 'react';
import Link from 'next/link';
import {
  Briefcase,
  MapPin,
  Clock,
  Sparkles,
  Search,
  Filter,
  CheckCircle2,
  UploadCloud,
  FileText,
  X,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  ShieldCheck,
  Building,
  Award,
  Layers,
  Globe,
  Smile,
  AlertCircle,
  Link2,
} from 'lucide-react';
import {
  INITIAL_JOB_OPENINGS,
  CAREER_BENEFITS,
  DEPARTMENTS,
  LOCATIONS,
  WORK_TYPES,
  EXPERIENCE_LEVELS,
  JobOpening,
} from '@/data/careers';

export default function CareersPage() {
  // Filters & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('All Departments');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  const [selectedWorkType, setSelectedWorkType] = useState('All Types');
  const [selectedExp, setSelectedExp] = useState('All Levels');

  // Expanded card state
  const [expandedJobId, setExpandedJobId] = useState<string | null>(null);

  // Application Modal State
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [selectedJobForApply, setSelectedJobForApply] = useState<JobOpening | null>(null);

  // Form Fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [applicantLocation, setApplicantLocation] = useState('');
  const [experienceYrs, setExperienceYrs] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [summary, setSummary] = useState('');

  // Resume File & Upload State
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeUrl, setResumeUrl] = useState<string | null>(null);
  const [uploadingResume, setUploadingResume] = useState(false);
  const [resumeUploadError, setResumeUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Form Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedAppId, setSubmittedAppId] = useState<string | null>(null);

  // Filtered Job Openings
  const filteredJobs = useMemo(() => {
    return INITIAL_JOB_OPENINGS.filter((job) => {
      if (job.status !== 'ACTIVE') return false;

      // Search Query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = job.title.toLowerCase().includes(query);
        const matchesDept = job.department.toLowerCase().includes(query);
        const matchesLoc = job.location.toLowerCase().includes(query);
        const matchesOverview = job.overview.toLowerCase().includes(query);
        if (!matchesTitle && !matchesDept && !matchesLoc && !matchesOverview) {
          return false;
        }
      }

      // Department Filter
      if (selectedDept !== 'All Departments' && job.department !== selectedDept) {
        return false;
      }

      // Location Filter
      if (selectedLocation !== 'All Locations' && !job.location.includes(selectedLocation.split(' (')[0])) {
        return false;
      }

      // Work Type Filter
      if (selectedWorkType !== 'All Types' && job.workType !== selectedWorkType) {
        return false;
      }

      // Experience Filter
      if (selectedExp !== 'All Levels' && job.experienceLevel !== selectedExp) {
        return false;
      }

      return true;
    });
  }, [searchQuery, selectedDept, selectedLocation, selectedWorkType, selectedExp]);

  const hasActiveFilters =
    searchQuery ||
    selectedDept !== 'All Departments' ||
    selectedLocation !== 'All Locations' ||
    selectedWorkType !== 'All Types' ||
    selectedExp !== 'All Levels';

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedDept('All Departments');
    setSelectedLocation('All Locations');
    setSelectedWorkType('All Types');
    setSelectedExp('All Levels');
  };

  // Open Apply Modal for a specific job
  const handleOpenApply = (job: JobOpening) => {
    setSelectedJobForApply(job);
    setSubmitError(null);
    setSubmittedAppId(null);
    setIsApplyModalOpen(true);
  };

  // Open General Talent Pool apply
  const handleOpenGeneralApply = () => {
    const generalJob: JobOpening = {
      id: 'general-expression-interest',
      slug: 'general-talent-pool',
      title: 'General Expression of Interest (Enterprise Cloud & AI)',
      department: 'Enterprise Talent Pool',
      departmentCategory: 'erp',
      location: 'Global / Flexible Delivery Hubs',
      locationCity: 'Global',
      locationCountry: 'Global',
      workType: 'Hybrid',
      experienceLevel: 'Mid-Senior',
      experienceYrs: 'Any',
      overview: 'Submit your profile to our talent network for upcoming confidential enterprise roles.',
      responsibilities: [],
      requirements: [],
      benefits: [],
      isFeatured: false,
      postedDate: new Date().toISOString().slice(0, 10),
      status: 'ACTIVE',
    };
    setSelectedJobForApply(generalJob);
    setSubmitError(null);
    setSubmittedAppId(null);
    setIsApplyModalOpen(true);
  };

  // Resume Upload Handler
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setResumeUploadError(null);
    const validExtensions = ['.pdf', '.doc', '.docx'];
    const fileName = file.name.toLowerCase();
    const isValidExt = validExtensions.some((ext) => fileName.endsWith(ext));

    if (!isValidExt) {
      setResumeUploadError('Please select a valid document format (.pdf, .doc, or .docx).');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setResumeUploadError('File size exceeds the 10MB limit.');
      return;
    }

    setResumeFile(file);
    setUploadingResume(true);

    try {
      const formData = new FormData();
      formData.append('resume', file);

      const res = await fetch('/api/careers/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to upload resume.');
      }

      setResumeUrl(data.url);
    } catch (err: any) {
      setResumeUploadError(err.message || 'Error uploading resume document.');
      setResumeFile(null);
      setResumeUrl(null);
    } finally {
      setUploadingResume(false);
    }
  };

  // Submit Application Handler
  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJobForApply) return;

    if (!fullName.trim() || !email.trim()) {
      setSubmitError('Please complete all required fields.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const payload = {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() || 'N/A',
        roleApplied: selectedJobForApply.title,
        location: applicantLocation.trim() || selectedJobForApply.location,
        experienceYrs: experienceYrs ? parseInt(experienceYrs, 10) : 0,
        linkedinUrl: linkedinUrl.trim() || null,
        resumeUrl: resumeUrl || null,
        summary: summary.trim() || null,
      };

      const res = await fetch('/api/careers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit application.');
      }

      setSubmittedAppId(data.applicationId || 'APP-' + Date.now().toString().slice(-6));
    } catch (err: any) {
      setSubmitError(err.message || 'Something went wrong submitting your application.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetModalState = () => {
    setIsApplyModalOpen(false);
    setSelectedJobForApply(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setApplicantLocation('');
    setExperienceYrs('');
    setLinkedinUrl('');
    setSummary('');
    setResumeFile(null);
    setResumeUrl(null);
    setResumeUploadError(null);
    setSubmitError(null);
    setSubmittedAppId(null);
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 font-sans selection:bg-[#22A9A2] selection:text-white pt-24 pb-20">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-gradient-to-b from-[#22A9A2]/15 via-teal-900/5 to-transparent blur-3xl opacity-70" />
        <div className="absolute top-[40%] -right-40 w-[600px] h-[500px] bg-teal-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-40 w-[600px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Breadcrumbs / Category Badge */}
        <div className="flex items-center gap-2 mb-6">
          <Link
            href="/"
            className="text-xs uppercase tracking-wider text-slate-400 hover:text-teal-300 transition-colors"
          >
            Home
          </Link>
          <span className="text-slate-600 text-xs">/</span>
          <span className="text-xs uppercase tracking-wider text-[#22A9A2] font-semibold">
            Careers & Culture
          </span>
        </div>

        {/* Hero Section */}
        <div className="mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-[#22A9A2] text-xs font-semibold uppercase tracking-wider mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Join 300+ Enterprise Consultants Worldwide</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl leading-[1.1] mb-6">
            Shape the Future of{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-[#22A9A2] to-emerald-400">
              Clean Core Enterprise Cloud
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            At INK IT Solutions, we architect mission-critical transformations for ASX 200 and Fortune 500
            enterprises. We engineer decoupled, high-resilience architectures on SAP S/4HANA, BTP, Joule AI,
            and Oracle/PeopleSoft platforms across Australia, Asia-Pacific, India, and the Middle East.
          </p>
        </div>

        {/* Value Proposition Grid (4 Pillars) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {CAREER_BENEFITS.map((benefit, idx) => {
            const iconsMap: Record<string, any> = {
              Layers,
              Globe,
              Award,
              Smile,
            };
            const Icon = iconsMap[benefit.icon] || Briefcase;

            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-xs hover:border-teal-500/30 hover:bg-white/[0.05] transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-[#22A9A2] mb-4 group-hover:scale-105 group-hover:bg-[#22A9A2] group-hover:text-white transition-all">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-white text-base mb-1.5">{benefit.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{benefit.description}</p>
              </div>
            );
          })}
        </div>

        {/* Section Heading & Filter Bar */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Current Opportunities
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Explore open positions across our global delivery centers or remote hubs.
              </p>
            </div>

            <div className="text-xs text-slate-400 font-medium">
              Showing <span className="text-[#22A9A2] font-bold">{filteredJobs.length}</span> open{' '}
              {filteredJobs.length === 1 ? 'position' : 'positions'}
            </div>
          </div>

          {/* Search & Multi-filter Controls */}
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-md space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Keyword Search */}
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by role or technology..."
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-900/80 border border-white/[0.1] text-white placeholder:text-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-colors"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-2.5 text-slate-500 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Department Dropdown */}
              <div className="relative">
                <select
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                  className="w-full py-2 px-3 text-xs rounded-xl bg-slate-900/80 border border-white/[0.1] text-white focus:outline-none focus:border-teal-500 transition-colors appearance-none cursor-pointer"
                >
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept} className="bg-slate-900 text-white">
                      {dept}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-3 pointer-events-none" />
              </div>

              {/* Location Dropdown */}
              <div className="relative">
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full py-2 px-3 text-xs rounded-xl bg-slate-900/80 border border-white/[0.1] text-white focus:outline-none focus:border-teal-500 transition-colors appearance-none cursor-pointer"
                >
                  {LOCATIONS.map((loc) => (
                    <option key={loc} value={loc} className="bg-slate-900 text-white">
                      {loc}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-3 pointer-events-none" />
              </div>

              {/* Work Type Dropdown */}
              <div className="relative">
                <select
                  value={selectedWorkType}
                  onChange={(e) => setSelectedWorkType(e.target.value)}
                  className="w-full py-2 px-3 text-xs rounded-xl bg-slate-900/80 border border-white/[0.1] text-white focus:outline-none focus:border-teal-500 transition-colors appearance-none cursor-pointer"
                >
                  {WORK_TYPES.map((type) => (
                    <option key={type} value={type} className="bg-slate-900 text-white">
                      {type}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>

            {/* Clear Filters Bar if active */}
            {hasActiveFilters && (
              <div className="flex items-center justify-between pt-2 border-t border-white/[0.05] text-xs">
                <span className="text-slate-400">
                  Filters applied. Found {filteredJobs.length} matching positions.
                </span>
                <button
                  onClick={clearFilters}
                  className="text-[#22A9A2] hover:text-teal-300 font-semibold inline-flex items-center gap-1 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                  Reset all filters
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Job Listings List */}
        <div className="space-y-4 mb-16">
          {filteredJobs.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-white/[0.02] border border-white/[0.08]">
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 mx-auto mb-3">
                <Search className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-white text-base mb-1">No matching opportunities found</h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto mb-5">
                We didn't find any positions matching your specific search filters. You can reset filters or
                submit an open expression of interest.
              </p>
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={clearFilters}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-white/[0.06] text-white hover:bg-white/[0.1] transition-colors"
                >
                  Clear Filters
                </button>
                <button
                  onClick={handleOpenGeneralApply}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#22A9A2] text-white hover:bg-[#1b8c86] transition-colors"
                >
                  Submit General Application
                </button>
              </div>
            </div>
          ) : (
            filteredJobs.map((job) => {
              const isExpanded = expandedJobId === job.id;

              return (
                <div
                  key={job.id}
                  className={`rounded-2xl transition-all border ${
                    isExpanded
                      ? 'bg-white/[0.05] border-teal-500/40 shadow-lg shadow-teal-950/20'
                      : 'bg-white/[0.02] border-white/[0.08] hover:border-teal-500/25 hover:bg-white/[0.04]'
                  }`}
                >
                  {/* Card Header / Summary Bar */}
                  <div className="p-5 sm:p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      {/* Left: Role Info */}
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          {job.isFeatured && (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-500/20 text-[#22A9A2] border border-teal-500/30">
                              FEATURED ROLE
                            </span>
                          )}
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-slate-800 text-slate-300 border border-slate-700">
                            {job.department}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-slate-800 text-slate-300 border border-slate-700">
                            {job.workType}
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                          {job.title}
                        </h3>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#22A9A2]" />
                            {job.location}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Briefcase className="w-3.5 h-3.5 text-[#22A9A2]" />
                            {job.experienceLevel} ({job.experienceYrs})
                          </span>
                          {job.salaryRange && (
                            <span className="inline-flex items-center gap-1.5 text-slate-300 font-medium">
                              {job.salaryRange}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Right: Action Buttons */}
                      <div className="flex items-center gap-2.5 shrink-0 pt-2 lg:pt-0">
                        <button
                          onClick={() => setExpandedJobId(isExpanded ? null : job.id)}
                          className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] inline-flex items-center gap-1.5 transition-colors"
                        >
                          <span>{isExpanded ? 'Hide Details' : 'View Details'}</span>
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </button>

                        <button
                          onClick={() => handleOpenApply(job)}
                          className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#22A9A2] hover:bg-[#1b8c86] shadow-sm shadow-teal-500/20 inline-flex items-center gap-1.5 transition-colors"
                        >
                          <span>Apply Now</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="mt-3 text-xs sm:text-sm text-slate-300 line-clamp-2 leading-relaxed">
                      {job.overview}
                    </p>
                  </div>

                  {/* Expanded Details Drawer */}
                  {isExpanded && (
                    <div className="border-t border-white/[0.06] p-5 sm:p-6 bg-slate-950/40 rounded-b-2xl space-y-6 text-xs sm:text-sm text-slate-300 animate-in fade-in duration-200">
                      {/* Overview */}
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">
                          About the Role
                        </h4>
                        <p className="leading-relaxed text-slate-300">{job.overview}</p>
                      </div>

                      {/* Responsibilities */}
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">
                          Key Responsibilities
                        </h4>
                        <ul className="space-y-1.5 list-disc pl-5 text-slate-300">
                          {job.responsibilities.map((resp, rIdx) => (
                            <li key={rIdx} className="leading-relaxed">
                              {resp}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Requirements */}
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">
                          Qualifications & Experience
                        </h4>
                        <ul className="space-y-1.5 list-disc pl-5 text-slate-300">
                          {job.requirements.map((req, qIdx) => (
                            <li key={qIdx} className="leading-relaxed">
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Benefits */}
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">
                          What We Offer
                        </h4>
                        <ul className="space-y-1.5 list-disc pl-5 text-teal-300/90">
                          {job.benefits.map((ben, bIdx) => (
                            <li key={bIdx} className="leading-relaxed">
                              {ben}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Bottom Apply CTA */}
                      <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                        <span className="text-[11px] text-slate-400">
                          Job Ref: <span className="font-mono text-slate-300">{job.slug}</span>
                        </span>
                        <button
                          onClick={() => handleOpenApply(job)}
                          className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-[#22A9A2] hover:bg-[#1b8c86] inline-flex items-center gap-1.5 transition-colors shadow-sm"
                        >
                          <span>Apply for this Role</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* General Expression of Interest Banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-teal-950/40 via-slate-900/60 to-slate-900/40 border border-teal-500/20 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-bold text-white tracking-tight">
              Don't See Your Exact Practice Area?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              We are perpetually scouting exceptional architects, principal consultants, and enterprise delivery
              leads across our global network. Submit an open profile to our Talent Acquisition team.
            </p>
          </div>
          <button
            onClick={handleOpenGeneralApply}
            className="px-6 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider text-white bg-[#22A9A2] hover:bg-[#1b8c86] transition-all shrink-0 shadow-lg shadow-teal-500/20 inline-flex items-center gap-2"
          >
            <span>Submit General Profile</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* Interactive Application Modal with Resume Upload */}
      {/* ========================================================================= */}
      {isApplyModalOpen && selectedJobForApply && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-2xl my-8 bg-slate-900 border border-white/[0.12] rounded-3xl shadow-2xl p-6 sm:p-8 text-slate-100 max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={resetModalState}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors"
              title="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {submittedAppId ? (
              // Success Screen
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-teal-500/20 border border-teal-500/40 flex items-center justify-center text-[#22A9A2] mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  Application Successfully Received!
                </h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                  Thank you for applying for{' '}
                  <span className="text-[#22A9A2] font-semibold">{selectedJobForApply.title}</span>. Our Talent
                  Acquisition team will review your qualifications and reach out shortly.
                </p>

                <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/60 max-w-sm mx-auto text-xs text-slate-300 font-mono">
                  Application Reference ID: <span className="text-teal-300 font-bold">{submittedAppId}</span>
                </div>

                <div className="pt-4">
                  <button
                    onClick={resetModalState}
                    className="px-6 py-2.5 rounded-xl bg-[#22A9A2] hover:bg-[#1b8c86] text-xs font-semibold text-white transition-colors"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              // Application Form
              <div>
                {/* Modal Header */}
                <div className="mb-6">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#22A9A2] block mb-1">
                    Candidate Application
                  </span>
                  <h3 className="text-2xl font-extrabold text-white tracking-tight">
                    {selectedJobForApply.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    {selectedJobForApply.location} &bull; {selectedJobForApply.department}
                  </p>
                </div>

                {submitError && (
                  <div className="mb-5 p-3 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-2.5 text-xs text-red-300">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <form onSubmit={handleSubmitApplication} className="space-y-4">
                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Full Name <span className="text-teal-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Sarah Jenkins"
                        className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-800/90 border border-white/[0.1] text-white placeholder:text-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Corporate / Personal Email <span className="text-teal-400">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="sarah.jenkins@example.com"
                        className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-800/90 border border-white/[0.1] text-white placeholder:text-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                      />
                    </div>
                  </div>

                  {/* Phone & Location Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Phone Number <span className="text-teal-400">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+61 400 123 456"
                        className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-800/90 border border-white/[0.1] text-white placeholder:text-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Current City / Location
                      </label>
                      <input
                        type="text"
                        value={applicantLocation}
                        onChange={(e) => setApplicantLocation(e.target.value)}
                        placeholder="e.g. Melbourne, Australia"
                        className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-800/90 border border-white/[0.1] text-white placeholder:text-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                      />
                    </div>
                  </div>

                  {/* Experience & LinkedIn Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Total Enterprise Experience (Years)
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="40"
                        value={experienceYrs}
                        onChange={(e) => setExperienceYrs(e.target.value)}
                        placeholder="e.g. 8"
                        className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-800/90 border border-white/[0.1] text-white placeholder:text-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        LinkedIn Profile URL
                      </label>
                      <input
                        type="url"
                        value={linkedinUrl}
                        onChange={(e) => setLinkedinUrl(e.target.value)}
                        placeholder="https://linkedin.com/in/username"
                        className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-800/90 border border-white/[0.1] text-white placeholder:text-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                      />
                    </div>
                  </div>

                  {/* Resume Upload Drag & Drop Zone */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Upload Resume / CV (PDF, DOC, DOCX up to 10MB)
                    </label>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="hidden"
                    />

                    {resumeFile ? (
                      <div className="p-3.5 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <FileText className="w-5 h-5 text-[#22A9A2] shrink-0" />
                          <div className="min-w-0">
                            <p className="font-semibold text-white truncate">{resumeFile.name}</p>
                            <p className="text-[10px] text-slate-400">
                              {(resumeFile.size / 1024 / 1024).toFixed(2)} MB &bull;{' '}
                              {uploadingResume ? (
                                <span className="text-teal-400 animate-pulse">Uploading to vault...</span>
                              ) : (
                                <span className="text-emerald-400 font-semibold">Attached & Verified</span>
                              )}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setResumeFile(null);
                            setResumeUrl(null);
                            if (fileInputRef.current) fileInputRef.current.value = '';
                          }}
                          className="text-slate-400 hover:text-red-400 p-1"
                          title="Remove file"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="border-2 border-dashed border-white/[0.15] hover:border-teal-500/50 rounded-2xl p-6 text-center cursor-pointer bg-slate-800/40 hover:bg-slate-800/60 transition-all group"
                      >
                        <UploadCloud className="w-8 h-8 text-slate-400 group-hover:text-[#22A9A2] mx-auto mb-2 transition-colors" />
                        <p className="text-xs font-semibold text-white">
                          Click to browse or drag & drop your resume file
                        </p>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Supported formats: PDF, DOC, DOCX (Max: 10MB)
                        </p>
                      </div>
                    )}

                    {resumeUploadError && (
                      <p className="text-red-400 text-[11px] mt-1.5 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {resumeUploadError}
                      </p>
                    )}
                  </div>

                  {/* Summary / Cover Note */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Key Highlights / Cover Note
                    </label>
                    <textarea
                      rows={3}
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      placeholder="Briefly describe your certifications, ERP modules implemented, or availability window..."
                      className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-800/90 border border-white/[0.1] text-white placeholder:text-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                    />
                  </div>

                  {/* Modal Footer / Actions */}
                  <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
                    <p className="text-[11px] text-slate-400 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      GDPR & Australian Privacy Act compliant
                    </p>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={resetModalState}
                        className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting || uploadingResume}
                        className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-[#22A9A2] hover:bg-[#1b8c86] transition-colors disabled:opacity-50 inline-flex items-center gap-2 shadow-sm"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Submitting...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Application</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
