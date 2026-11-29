'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Edit3,
  Layers,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { CAPABILITY_FAMILIES } from '@/data/capabilityFamilies';

interface ArchitectureModule {
  title: string;
  description: string;
  highlights?: string[];
}

interface ServiceFaqItem {
  question: string;
  answer: string;
}

interface AdminService {
  id: string;
  title: string;
  slug: string;
  familyId: string | null;
  tagline: string | null;
  vendor: string | null;
  shortDescription: string;
  fullDescription: string | null;
  category: string | null;
  technologies: string[];
  benefits: string[];
  features: string[];
  businessProblems: string[];
  targetIndustries: string[];
  integrationPillars: string[];
  architectureModules: ArchitectureModule[] | null;
  faqs: ServiceFaqItem[] | null;
  relatedCaseStudySlugs: string[];
  relatedPackageSlugs: string[];
  seoTitle: string | null;
  seoDescription: string | null;
  status: 'PUBLISHED' | 'DRAFT' | 'ARCHIVED';
  displayOrder: number;
}

interface FormState {
  title: string;
  slug: string;
  familyId: string;
  tagline: string;
  vendor: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  technologiesText: string;
  featuresText: string;
  benefitsText: string;
  businessProblemsText: string;
  targetIndustriesText: string;
  integrationPillarsText: string;
  relatedCaseStudySlugsText: string;
  relatedPackageSlugsText: string;
  seoTitle: string;
  seoDescription: string;
  status: 'PUBLISHED' | 'DRAFT' | 'ARCHIVED';
  architectureModules: ArchitectureModule[];
  faqs: ServiceFaqItem[];
}

const EMPTY_FORM: FormState = {
  title: '',
  slug: '',
  familyId: 'core-erp',
  tagline: '',
  vendor: 'SAP Ecosystem',
  category: '',
  shortDescription: '',
  fullDescription: '',
  technologiesText: '',
  featuresText: '',
  benefitsText: '',
  businessProblemsText: '',
  targetIndustriesText: '',
  integrationPillarsText: '',
  relatedCaseStudySlugsText: '',
  relatedPackageSlugsText: '',
  seoTitle: '',
  seoDescription: '',
  status: 'PUBLISHED',
  architectureModules: [],
  faqs: [],
};

