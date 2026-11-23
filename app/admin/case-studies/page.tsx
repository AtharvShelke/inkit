'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Briefcase,
  Plus,
  Search,
  Filter,
  Edit2,
  Trash2,
  ExternalLink,
  FileDown,
  AlertTriangle,
} from 'lucide-react';

interface CaseStudy {
  id: string;
  title: string;
  slug: string;
  client: string | null;
  category: string | null;
  industry: string | null;
  status: 'PUBLISHED' | 'DRAFT' | 'ARCHIVED';
  pdfUrl: string | null;
  thumbnailImage: string | null;
}

export default function AdminCaseStudiesPage() {
  const [studies, setStudies] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchStudies = async () => {
    try {
      const res = await fetch(`/api/admin/case-studies?search=${encodeURIComponent(search)}`);
      if (res.ok) {
        const data = await res.json();
        setStudies(data);
      }
    } catch (err) {
      console.error('Failed to load case studies:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudies();
  }, [search]);

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/case-studies/${deleteId}`, { method: 'DELETE' });
      if (res.ok) {
        setStudies((prev) => prev.filter((s) => s.id !== deleteId));
        setDeleteId(null);
      }
    } catch (err) {
      console.error('Failed to delete case study:', err);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Case Studies</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Manage enterprise client delivery stories, SAP architectures, and measurable ROI benchmarks
          </p>
        </div>
        <Link
          href="/admin/case-studies/new"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-[#22A9A2] hover:bg-[#1b8c86] transition-colors shadow-xs"
        >
          <Plus className="w-4 h-4" />
          Add Case Study
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="Search projects by client or solution..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] bg-white text-slate-900 placeholder:text-slate-400"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-2" />
        </div>
        <span className="text-xs text-slate-500 font-medium">
          Total: <strong className="text-slate-800">{studies.length}</strong>
        </span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-xs text-slate-500">
            <div className="w-6 h-6 border-2 border-[#22A9A2] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            Loading case studies...
          </div>
        ) : studies.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-400">
            No case studies found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/70 border-b border-slate-200 text-slate-600 font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Project</th>
                  <th className="py-3 px-4">Client / Industry</th>
                  <th className="py-3 px-4">Domain Category</th>
                  <th className="py-3 px-4">PDF Deck</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {studies.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4 min-w-[260px]">
                      <div className="flex items-center gap-3">
                        {item.thumbnailImage ? (
                          <img
                            src={item.thumbnailImage}
                            alt=""
                            className="w-10 h-10 rounded-md object-cover border border-slate-100 shrink-0"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-md bg-slate-100 text-slate-400 flex items-center justify-center shrink-0">
                            <Briefcase className="w-4 h-4" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <Link
                            href={`/admin/case-studies/${item.id}`}
                            className="font-semibold text-slate-900 hover:text-teal-700 line-clamp-1 text-xs"
                          >
                            {item.title}
                          </Link>
                          <span className="text-[11px] text-slate-400 font-mono block">/{item.slug}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="font-semibold text-slate-800 block">{item.client || 'Enterprise'}</span>
                      <span className="text-[10px] text-slate-400">{item.industry || 'Technology'}</span>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-600 capitalize">
                        {item.category?.replace('-', ' ') || 'General'}
                      </span>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      {item.pdfUrl ? (
                        <a
                          href={item.pdfUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] text-teal-600 hover:text-teal-700 font-medium"
                        >
                          <FileDown className="w-3.5 h-3.5" /> PDF
                        </a>
                      ) : (
                        <span className="text-slate-300 text-[11px]">None</span>
                      )}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/case-study/${item.slug}`}
                          target="_blank"
                          title="View Live Page"
                          className="p-1 text-slate-400 hover:text-teal-700 hover:bg-slate-100 rounded"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          href={`/admin/case-studies/${item.id}`}
                          title="Edit Case Study"
                          className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          onClick={() => setDeleteId(item.id)}
                          title="Delete Case Study"
                          className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-sm w-full p-5 shadow-xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-3 text-red-600">
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Delete Case Study?</h3>
                <p className="text-xs text-slate-500">This action cannot be undone.</p>
              </div>
            </div>
            <p className="text-xs text-slate-600">
              Are you sure you want to permanently remove this case study and its project highlights?
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteId(null)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-xs font-semibold text-white shadow-xs disabled:opacity-50"
              >
                {deleting ? 'Deleting...' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
