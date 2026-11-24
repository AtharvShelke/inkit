'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Inbox,
  Search,
  Download,
  Eye,
  X,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';

export default function AdminLeadsPage() {
  const [activeTab, setActiveTab] = useState<'inquiries' | 'consultations' | 'applications' | 'subscribers'>('inquiries');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const [inquiries, setInquiries] = useState<any[]>([]);
  const [consultations, setConsultations] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [subscribers, setSubscribers] = useState<any[]>([]);
  const [counts, setCounts] = useState({ inquiries: 0, consultations: 0, applications: 0, subscribers: 0 });

  const [selectedLead, setSelectedLead] = useState<any | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchLeads = async () => {
    try {
      const res = await fetch(`/api/admin/leads?type=${activeTab}&search=${encodeURIComponent(search)}`);
      if (res.ok) {
        const data = await res.json();
        setInquiries(data.inquiries || []);
        setConsultations(data.consultations || []);
        setApplications(data.applications || []);
        setSubscribers(data.subscribers || []);
        if (data.counts) setCounts(data.counts);
      }
    } catch (err) {
      console.error('Failed to load leads:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, [activeTab, search]);

  const handleStatusChange = async (type: string, id: string, newStatus: string) => {
    setUpdatingId(id);
    try {
      const res = await fetch('/api/admin/leads', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, id, status: newStatus }),
      });
      if (res.ok) {
        fetchLeads();
        if (selectedLead && selectedLead.id === id) {
          setSelectedLead({ ...selectedLead, status: newStatus });
        }
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    } finally {
      setUpdatingId(null);
    }
  };

  const exportCSV = () => {
    let rows: any[] = [];
    if (activeTab === 'inquiries') rows = inquiries;
    else if (activeTab === 'consultations') rows = consultations;
    else if (activeTab === 'applications') rows = applications;
    else rows = subscribers;

    if (rows.length === 0) return;

    const headers = Object.keys(rows[0]).join(',');
    const csvContent = 'data:text/csv;charset=utf-8,' +
      [headers, ...rows.map((r) => Object.values(r).map((v) => `"${String(v || '').replace(/"/g, '""')}"`).join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `inkit-${activeTab}-${new Date().toISOString().slice(0, 10)}.csv`);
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
            Leads & Inquiries
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage prospective client inquiries, architecture consultation bookings, and candidate submissions.
          </p>
        </div>
        <button
          onClick={exportCSV}
          className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md text-xs font-medium text-slate-700 bg-white border border-slate-200/80 hover:bg-slate-50 transition-colors shadow-2xs"
        >
          <Download className="w-3.5 h-3.5 text-slate-400" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Stripe-style Tab Switcher */}
      <div className="flex items-center gap-1 border-b border-slate-200/80 pb-px overflow-x-auto">
        {[
          { key: 'inquiries', label: 'Contact Inquiries', count: counts.inquiries },
          { key: 'consultations', label: 'Consultations', count: counts.consultations },
          { key: 'applications', label: 'Career Submissions', count: counts.applications },
          { key: 'subscribers', label: 'Subscribers', count: counts.subscribers },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`pb-2 px-3 text-xs font-medium border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === tab.key
                ? 'border-[#22A9A2] text-slate-900 font-semibold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <span>{tab.label}</span>
            <span className="font-mono text-xs px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-600">
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-2.5 rounded-lg border border-slate-200/80 shadow-2xs flex items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Search leads by name, email, or company…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-2.5 py-1 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] bg-slate-50/50 focus:bg-white text-slate-900 placeholder:text-slate-400 transition-colors"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
        </div>
      </div>

      {/* Leads Table */}
      <div className="bg-white rounded-lg border border-slate-200/80 shadow-2xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-xs text-slate-500">
            <div className="w-6 h-6 border-2 border-[#22A9A2] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            Loading submissions…
          </div>
        ) : (
          <div className="overflow-x-auto">
            {activeTab === 'inquiries' && (
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/70 border-b border-slate-200/80 text-slate-500 font-semibold uppercase tracking-wider text-xs">
                  <tr>
                    <th className="py-2 px-3.5">Contact</th>
                    <th className="py-2 px-3.5">Company</th>
                    <th className="py-2 px-3.5">Interest Area</th>
                    <th className="py-2 px-3.5">Date</th>
                    <th className="py-2 px-3.5">Status</th>
                    <th className="py-2 px-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {inquiries.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-400">No contact inquiries found.</td>
                    </tr>
                  ) : (
                    inquiries.map((inq) => (
                      <tr key={inq.id} className="hover:bg-slate-50/60 transition-colors">
                        <td className="py-2.5 px-3.5">
                          <span className="font-medium text-slate-900 block">{inq.name}</span>
                          <span className="font-mono text-slate-400">{inq.email}</span>
                        </td>
                        <td className="py-2.5 px-3.5 text-slate-600">{inq.company || '—'}</td>
                        <td className="py-2.5 px-3.5">
                          <span className="inline-block px-1.5 py-0.5 rounded text-xs font-medium bg-teal-50 text-teal-800 border border-teal-200/60">
                            {inq.serviceOfInterest || 'General Advisory'}
                          </span>
                        </td>
                        <td className="py-2.5 px-3.5 text-slate-500 font-mono whitespace-nowrap">
                          {new Date(inq.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-2.5 px-3.5 whitespace-nowrap">
                          <select
                            value={inq.status}
                            disabled={updatingId === inq.id}
                            onChange={(e) => handleStatusChange('inquiry', inq.id, e.target.value)}
                            className="text-xs font-medium rounded px-2 py-1 border border-slate-200 bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#22A9A2]"
                          >
                            <option value="NEW">NEW</option>
                            <option value="CONTACTED">CONTACTED</option>
                            <option value="QUALIFIED">QUALIFIED</option>
                            <option value="CLOSED">CLOSED</option>
                          </select>
                        </td>
                        <td className="py-2.5 px-3.5 whitespace-nowrap text-right">
                          <button
                            onClick={() => setSelectedLead({ ...inq, leadType: 'Contact Inquiry' })}
                            className="p-1 text-slate-400 hover:text-[#22A9A2] hover:bg-slate-100 rounded transition-colors"
                            title="View Full Inquiry"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}

            {activeTab === 'consultations' && (
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/70 border-b border-slate-200/80 text-slate-500 font-semibold uppercase tracking-wider text-xs">
                  <tr>
                    <th className="py-2 px-3.5">Executive</th>
                    <th className="py-2 px-3.5">Company & Role</th>
                    <th className="py-2 px-3.5">Solution Area</th>
                    <th className="py-2 px-3.5">Preferred Window</th>
                    <th className="py-2 px-3.5">Status</th>
                    <th className="py-2 px-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {consultations.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-400">No consultation bookings found.</td>
                    </tr>
                  ) : (
                    consultations.map((cons) => (
                      <tr key={cons.id} className="hover:bg-slate-50/60 transition-colors">
                        <td className="py-2.5 px-3.5">
                          <span className="font-medium text-slate-900 block">{cons.name}</span>
                          <span className="font-mono text-slate-400">{cons.email}</span>
                        </td>
                        <td className="py-2.5 px-3.5">
                          <span className="font-medium text-slate-800 block">{cons.company}</span>
                          <span className="text-slate-400">{cons.jobTitle || 'Executive'}</span>
                        </td>
                        <td className="py-2.5 px-3.5">
                          <span className="inline-block px-1.5 py-0.5 rounded text-xs font-medium bg-teal-50 text-teal-800 border border-teal-200/60">
                            {cons.solutionArea}
                          </span>
                        </td>
                        <td className="py-2.5 px-3.5 text-slate-500 font-mono whitespace-nowrap">
                          {cons.preferredDate || new Date(cons.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-2.5 px-3.5 whitespace-nowrap">
                          <select
                            value={cons.status}
                            disabled={updatingId === cons.id}
                            onChange={(e) => handleStatusChange('consultation', cons.id, e.target.value)}
                            className="text-xs font-medium rounded px-2 py-1 border border-slate-200 bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#22A9A2]"
                          >
                            <option value="CONFIRMED">CONFIRMED</option>
                            <option value="SCHEDULED">SCHEDULED</option>
                            <option value="COMPLETED">COMPLETED</option>
                            <option value="CANCELLED">CANCELLED</option>
                          </select>
                        </td>
                        <td className="py-2.5 px-3.5 whitespace-nowrap text-right">
                          <button
                            onClick={() => setSelectedLead({ ...cons, leadType: 'Consultation Booking' })}
                            className="p-1 text-slate-400 hover:text-[#22A9A2] hover:bg-slate-100 rounded transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}

            {activeTab === 'applications' && (
              <div>
                <div className="p-2.5 bg-teal-50/70 border-b border-teal-100 flex items-center justify-between text-xs text-teal-900">
                  <span>Manage the full recruitment pipeline, candidate dossiers, and job requisitions in the dedicated control center.</span>
                  <Link
                    href="/admin/careers"
                    className="font-medium text-[#22A9A2] hover:text-[#1b8c86] inline-flex items-center gap-1"
                  >
                    Open Recruitment Controls <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50/70 border-b border-slate-200/80 text-slate-500 font-semibold uppercase tracking-wider text-xs">
                    <tr>
                      <th className="py-2 px-3.5">Candidate</th>
                      <th className="py-2 px-3.5">Role Applied</th>
                      <th className="py-2 px-3.5">Location</th>
                      <th className="py-2 px-3.5">Experience</th>
                      <th className="py-2 px-3.5">Resume</th>
                      <th className="py-2 px-3.5">Status</th>
                      <th className="py-2 px-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {applications.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-slate-400">No applications received yet.</td>
                      </tr>
                    ) : (
                      applications.map((app) => (
                        <tr key={app.id} className="hover:bg-slate-50/60 transition-colors">
                          <td className="py-2.5 px-3.5">
                            <span className="font-medium text-slate-900 block">{app.fullName}</span>
                            <span className="font-mono text-slate-400">{app.email}</span>
                          </td>
                          <td className="py-2.5 px-3.5 font-medium text-slate-800">{app.roleApplied}</td>
                          <td className="py-2.5 px-3.5 text-slate-600">{app.location}</td>
                          <td className="py-2.5 px-3.5 font-mono text-slate-600">{app.experienceYrs ? `${app.experienceYrs} yrs` : '—'}</td>
                          <td className="py-2.5 px-3.5">
                            {app.resumeUrl ? (
                              <a
                                href={app.resumeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium text-[#22A9A2] hover:underline inline-flex items-center gap-1"
                              >
                                View CV <ExternalLink className="w-3 h-3" />
                              </a>
                            ) : (
                              <span className="text-slate-400">None</span>
                            )}
                          </td>
                          <td className="py-2.5 px-3.5">
                            <span className="font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                              {app.status}
                            </span>
                          </td>
                          <td className="py-2.5 px-3.5 text-right">
                            <Link
                              href="/admin/careers"
                              className="text-xs text-[#22A9A2] font-medium hover:underline"
                            >
                              Manage →
                            </Link>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'subscribers' && (
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/70 border-b border-slate-200/80 text-slate-500 font-semibold uppercase tracking-wider text-xs">
                  <tr>
                    <th className="py-2 px-3.5">Email Address</th>
                    <th className="py-2 px-3.5">Source</th>
                    <th className="py-2 px-3.5">Subscription Date</th>
                    <th className="py-2 px-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {subscribers.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-slate-400">No newsletter subscribers yet.</td>
                    </tr>
                  ) : (
                    subscribers.map((sub) => (
                      <tr key={sub.id} className="hover:bg-slate-50/60 transition-colors">
                        <td className="py-2.5 px-3.5 font-mono text-slate-900">{sub.email}</td>
                        <td className="py-2.5 px-3.5 text-slate-600">{sub.source}</td>
                        <td className="py-2.5 px-3.5 text-slate-500 font-mono">{new Date(sub.createdAt).toLocaleDateString()}</td>
                        <td className="py-2.5 px-3.5">
                          <span className="px-1.5 py-0.5 rounded font-mono bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                            Active
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-lg w-full p-4 shadow-xl border border-slate-200/80 space-y-3">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
              <div>
                <span className="font-semibold text-[#22A9A2] uppercase tracking-wider block text-xs">
                  {selectedLead.leadType}
                </span>
                <h3 className="font-semibold text-slate-900 text-sm mt-0.5">{selectedLead.name}</h3>
              </div>
              <button onClick={() => setSelectedLead(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="grid grid-cols-2 gap-2 p-2.5 bg-slate-50 rounded-md border border-slate-100">
                <div>
                  <span className="text-slate-400 block">Email</span>
                  <span className="font-mono font-medium text-slate-800">{selectedLead.email}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Company</span>
                  <span className="font-medium text-slate-800">{selectedLead.company || 'Not specified'}</span>
                </div>
                {selectedLead.phone && (
                  <div>
                    <span className="text-slate-400 block">Phone</span>
                    <span className="font-mono font-medium text-slate-800">{selectedLead.phone}</span>
                  </div>
                )}
                <div>
                  <span className="text-slate-400 block">Submission Date</span>
                  <span className="font-mono text-slate-800">
                    {new Date(selectedLead.createdAt).toLocaleString()}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-slate-400 block mb-1">Message / Inquiry Details</span>
                <div className="p-2.5 border border-slate-200 rounded-md bg-white text-slate-800 leading-relaxed font-sans max-h-48 overflow-y-auto">
                  {selectedLead.message || selectedLead.notes || 'No custom notes provided.'}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end pt-2 border-t border-slate-100">
              <button
                onClick={() => setSelectedLead(null)}
                className="px-3 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-xs font-medium text-slate-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