function splitLines(raw: string): string[] {
  return raw
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

function splitComma(raw: string): string[] {
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function AdminServicesPage() {
  const [services, setServices] = useState<AdminService[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [familyFilter, setFamilyFilter] = useState('ALL');
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'core' | 'capabilities' | 'architecture' | 'seo'>('core');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);

  const loadServices = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/services');
      if (res.ok) {
        const data = await res.json();
        setServices(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error('Failed to fetch services:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch('/api/admin/services')
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (active) setServices(Array.isArray(data) ? data : []);
      })
      .catch((err) => console.error('Failed to fetch services:', err))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredServices = useMemo(() => {
    return services.filter((s) => {
      const matchesFamily = familyFilter === 'ALL' || s.familyId === familyFilter;
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.slug.toLowerCase().includes(q) ||
        (s.vendor || '').toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q);
      return matchesFamily && matchesQuery;
    });
  }, [services, search, familyFilter]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setActiveTab('core');
    setModalOpen(true);
  };

  const openEditModal = (s: AdminService) => {
    setEditingId(s.id);
    setForm({
      title: s.title || '',
      slug: s.slug || '',
      familyId: s.familyId || 'core-erp',
      tagline: s.tagline || '',
      vendor: s.vendor || 'SAP Ecosystem',
      category: s.category || '',
      shortDescription: s.shortDescription || '',
      fullDescription: s.fullDescription || '',
      technologiesText: (s.technologies || []).join(', '),
      featuresText: (s.features || []).join('\n'),
      benefitsText: (s.benefits || []).join('\n'),
      businessProblemsText: (s.businessProblems || []).join('\n'),
      targetIndustriesText: (s.targetIndustries || []).join(', '),
      integrationPillarsText: (s.integrationPillars || []).join(', '),
      relatedCaseStudySlugsText: (s.relatedCaseStudySlugs || []).join(', '),
      relatedPackageSlugsText: (s.relatedPackageSlugs || []).join(', '),
      seoTitle: s.seoTitle || '',
      seoDescription: s.seoDescription || '',
      status: s.status || 'PUBLISHED',
      architectureModules: Array.isArray(s.architectureModules) ? s.architectureModules : [],
      faqs: Array.isArray(s.faqs) ? s.faqs : [],
    });
    setActiveTab('core');
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    const payload = {
      title: form.title,
      slug: form.slug || form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      familyId: form.familyId,
      tagline: form.tagline || null,
      vendor: form.vendor || null,
      category: form.category || null,
      shortDescription: form.shortDescription,
      fullDescription: form.fullDescription || null,
      technologies: splitComma(form.technologiesText),
      features: splitLines(form.featuresText),
      benefits: splitLines(form.benefitsText),
      businessProblems: splitLines(form.businessProblemsText),
      targetIndustries: splitComma(form.targetIndustriesText),
      integrationPillars: splitComma(form.integrationPillarsText),
      relatedCaseStudySlugs: splitComma(form.relatedCaseStudySlugsText),
      relatedPackageSlugs: splitComma(form.relatedPackageSlugsText),
      architectureModules: form.architectureModules.filter((m) => m.title.trim() || m.description.trim()),
      faqs: form.faqs.filter((f) => f.question.trim() || f.answer.trim()),
      seoTitle: form.seoTitle || null,
      seoDescription: form.seoDescription || null,
      status: form.status,
    };

    try {
      const endpoint = editingId ? `/api/admin/services/${editingId}` : '/api/admin/services';
      const method = editingId ? 'PUT' : 'POST';
      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Failed to save service');
      }

      setModalOpen(false);
      setFeedback(editingId ? 'Service updated and synced to catalog.' : 'New service created in catalog.');
      await loadServices();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (s: AdminService) => {
    const nextStatus = s.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';
    try {
      const res = await fetch(`/api/admin/services/${s.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: s.title,
          slug: s.slug,
          familyId: s.familyId,
          tagline: s.tagline,
          vendor: s.vendor,
          shortDescription: s.shortDescription,
          fullDescription: s.fullDescription,
          category: s.category,
          technologies: s.technologies,
          benefits: s.benefits,
          features: s.features,
          businessProblems: s.businessProblems,
          targetIndustries: s.targetIndustries,
          integrationPillars: s.integrationPillars,
          architectureModules: s.architectureModules,
          faqs: s.faqs,
          relatedCaseStudySlugs: s.relatedCaseStudySlugs,
          relatedPackageSlugs: s.relatedPackageSlugs,
          seoTitle: s.seoTitle,
          seoDescription: s.seoDescription,
          status: nextStatus,
        }),
      });
      if (res.ok) {
        await loadServices();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this service item permanently?')) return;
    try {
      const res = await fetch(`/api/admin/services/${id}`, { method: 'DELETE' });
      if (res.ok) {
        await loadServices();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-[#0D9488]" />
            Services &amp; Capabilities CMS
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Manage published SAP, PeopleSoft, Microsoft, and BTP service pages, architecture modules, and FAQs.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Service
        </button>
      </div>

      {feedback && (
        <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            {feedback}
          </span>
          <button onClick={() => setFeedback(null)} className="text-emerald-700 hover:text-emerald-900">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Search & Family Filter */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by service title, slug, or vendor..."
            className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30"
          />
        </div>

        <select
          value={familyFilter}
          onChange={(e) => setFamilyFilter(e.target.value)}
          className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700"
        >
          <option value="ALL">All Capability Families</option>
          {CAPABILITY_FAMILIES.map((f) => (
            <option key={f.id} value={f.id}>
              {f.name}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-sm text-slate-500">Loading services...</div>
        ) : filteredServices.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No database service records found matching your filter. Create a service to customize or override fallback entries.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Service</th>
                  <th className="px-4 py-3 font-semibold">Family / Vendor</th>
                  <th className="px-4 py-3 font-semibold">Modules &amp; FAQs</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredServices.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-slate-900">{s.title}</div>
                      <div className="text-xs text-slate-500 font-mono">/services/{s.slug}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="text-slate-700 font-medium">{s.familyId || 'Uncategorized'}</div>
                      <div className="text-xs text-slate-500">{s.vendor || 'SAP Ecosystem'}</div>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600">
                      <div>{(s.architectureModules || []).length} modules</div>
                      <div>{(s.faqs || []).length} FAQs • {s.benefits.length} outcomes</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <button
                        onClick={() => handleToggleStatus(s)}
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                          s.status === 'PUBLISHED'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}
                      >
                        {s.status}
                      </button>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          onClick={() => openEditModal(s)}
                          className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
                          title="Edit Service"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(s.id)}
                          className="p-1.5 rounded-lg border border-red-200 hover:bg-red-50 text-red-600 cursor-pointer"
                          title="Delete Service"
                        >
                          <Trash2 className="w-4 h-4" />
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

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#0D9488]" />
                {editingId ? 'Edit Service Configuration' : 'Create Service Item'}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Section Tabs */}
            <div className="px-6 pt-3 border-b border-slate-200 flex flex-wrap gap-2">
              {(
                [
                  { id: 'core', label: 'Core & Ecosystem' },
                  { id: 'capabilities', label: 'Capabilities & Problems' },
                  { id: 'architecture', label: 'Architecture & FAQs' },
                  { id: 'seo', label: 'Links & SEO' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? 'border-[#0D9488] text-[#0D9488]'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-4 text-sm">
              {activeTab === 'core' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Service Title *</label>
                      <input
                        required
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                        placeholder="SAP S/4HANA Transformation"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">URL Slug *</label>
                      <input
                        required
                        value={form.slug}
                        onChange={(e) => setForm({ ...form, slug: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg font-mono text-xs"
                        placeholder="sap-s-4-hana"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Capability Family</label>
                      <select
                        value={form.familyId}
                        onChange={(e) => setForm({ ...form, familyId: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white"
                      >
                        {CAPABILITY_FAMILIES.map((f) => (
                          <option key={f.id} value={f.id}>
                            {f.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Vendor / Ecosystem</label>
                      <input
                        value={form.vendor}
                        onChange={(e) => setForm({ ...form, vendor: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                        placeholder="SAP Ecosystem"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                      <select
                        value={form.status}
                        onChange={(e) =>
                          setForm({ ...form, status: e.target.value as 'PUBLISHED' | 'DRAFT' | 'ARCHIVED' })
                        }
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white"
                      >
                        <option value="PUBLISHED">PUBLISHED</option>
                        <option value="DRAFT">DRAFT</option>
                        <option value="ARCHIVED">ARCHIVED</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Category Label</label>
                      <input
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                        placeholder="Core ERP & Enterprise"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Hero Tagline</label>
                      <input
                        value={form.tagline}
                        onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                        placeholder="Clean-Core Digital Core & Migration"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Short Summary *</label>
                    <textarea
                      required
                      rows={2}
                      value={form.shortDescription}
                      onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Full Overview Narrative</label>
                    <textarea
                      rows={4}
                      value={form.fullDescription}
                      onChange={(e) => setForm({ ...form, fullDescription: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                    />
                  </div>
                </div>
              )}

              {activeTab === 'capabilities' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Technologies &amp; Platforms (comma-separated)
                    </label>
                    <input
                      value={form.technologiesText}
                      onChange={(e) => setForm({ ...form, technologiesText: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                      placeholder="SAP S/4HANA, SAP BTP, SAP Cloud ALM, SAP Integration Suite"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Core Capabilities / Offerings (one per line)
                      </label>
                      <textarea
                        rows={5}
                        value={form.featuresText}
                        onChange={(e) => setForm({ ...form, featuresText: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Key Benefits &amp; Outcomes (one per line)
                      </label>
                      <textarea
                        rows={5}
                        value={form.benefitsText}
                        onChange={(e) => setForm({ ...form, benefitsText: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Business Challenges Addressed (one per line)
                    </label>
                    <textarea
                      rows={4}
                      value={form.businessProblemsText}
                      onChange={(e) => setForm({ ...form, businessProblemsText: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Target Industries (comma-separated)
                      </label>
                      <input
                        value={form.targetIndustriesText}
                        onChange={(e) => setForm({ ...form, targetIndustriesText: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Integration Pillars (comma-separated)
                      </label>
                      <input
                        value={form.integrationPillarsText}
                        onChange={(e) => setForm({ ...form, integrationPillarsText: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'architecture' && (
                <div className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                        Architecture Modules ({form.architectureModules.length})
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            architectureModules: [
                              ...form.architectureModules,
                              { title: '', description: '', highlights: [] },
                            ],
                          })
                        }
                        className="text-xs font-semibold text-[#0D9488] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Module
                      </button>
                    </div>
                    {form.architectureModules.map((mod, idx) => (
                      <div key={idx} className="p-3 border border-slate-200 rounded-lg space-y-2 bg-slate-50/50">
                        <div className="flex items-center justify-between gap-2">
                          <input
                            value={mod.title}
                            onChange={(e) => {
                              const next = [...form.architectureModules];
                              next[idx] = { ...next[idx], title: e.target.value };
                              setForm({ ...form, architectureModules: next });
                            }}
                            placeholder="Module Title"
                            className="flex-1 px-2.5 py-1.5 border border-slate-200 rounded bg-white text-xs font-semibold"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const next = form.architectureModules.filter((_, i) => i !== idx);
                              setForm({ ...form, architectureModules: next });
                            }}
                            className="text-red-500 hover:text-red-700 p-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <textarea
                          rows={2}
                          value={mod.description}
                          onChange={(e) => {
                            const next = [...form.architectureModules];
                            next[idx] = { ...next[idx], description: e.target.value };
                            setForm({ ...form, architectureModules: next });
                          }}
                          placeholder="Architecture description..."
                          className="w-full px-2.5 py-1.5 border border-slate-200 rounded bg-white text-xs"
                        />
                        <input
                          value={(mod.highlights || []).join(', ')}
                          onChange={(e) => {
                            const next = [...form.architectureModules];
                            next[idx] = { ...next[idx], highlights: splitComma(e.target.value) };
                            setForm({ ...form, architectureModules: next });
                          }}
                          placeholder="Highlights (comma-separated)"
                          className="w-full px-2.5 py-1.5 border border-slate-200 rounded bg-white text-xs"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3 border-t border-slate-200 pt-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                        Service FAQs ({form.faqs.length})
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            faqs: [...form.faqs, { question: '', answer: '' }],
                          })
                        }
                        className="text-xs font-semibold text-[#0D9488] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add FAQ
                      </button>
                    </div>
                    {form.faqs.map((faq, idx) => (
                      <div key={idx} className="p-3 border border-slate-200 rounded-lg space-y-2 bg-slate-50/50">
                        <div className="flex items-center justify-between gap-2">
                          <input
                            value={faq.question}
                            onChange={(e) => {
                              const next = [...form.faqs];
                              next[idx] = { ...next[idx], question: e.target.value };
                              setForm({ ...form, faqs: next });
                            }}
                            placeholder="Question"
                            className="flex-1 px-2.5 py-1.5 border border-slate-200 rounded bg-white text-xs font-semibold"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const next = form.faqs.filter((_, i) => i !== idx);
                              setForm({ ...form, faqs: next });
                            }}
                            className="text-red-500 hover:text-red-700 p-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <textarea
                          rows={2}
                          value={faq.answer}
                          onChange={(e) => {
                            const next = [...form.faqs];
                            next[idx] = { ...next[idx], answer: e.target.value };
                            setForm({ ...form, faqs: next });
                          }}
                          placeholder="Answer..."
                          className="w-full px-2.5 py-1.5 border border-slate-200 rounded bg-white text-xs"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'seo' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Related Case Study Slugs (comma-separated)
                    </label>
                    <input
                      value={form.relatedCaseStudySlugsText}
                      onChange={(e) => setForm({ ...form, relatedCaseStudySlugsText: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Related Packaged Solution Slugs (comma-separated)
                    </label>
                    <input
                      value={form.relatedPackageSlugsText}
                      onChange={(e) => setForm({ ...form, relatedPackageSlugsText: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">SEO Meta Title</label>
                    <input
                      value={form.seoTitle}
                      onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">SEO Meta Description</label>
                    <textarea
                      rows={3}
                      value={form.seoDescription}
                      onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                    />
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold disabled:opacity-60 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Publish Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
