'use client';

import React, { useEffect, useState } from 'react';
import {
  Layers,
  Plus,
  Search,
  Edit2,
  Trash2,
  AlertTriangle,
  X,
} from 'lucide-react';

interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  familyId: string | null;
  shortDescription: string;
  category: string | null;
  status: 'PUBLISHED' | 'DRAFT' | 'ARCHIVED';
  technologies: string[];
}

export default function AdminServicesPage() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Form fields
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [familyId, setFamilyId] = useState('core-erp');
  const [shortDescription, setShortDescription] = useState('');
  const [category, setCategory] = useState('');
  const [technologies, setTechnologies] = useState('');
  const [status, setStatus] = useState<'PUBLISHED' | 'DRAFT' | 'ARCHIVED'>('PUBLISHED');

  const fetchServices = async () => {
    try {
      const res = await fetch('/api/admin/services');
      if (res.ok) {
        const data = await res.json();
        setServices(data);
      }
    } catch (err) {
      console.error('Failed to load services:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const openCreateModal = () => {
    setSelectedService(null);
    setTitle('');
    setSlug('');
    setFamilyId('core-erp');
    setShortDescription('');
    setCategory('');
    setTechnologies('');
    setStatus('PUBLISHED');
    setIsModalOpen(true);
  };

  const openEditModal = (svc: ServiceItem) => {
    setSelectedService(svc);
    setTitle(svc.title);
    setSlug(svc.slug);
    setFamilyId(svc.familyId || 'core-erp');
    setShortDescription(svc.shortDescription || '');
    setCategory(svc.category || '');
    setTechnologies(Array.isArray(svc.technologies) ? svc.technologies.join(', ') : '');
    setStatus(svc.status || 'PUBLISHED');
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const generatedSlug = slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

    const payload = {
      title,
      slug: generatedSlug,
      familyId,
      shortDescription,
      category,
      technologies: technologies.split(',').map((t) => t.trim()).filter(Boolean),
      status,
    };

    try {
      const url = selectedService
        ? `/api/admin/services/${selectedService.id}`
        : '/api/admin/services';
      const method = selectedService ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setIsModalOpen(false);
        fetchServices();
      }
    } catch (err) {
      console.error('Error saving service:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      const res = await fetch(`/api/admin/services/${deleteId}`, { method: 'DELETE' });
      if (res.ok) {
        setServices((prev) => prev.filter((s) => s.id !== deleteId));
        setDeleteId(null);
      }
    } catch (err) {
      console.error('Failed to delete service:', err);
    }
  };

  const filtered = services.filter((s) =>
    s.title.toLowerCase().includes(search.toLowerCase()) ||
    (s.familyId && s.familyId.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-4">
      {/* Stripe-style Compact Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200/80">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-slate-900">
            Services & Capabilities
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage enterprise consulting practices, capability families, and SAP/Oracle solution lines.
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-xs font-medium text-white bg-[#22A9A2] hover:bg-[#1b8c86] transition-colors shadow-2xs"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Capability</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-2.5 rounded-lg border border-slate-200/80 shadow-2xs flex items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Search services or capabilities…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-2.5 py-1 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] bg-slate-50/50 focus:bg-white text-slate-900 placeholder:text-slate-400 transition-colors"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
        </div>
        <span className="text-xs text-slate-500 font-mono">
          Total Services: <strong className="text-slate-800 font-mono">{services.length}</strong>
        </span>
      </div>

      {/* Stripe-style High-Density Data Table */}
      <div className="bg-white rounded-lg border border-slate-200/80 shadow-2xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-xs text-slate-500">
            <div className="w-6 h-6 border-2 border-[#22A9A2] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            Loading services…
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-400">
            No capabilities found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/70 border-b border-slate-200/80 text-slate-500 font-semibold uppercase tracking-wider text-xs">
                <tr>
                  <th className="py-2 px-3.5">Service Offering</th>
                  <th className="py-2 px-3.5">Capability Family</th>
                  <th className="py-2 px-3.5">Technologies</th>
                  <th className="py-2 px-3.5">Status</th>
                  <th className="py-2 px-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filtered.map((svc) => (
                  <tr key={svc.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-2.5 px-3.5 min-w-[240px]">
                      <div>
                        <span className="font-medium text-slate-900 block">{svc.title}</span>
                        <p className="text-slate-400 line-clamp-1 mt-0.5">{svc.shortDescription}</p>
                      </div>
                    </td>
                    <td className="py-2.5 px-3.5 whitespace-nowrap">
                      <span className="inline-block px-1.5 py-0.5 rounded text-xs font-medium bg-teal-50 text-teal-800 border border-teal-200/60 uppercase">
                        {svc.familyId || 'General'}
                      </span>
                    </td>
                    <td className="py-2.5 px-3.5">
                      <div className="flex flex-wrap gap-1 max-w-[200px]">
                        {svc.technologies?.slice(0, 3).map((t, idx) => (
                          <span key={idx} className="text-xs bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded border border-slate-200/60">
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-2.5 px-3.5 whitespace-nowrap">
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-mono font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                        {svc.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3.5 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => openEditModal(svc)}
                          className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded transition-colors"
                          title="Edit Capability"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeleteId(svc.id)}
                          className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                          title="Delete Capability"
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

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-lg w-full p-4 shadow-xl border border-slate-200/80">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
              <h3 className="font-semibold text-slate-900 text-xs">
                {selectedService ? 'Edit Capability' : 'New Capability'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-3 mt-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Service Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. SAP S/4HANA Cloud Transformation"
                  className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Capability Family</label>
                <select
                  value={familyId}
                  onChange={(e) => setFamilyId(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
                >
                  <option value="core-erp">Core ERP & Clean Core</option>
                  <option value="customer-experience">Customer Experience (CX)</option>
                  <option value="people-workforce">People & Workforce (HXM)</option>
                  <option value="data-ai">Data, BTP & Applied AI</option>
                  <option value="oracle-services">Oracle & PeopleSoft</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Short Description</label>
                <textarea
                  rows={3}
                  required
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="Executive summary of capability value proposition…"
                  className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Technologies (Comma separated)</label>
                <input
                  type="text"
                  value={technologies}
                  onChange={(e) => setTechnologies(e.target.value)}
                  placeholder="SAP S/4HANA, BTP, Joule, CDS Views, Fiori"
                  className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2.5 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-2.5 py-1 rounded-md border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-3 py-1 rounded-md bg-[#22A9A2] hover:bg-[#1b8c86] text-xs font-medium text-white shadow-2xs disabled:opacity-50"
                >
                  {saving ? 'Saving…' : 'Save Capability'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-sm w-full p-4 shadow-xl border border-slate-200/80 space-y-3">
            <div className="flex items-center gap-2.5 text-red-600">
              <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-4 h-4 text-red-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 text-xs">Delete Capability?</h3>
                <p className="text-xs text-slate-500">This action cannot be undone.</p>
              </div>
            </div>
            <p className="text-xs text-slate-600">
              Are you sure you want to remove this service capability from the catalog?
            </p>
            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setDeleteId(null)}
                className="px-2.5 py-1 rounded-md border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="px-2.5 py-1 rounded-md bg-red-600 hover:bg-red-700 text-xs font-medium text-white shadow-2xs"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
