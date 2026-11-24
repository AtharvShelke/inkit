'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  UserCheck,
  Search,
  Download,
  Mail,
  Phone,
  Eye,
  CheckCircle2,
  FileText,
  ExternalLink,
  Plus,
  RefreshCw,
  X,
  Trash2,
} from 'lucide-react';
import { JobOpening, DEPARTMENTS, LOCATIONS, WORK_TYPES, EXPERIENCE_LEVELS } from '@/data/careers';

interface Application {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  roleApplied: string;
  location: string;
  experienceYrs?: number;
  linkedinUrl?: string;
  resumeUrl?: string;
  summary?: string;
  status: string;
  hrNotes?: string;
  createdAt: string;
}

const STAGES = [
  { key: 'RECEIVED', label: 'Received', color: 'bg-blue-50 text-blue-700 border-blue-200' },
  { key: 'SCREENING', label: 'Screening', color: 'bg-amber-50 text-amber-700 border-amber-200' },
  { key: 'INTERVIEW', label: 'Interview', color: 'bg-purple-50 text-purple-700 border-purple-200' },
  { key: 'OFFER', label: 'Offer', color: 'bg-teal-50 text-teal-700 border-teal-200' },
  { key: 'HIRED', label: 'Hired', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { key: 'REJECTED', label: 'Archived', color: 'bg-slate-100 text-slate-600 border-slate-200' },
];

export default function AdminCareersPage() {
  const [activeTab, setActiveTab] = useState<'table' | 'kanban' | 'jobs'>('table');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Data states
  const [applications, setApplications] = useState<Application[]>([]);
  const [jobOpenings, setJobOpenings] = useState<JobOpening[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    received: 0,
    screening: 0,
    interview: 0,
    offer: 0,
    hired: 0,
    rejected: 0,
  });

  // Candidate Detail Modal
  const [selectedCandidate, setSelectedCandidate] = useState<Application | null>(null);
  const [candidateNotes, setCandidateNotes] = useState('');
  const [savingNotes, setSavingNotes] = useState(false);
  const [notesSuccess, setNotesSuccess] = useState(false);

  // New Job Opening Modal
  const [isJobModalOpen, setIsJobModalOpen] = useState(false);
  const [newJobTitle, setNewJobTitle] = useState('');
  const [newJobDept, setNewJobDept] = useState(DEPARTMENTS[1]);
  const [newJobLoc, setNewJobLoc] = useState(LOCATIONS[1]);
  const [newJobType, setNewJobType] = useState<'Hybrid' | 'Remote' | 'On-site'>('Hybrid');
  const [newJobExp, setNewJobExp] = useState<'Mid-Senior' | 'Senior Lead' | 'Principal Architect'>('Senior Lead');
  const [newJobOverview, setNewJobOverview] = useState('');
  const [newJobResp, setNewJobResp] = useState('');
  const [newJobReqs, setNewJobReqs] = useState('');
  const [savingJob, setSavingJob] = useState(false);

  // Fetch Data from API
  const fetchRecruitmentData = async () => {
    setRefreshing(true);
    try {
      const url = `/api/admin/careers?status=${statusFilter}&role=${encodeURIComponent(
        roleFilter
      )}&search=${encodeURIComponent(search)}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setApplications(data.applications || []);
        if (data.stats) setStats(data.stats);
        if (data.jobOpenings) setJobOpenings(data.jobOpenings);
      }
    } catch (err) {
      console.error('Failed to load recruitment data:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchRecruitmentData();
  }, [statusFilter, roleFilter, search]);

  // Handle Status Update
  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch('/api/admin/careers', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });

      if (res.ok) {
        setApplications((prev) =>
          prev.map((app) => (app.id === id ? { ...app, status: newStatus } : app))
        );
        if (selectedCandidate && selectedCandidate.id === id) {
          setSelectedCandidate({ ...selectedCandidate, status: newStatus });
        }
      }
    } catch (err) {
      console.error('Failed to update application status:', err);
    }
  };

  // Save Recruiter Notes
  const handleSaveNotes = async () => {
    if (!selectedCandidate) return;
    setSavingNotes(true);
    setNotesSuccess(false);

    try {
      const res = await fetch('/api/admin/careers', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: selectedCandidate.id, hrNotes: candidateNotes }),
      });

      if (res.ok) {
        setApplications((prev) =>
          prev.map((app) =>
            app.id === selectedCandidate.id ? { ...app, hrNotes: candidateNotes } : app
          )
        );
        setNotesSuccess(true);
        setTimeout(() => setNotesSuccess(false), 3000);
      }
    } catch (err) {
      console.error('Failed to save recruiter notes:', err);
    } finally {
      setSavingNotes(false);
    }
  };

  // Delete / Archive Application
  const handleDeleteApplication = async (id: string) => {
    if (!confirm('Are you sure you want to permanently delete this application?')) return;
    try {
      const res = await fetch(`/api/admin/careers?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        setApplications((prev) => prev.filter((a) => a.id !== id));
        if (selectedCandidate?.id === id) setSelectedCandidate(null);
      }
    } catch (err) {
      console.error('Failed to delete application:', err);
    }
  };

  // Handle Create Job
  const handleCreateJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJobTitle.trim()) return;

    setSavingJob(true);
    try {
      const jobPayload = {
        title: newJobTitle.trim(),
        department: newJobDept,
        location: newJobLoc,
        workType: newJobType,
        experienceLevel: newJobExp,
        overview: newJobOverview.trim(),
        responsibilities: newJobResp
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        requirements: newJobReqs
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        status: 'ACTIVE',
      };

      const res = await fetch('/api/admin/careers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'create_job', job: jobPayload }),
      });

      if (res.ok) {
        const data = await res.json();
        setJobOpenings(data.jobOpenings);
        setIsJobModalOpen(false);
        setNewJobTitle('');
        setNewJobOverview('');
        setNewJobResp('');
        setNewJobReqs('');
      }
    } catch (err) {
      console.error('Failed to create job opening:', err);
    } finally {
      setSavingJob(false);
    }
  };

  // Toggle Job Status (ACTIVE / CLOSED)
  const handleToggleJobStatus = async (jobId: string) => {
    try {
      const res = await fetch('/api/admin/careers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'toggle_status', job: { id: jobId } }),
      });
      if (res.ok) {
        const data = await res.json();
        setJobOpenings(data.jobOpenings);
      }
    } catch (err) {
      console.error('Failed to toggle job status:', err);
    }
  };

  // Export CSV
  const exportCSV = () => {
    if (applications.length === 0) return;
    const headers = [
      'Application ID',
      'Candidate Name',
      'Email',
      'Phone',
      'Role Applied',
      'Location',
      'Experience (Years)',
      'Resume URL',
      'LinkedIn URL',
      'Status',
      'HR Notes',
      'Submission Date',
    ];

    const rows = applications.map((app) => [
      `"${app.id}"`,
      `"${app.fullName}"`,
      `"${app.email}"`,
      `"${app.phone}"`,
      `"${app.roleApplied}"`,
      `"${app.location}"`,
      `"${app.experienceYrs || 0}"`,
      `"${app.resumeUrl || ''}"`,
      `"${app.linkedinUrl || ''}"`,
      `"${app.status}"`,
      `"${(app.hrNotes || '').replace(/"/g, '""')}"`,
      `"${new Date(app.createdAt).toISOString()}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `inkit-candidates-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-4">
      {/* Stripe-style Compact Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200/80">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-slate-900">
            Recruitment & Careers
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Applicant tracking, resume vault, and active job requisition management.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => fetchRecruitmentData()}
            disabled={refreshing}
            className="p-1.5 rounded-md text-slate-500 hover:text-slate-700 bg-white border border-slate-200/80 hover:bg-slate-50 transition-colors shadow-2xs"
            title="Refresh"
            aria-label="Refresh recruitment data"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin text-[#22A9A2]' : ''}`} />
          </button>
          <button
            onClick={exportCSV}
            className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md text-xs font-medium text-slate-700 bg-white border border-slate-200/80 hover:bg-slate-50 transition-colors shadow-2xs"
          >
            <Download className="w-3.5 h-3.5 text-slate-400" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => setIsJobModalOpen(true)}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-xs font-medium text-white bg-[#22A9A2] hover:bg-[#1b8c86] transition-colors shadow-2xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Opening</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        <div className="p-3 bg-white rounded-lg border border-slate-200/80 shadow-2xs">
          <span className="text-xs font-medium text-slate-500 truncate block">Total Candidates</span>
          <span className="text-xl font-semibold text-slate-900 font-mono mt-0.5 block">{stats.total}</span>
        </div>
        <div className="p-3 bg-white rounded-lg border border-slate-200/80 shadow-2xs">
          <span className="text-xs font-medium text-blue-600 truncate block">New Received</span>
          <span className="text-xl font-semibold text-blue-700 font-mono mt-0.5 block">{stats.received}</span>
        </div>
        <div className="p-3 bg-white rounded-lg border border-slate-200/80 shadow-2xs">
          <span className="text-xs font-medium text-amber-600 truncate block">In Screening</span>
          <span className="text-xl font-semibold text-amber-700 font-mono mt-0.5 block">{stats.screening}</span>
        </div>
        <div className="p-3 bg-white rounded-lg border border-slate-200/80 shadow-2xs">
          <span className="text-xs font-medium text-purple-600 truncate block">Interviewing</span>
          <span className="text-xl font-semibold text-purple-700 font-mono mt-0.5 block">{stats.interview}</span>
        </div>
        <div className="p-3 bg-white rounded-lg border border-slate-200/80 shadow-2xs">
          <span className="text-xs font-medium text-teal-600 truncate block">Offers Extended</span>
          <span className="text-xl font-semibold text-teal-700 font-mono mt-0.5 block">{stats.offer}</span>
        </div>
        <div className="p-3 bg-white rounded-lg border border-slate-200/80 shadow-2xs">
          <span className="text-xs font-medium text-emerald-600 truncate block">Hired & Onboard</span>
          <span className="text-xl font-semibold text-emerald-700 font-mono mt-0.5 block">{stats.hired}</span>
        </div>
      </div>

      {/* Main View Switcher Tabs */}
      <div className="flex items-center justify-between border-b border-slate-200/80 pb-px">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setActiveTab('table')}
            className={`pb-2 px-3 text-xs font-medium border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'table'
                ? 'border-[#22A9A2] text-slate-900 font-semibold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <span>Candidate Table</span>
            <span className="font-mono text-xs px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-600">
              {applications.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('kanban')}
            className={`pb-2 px-3 text-xs font-medium border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'kanban'
                ? 'border-[#22A9A2] text-slate-900 font-semibold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <span>Pipeline Kanban</span>
          </button>

          <button
            onClick={() => setActiveTab('jobs')}
            className={`pb-2 px-3 text-xs font-medium border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'jobs'
                ? 'border-[#22A9A2] text-slate-900 font-semibold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <span>Job Openings</span>
            <span className="font-mono text-xs px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-600">
              {jobOpenings.length}
            </span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar for candidates */}
      {activeTab !== 'jobs' && (
        <div className="p-2.5 bg-white rounded-lg border border-slate-200/80 shadow-2xs flex flex-wrap items-center justify-between gap-2.5">
          <div className="relative w-full sm:w-72">
            <input
              type="text"
              placeholder="Search by candidate, email, or role…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-2.5 py-1 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-slate-50/50 focus:bg-white placeholder:text-slate-400"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="py-1 px-2 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-700 bg-white"
            >
              <option value="ALL">All Statuses</option>
              <option value="RECEIVED">Received</option>
              <option value="SCREENING">Screening</option>
              <option value="INTERVIEW">Interview</option>
              <option value="OFFER">Offer</option>
              <option value="HIRED">Hired</option>
              <option value="REJECTED">Archived</option>
            </select>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="py-1 px-2 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-700 bg-white max-w-[180px] truncate"
            >
              <option value="ALL">All Applied Roles</option>
              {jobOpenings.map((job) => (
                <option key={job.id} value={job.title}>
                  {job.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* 1. CANDIDATE DOSSIER TABLE VIEW */}
      {activeTab === 'table' && (
        <div className="bg-white rounded-lg border border-slate-200/80 shadow-2xs overflow-hidden">
          {loading ? (
            <div className="p-12 text-center text-xs text-slate-500">
              <div className="w-6 h-6 border-2 border-[#22A9A2] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
              Loading applicant pool…
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/70 border-b border-slate-200/80 text-slate-500 font-semibold uppercase tracking-wider text-xs">
                  <tr>
                    <th className="py-2 px-3.5">Candidate</th>
                    <th className="py-2 px-3.5">Role Applied</th>
                    <th className="py-2 px-3.5">Location</th>
                    <th className="py-2 px-3.5">Experience</th>
                    <th className="py-2 px-3.5">Resume</th>
                    <th className="py-2 px-3.5">Pipeline Stage</th>
                    <th className="py-2 px-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {applications.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-slate-400">
                        No candidate applications found matching the selected criteria.
                      </td>
                    </tr>
                  ) : (
                    applications.map((app) => (
                      <tr key={app.id} className="hover:bg-slate-50/60 transition-colors">
                        <td className="py-2.5 px-3.5">
                          <span className="font-medium text-slate-900 block">{app.fullName}</span>
                          <span className="font-mono text-slate-400">{app.email}</span>
                        </td>
                        <td className="py-2.5 px-3.5 font-medium text-slate-800 max-w-[200px] truncate">
                          {app.roleApplied}
                        </td>
                        <td className="py-2.5 px-3.5 text-slate-600">{app.location}</td>
                        <td className="py-2.5 px-3.5 font-mono text-slate-600">
                          {app.experienceYrs ? `${app.experienceYrs} yrs` : '—'}
                        </td>
                        <td className="py-2.5 px-3.5 whitespace-nowrap">
                          {app.resumeUrl ? (
                            <a
                              href={app.resumeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-teal-50 hover:bg-teal-100 text-[#22A9A2] font-medium transition-colors"
                            >
                              <FileText className="w-3 h-3" />
                              <span>View CV</span>
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          ) : (
                            <span className="text-slate-400">No file</span>
                          )}
                        </td>
                        <td className="py-2.5 px-3.5 whitespace-nowrap">
                          <select
                            value={app.status || 'RECEIVED'}
                            onChange={(e) => handleUpdateStatus(app.id, e.target.value)}
                            className="text-xs font-medium rounded px-2 py-0.5 border border-slate-200 bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#22A9A2] cursor-pointer"
                          >
                            {STAGES.map((s) => (
                              <option key={s.key} value={s.key}>
                                {s.label}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-2.5 px-3.5 whitespace-nowrap text-right space-x-1">
                          <button
                            onClick={() => {
                              setSelectedCandidate(app);
                              setCandidateNotes(app.hrNotes || '');
                            }}
                            className="p-1 text-slate-400 hover:text-[#22A9A2] hover:bg-slate-100 rounded transition-colors"
                            title="Open Candidate Dossier"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteApplication(app.id)}
                            className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                            title="Delete Application"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* 2. PIPELINE KANBAN VIEW */}
      {activeTab === 'kanban' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-2.5">
          {STAGES.map((stage) => {
            const candidatesInStage = applications.filter(
              (app) => (app.status || 'RECEIVED') === stage.key
            );

            return (
              <div
                key={stage.key}
                className="bg-slate-50/70 rounded-lg border border-slate-200/80 p-2.5 flex flex-col min-h-[420px]"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-200/80">
                  <span className="text-xs font-semibold text-slate-800">{stage.label}</span>
                  <span className="text-xs font-mono font-medium px-1.5 py-0.2 rounded bg-white border border-slate-200 text-slate-600">
                    {candidatesInStage.length}
                  </span>
                </div>

                {/* Candidate Cards */}
                <div className="space-y-1.5 flex-1 overflow-y-auto">
                  {candidatesInStage.length === 0 ? (
                    <div className="p-3 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-md">
                      No candidates in {stage.label.toLowerCase()}
                    </div>
                  ) : (
                    candidatesInStage.map((cand) => (
                      <div
                        key={cand.id}
                        onClick={() => {
                          setSelectedCandidate(cand);
                          setCandidateNotes(cand.hrNotes || '');
                        }}
                        className="p-2.5 bg-white rounded-md border border-slate-200/80 shadow-2xs hover:border-[#22A9A2] cursor-pointer transition-all space-y-1.5"
                      >
                        <div>
                          <span className="font-medium text-xs text-slate-900 block truncate">
                            {cand.fullName}
                          </span>
                          <span className="text-xs text-slate-500 block truncate">
                            {cand.roleApplied}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs text-slate-400 pt-1 border-t border-slate-100">
                          <span className="truncate">{cand.location}</span>
                          {cand.resumeUrl && (
                            <span className="text-[#22A9A2] font-medium flex items-center gap-0.5 shrink-0">
                              <FileText className="w-3 h-3" /> CV
                            </span>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 3. JOB REQUISITIONS MANAGEMENT VIEW */}
      {activeTab === 'jobs' && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {jobOpenings.map((job) => {
              const applicantsForThisJob = applications.filter(
                (app) => app.roleApplied === job.title
              ).length;

              return (
                <div
                  key={job.id}
                  className="bg-white p-3.5 rounded-lg border border-slate-200/80 shadow-2xs space-y-2.5 flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-mono font-medium px-1.5 py-0.5 rounded border ${
                          job.status === 'ACTIVE'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200/60'
                            : 'bg-slate-100 text-slate-600 border-slate-200'
                        }`}
                      >
                        {job.status}
                      </span>
                      <span className="text-xs font-mono text-slate-500">
                        {applicantsForThisJob} {applicantsForThisJob === 1 ? 'applicant' : 'applicants'}
                      </span>
                    </div>

                    <h3 className="font-semibold text-slate-900 text-xs">{job.title}</h3>
                    <p className="text-xs text-slate-500 line-clamp-2">{job.overview}</p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-500">
                    <div className="flex items-center justify-between">
                      <span>{job.department}</span>
                      <span className="font-mono">{job.locationCity || job.location}</span>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <button
                        onClick={() => handleToggleJobStatus(job.id)}
                        className="text-xs font-medium text-slate-600 hover:text-[#22A9A2]"
                      >
                        {job.status === 'ACTIVE' ? 'Pause Requisition' : 'Activate Opening'}
                      </button>
                      <Link
                        href="/careers"
                        target="_blank"
                        className="text-xs font-medium text-[#22A9A2] hover:underline inline-flex items-center gap-1"
                      >
                        <span>View Live</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* CANDIDATE DOSSIER MODAL */}
      {selectedCandidate && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full p-5 shadow-2xl border border-slate-200/80 space-y-4 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-xs font-semibold text-[#22A9A2] uppercase tracking-wider block font-mono">
                  Candidate Dossier • {selectedCandidate.id}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-0.5">{selectedCandidate.fullName}</h3>
                <p className="text-xs text-slate-500 font-medium">
                  Applied for: <span className="text-slate-800">{selectedCandidate.roleApplied}</span>
                </p>
              </div>

              <button
                onClick={() => setSelectedCandidate(null)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Stage Selector & Quick Actions */}
            <div className="p-2.5 bg-slate-50 rounded-md border border-slate-200/80 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-slate-700">Stage:</span>
                <select
                  value={selectedCandidate.status || 'RECEIVED'}
                  onChange={(e) => handleUpdateStatus(selectedCandidate.id, e.target.value)}
                  className="text-xs font-medium px-2 py-1 rounded border border-slate-300 bg-white text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#22A9A2]"
                >
                  {STAGES.map((s) => (
                    <option key={s.key} value={s.key}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${selectedCandidate.email}?subject=INK IT Solutions - Application for ${encodeURIComponent(
                    selectedCandidate.roleApplied
                  )}`}
                  className="px-2.5 py-1 rounded text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5"
                >
                  <Mail className="w-3 h-3 text-slate-500" />
                  Email
                </a>
                {selectedCandidate.phone && selectedCandidate.phone !== 'N/A' && (
                  <a
                    href={`tel:${selectedCandidate.phone}`}
                    className="px-2.5 py-1 rounded text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5"
                  >
                    <Phone className="w-3 h-3 text-slate-500" />
                    Call
                  </a>
                )}
              </div>
            </div>

            {/* Candidate Metadata Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="p-2.5 bg-slate-50/70 rounded-md">
                <span className="text-slate-400 uppercase tracking-wider block">Email</span>
                <span className="font-mono text-slate-800 break-all">{selectedCandidate.email}</span>
              </div>
              <div className="p-2.5 bg-slate-50/70 rounded-md">
                <span className="text-slate-400 uppercase tracking-wider block">Phone</span>
                <span className="font-mono text-slate-800">{selectedCandidate.phone || 'N/A'}</span>
              </div>
              <div className="p-2.5 bg-slate-50/70 rounded-md">
                <span className="text-slate-400 uppercase tracking-wider block">Location</span>
                <span className="text-slate-800">{selectedCandidate.location}</span>
              </div>
              <div className="p-2.5 bg-slate-50/70 rounded-md">
                <span className="text-slate-400 uppercase tracking-wider block">Experience</span>
                <span className="font-mono text-slate-800">
                  {selectedCandidate.experienceYrs ? `${selectedCandidate.experienceYrs} Years` : 'Unspecified'}
                </span>
              </div>
              <div className="p-2.5 bg-slate-50/70 rounded-md">
                <span className="text-slate-400 uppercase tracking-wider block">LinkedIn</span>
                {selectedCandidate.linkedinUrl ? (
                  <a
                    href={selectedCandidate.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#22A9A2] hover:underline inline-flex items-center gap-1 truncate"
                  >
                    <span>Profile</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-slate-400">Not provided</span>
                )}
              </div>
              <div className="p-2.5 bg-slate-50/70 rounded-md">
                <span className="text-slate-400 uppercase tracking-wider block">Submission Date</span>
                <span className="font-mono text-slate-800">
                  {new Date(selectedCandidate.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>

            {/* Resume Document Box */}
            <div className="p-3 rounded-lg border border-slate-200 bg-slate-50/50 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded bg-teal-50 border border-teal-200 flex items-center justify-center text-[#22A9A2]">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-900">Curriculum Vitae / Resume</h4>
                  <p className="text-slate-500">
                    {selectedCandidate.resumeUrl
                      ? 'Stored in secure file repository'
                      : 'No file uploaded'}
                  </p>
                </div>
              </div>

              {selectedCandidate.resumeUrl && (
                <a
                  href={selectedCandidate.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-md text-xs font-medium text-white bg-[#22A9A2] hover:bg-[#1b8c86] inline-flex items-center gap-1.5 transition-colors shadow-2xs"
                >
                  <Download className="w-3 h-3" />
                  <span>Download CV</span>
                </a>
              )}
            </div>

            {/* Candidate Cover Note */}
            <div>
              <span className="text-xs font-semibold text-slate-800 block mb-1">
                Candidate Summary & Cover Note
              </span>
              <div className="p-2.5 rounded-md border border-slate-200 bg-white text-xs text-slate-700 leading-relaxed font-sans max-h-32 overflow-y-auto">
                {selectedCandidate.summary || 'No cover note was submitted with this application.'}
              </div>
            </div>

            {/* Recruiter Review Notes */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">
                  Recruiter Internal Notes
                </span>
                {notesSuccess && (
                  <span className="text-xs text-emerald-600 font-medium flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Saved
                  </span>
                )}
              </div>
              <textarea
                rows={2}
                value={candidateNotes}
                onChange={(e) => setCandidateNotes(e.target.value)}
                placeholder="Log interview feedback, technical assessment scores, salary expectations, or notice period…"
                className="w-full p-2 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white placeholder:text-slate-400"
              />
              <div className="flex justify-end">
                <button
                  onClick={handleSaveNotes}
                  disabled={savingNotes}
                  className="px-3 py-1 rounded-md text-xs font-medium text-white bg-slate-800 hover:bg-slate-900 transition-colors disabled:opacity-50"
                >
                  {savingNotes ? 'Saving…' : 'Save Notes'}
                </button>
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => handleDeleteApplication(selectedCandidate.id)}
                className="text-xs font-medium text-red-600 hover:text-red-700 inline-flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Archive Application
              </button>

              <button
                onClick={() => setSelectedCandidate(null)}
                className="px-3 py-1 rounded-md text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* NEW JOB OPENING MODAL */}
      {isJobModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-xl w-full p-5 shadow-2xl border border-slate-200/80 space-y-3 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
              <div>
                <h3 className="font-semibold text-slate-900 text-sm">Create New Job Requisition</h3>
                <p className="text-xs text-slate-500">Publish open positions to the public careers portal</p>
              </div>
              <button
                onClick={() => setIsJobModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateJob} className="space-y-2.5 text-xs">
              <div>
                <label className="block font-medium text-slate-700 mb-1">Role Title *</label>
                <input
                  type="text"
                  required
                  value={newJobTitle}
                  onChange={(e) => setNewJobTitle(e.target.value)}
                  placeholder="e.g. Senior SAP BTP Cloud Architect"
                  className="w-full px-2.5 py-1.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] bg-white text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Department</label>
                  <select
                    value={newJobDept}
                    onChange={(e) => setNewJobDept(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] bg-white text-slate-900"
                  >
                    {DEPARTMENTS.filter((d) => d !== 'All Departments').map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Primary Location</label>
                  <select
                    value={newJobLoc}
                    onChange={(e) => setNewJobLoc(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] bg-white text-slate-900"
                  >
                    {LOCATIONS.filter((l) => l !== 'All Locations').map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Work Type</label>
                  <select
                    value={newJobType}
                    onChange={(e) => setNewJobType(e.target.value as any)}
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] bg-white text-slate-900"
                  >
                    <option value="Hybrid">Hybrid</option>
                    <option value="Remote">Remote</option>
                    <option value="On-site">On-site</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Seniority Level</label>
                  <select
                    value={newJobExp}
                    onChange={(e) => setNewJobExp(e.target.value as any)}
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] bg-white text-slate-900"
                  >
                    <option value="Mid-Senior">Mid-Senior</option>
                    <option value="Senior Lead">Senior Lead</option>
                    <option value="Principal Architect">Principal Architect</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-medium text-slate-700 mb-1">Overview</label>
                <textarea
                  rows={2}
                  value={newJobOverview}
                  onChange={(e) => setNewJobOverview(e.target.value)}
                  placeholder="Summary of responsibilities and technical mission…"
                  className="w-full px-2.5 py-1.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] bg-white text-slate-900"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700 mb-1">
                  Responsibilities (one per line)
                </label>
                <textarea
                  rows={2}
                  value={newJobResp}
                  onChange={(e) => setNewJobResp(e.target.value)}
                  placeholder="Architect decoupled extensions on SAP BTP&#10;Lead client steering committee sessions"
                  className="w-full px-2.5 py-1.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] bg-white text-slate-900"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700 mb-1">
                  Requirements (one per line)
                </label>
                <textarea
                  rows={2}
                  value={newJobReqs}
                  onChange={(e) => setNewJobReqs(e.target.value)}
                  placeholder="7+ years enterprise SAP architecture experience&#10;Valid work rights in target location"
                  className="w-full px-2.5 py-1.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] bg-white text-slate-900"
                />
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsJobModalOpen(false)}
                  className="px-3 py-1 rounded-md text-slate-600 hover:bg-slate-100 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingJob}
                  className="px-3.5 py-1 rounded-md font-medium text-white bg-[#22A9A2] hover:bg-[#1b8c86] disabled:opacity-50 shadow-2xs"
                >
                  {savingJob ? 'Publishing…' : 'Publish Opening'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
