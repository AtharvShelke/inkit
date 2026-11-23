'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Save,
  Briefcase,
  Sparkles,
  Eye,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

export default function CaseStudyEditorPage() {
  const params = useParams();
  const router = useRouter();
  const studyId = params?.id as string;
  const isNew = studyId === 'new';

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [client, setClient] = useState('');
  const [industry, setIndustry] = useState('');
  const [category, setCategory] = useState('s4hana');
  const [clientOverview, setClientOverview] = useState('');
  const [challenges, setChallenges] = useState('');
  const [solution, setSolution] = useState('');
  const [outcome, setOutcome] = useState('');
  const [modulesDeployed, setModulesDeployed] = useState('');
  const [pdfUrl, setPdfUrl] = useState('');
  const [thumbnailImage, setThumbnailImage] = useState('');
  const [mainImage, setMainImage] = useState('');
  const [technologies, setTechnologies] = useState('');
  const [status, setStatus] = useState<'PUBLISHED' | 'DRAFT' | 'ARCHIVED'>('PUBLISHED');

  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (isNew) return;

    async function loadStudy() {
      try {
        const res = await fetch(`/api/admin/case-studies/${studyId}`);
        if (res.ok) {
          const data = await res.json();
          setTitle(data.title || '');
          setSlug(data.slug || '');
          setClient(data.client || '');
          setIndustry(data.industry || '');
          setCategory(data.category || 's4hana');
          setClientOverview(data.clientOverview || '');
          setChallenges(data.challenges || '');
          setSolution(data.solution || '');
          setOutcome(data.outcome || '');
          setModulesDeployed(data.modulesDeployed || '');
          setPdfUrl(data.pdfUrl || '');
          setThumbnailImage(data.thumbnailImage || '');
          setMainImage(data.mainImage || '');
          setTechnologies(Array.isArray(data.technologies) ? data.technologies.join(', ') : '');
          setStatus(data.status || 'PUBLISHED');
        } else {
          setMessage({ type: 'error', text: 'Failed to load case study' });
        }
      } catch (err: any) {
        setMessage({ type: 'error', text: err.message });
      } finally {
        setLoading(false);
      }
    }

    loadStudy();
  }, [studyId, isNew]);

  const generateSlug = () => {
    const s = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    setSlug(s);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    const payload = {
      title,
      slug,
      client,
      industry,
      category,
      clientOverview,
      challenges,
      solution,
      outcome,
      modulesDeployed,
      pdfUrl: pdfUrl || undefined,
      thumbnailImage: thumbnailImage || undefined,
      mainImage: mainImage || thumbnailImage || undefined,
      technologies: technologies.split(',').map((t) => t.trim()).filter(Boolean),
      status,
    };

    try {
      const url = isNew ? '/api/admin/case-studies' : `/api/admin/case-studies/${studyId}`;
      const method = isNew ? 'POST' : 'PUT';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Failed to save case study');
      }

      setMessage({ type: 'success', text: 'Case study saved successfully!' });
      setTimeout(() => {
        router.push('/admin/case-studies');
      }, 800);
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Error saving case study' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-xs text-slate-500">
        <div className="w-6 h-6 border-2 border-[#22A9A2] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
        Loading case study editor...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/case-studies"
            className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              {isNew ? 'New Case Study' : 'Edit Case Study'}
            </h1>
            <p className="text-xs text-slate-500">
              {isNew ? 'Create client success story and enterprise benchmark' : `Editing /case-study/${slug}`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!isNew && (
            <Link
              href={`/case-study/${slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 transition-colors"
            >
              <Eye className="w-3.5 h-3.5 text-slate-400" />
              Preview Live
            </Link>
          )}
          <button
            type="button"
            onClick={handleSubmit}
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#22A9A2] hover:bg-[#1b8c86] transition-colors shadow-xs disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Case Study'}
          </button>
        </div>
      </div>

      {message && (
        <div
          className={`p-3 rounded-lg text-xs flex items-center gap-2 border ${
            message.type === 'success'
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : 'bg-red-50 text-red-700 border-red-200'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h2 className="text-sm font-bold text-slate-900">Project Identity</h2>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Project Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. S/4HANA Cloud Transformation for Leading APAC Utilities Provider"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] text-slate-900 bg-white"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-700">
                Slug <span className="text-red-500">*</span>
              </label>
              <button
                type="button"
                onClick={generateSlug}
                className="text-[11px] text-teal-600 hover:text-teal-700 font-semibold flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3" /> Auto from title
              </button>
            </div>
            <div className="flex items-center">
              <span className="px-3 py-2 text-xs text-slate-400 bg-slate-50 border border-r-0 border-slate-200 rounded-l-lg font-mono">
                /case-study/
              </span>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="s4hana-cloud-apac-utilities"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] text-slate-900 font-mono bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Client Name</label>
              <input
                type="text"
                value={client}
                onChange={(e) => setClient(e.target.value)}
                placeholder="e.g. Tier-1 Utilities"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] text-slate-900 bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Industry</label>
              <input
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="e.g. Utilities & Energy, Retail, Mining"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] text-slate-900 bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Category Domain</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] text-slate-900 bg-white font-medium"
              >
                <option value="s4hana">SAP S/4HANA</option>
                <option value="sap-fsm">SAP Field Service Management</option>
                <option value="successfactors">SAP SuccessFactors</option>
                <option value="peoplesoft">Oracle PeopleSoft</option>
                <option value="ink-it-products">INK IT Products</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Client Overview</label>
            <textarea
              rows={2}
              value={clientOverview}
              onChange={(e) => setClientOverview(e.target.value)}
              placeholder="Background of the organization, employee scale, and geographic operations..."
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] text-slate-900 bg-white"
            />
          </div>
        </div>

        {/* Narrative & Solutions Section */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h2 className="text-sm font-bold text-slate-900">Project Execution & Architecture</h2>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Business Challenges</label>
            <textarea
              rows={4}
              value={challenges}
              onChange={(e) => setChallenges(e.target.value)}
              placeholder="Legacy bottlenecks, manual reconciliation delays, disparate ERP silos..."
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] text-slate-900 font-mono bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Architectural Solution</label>
            <textarea
              rows={4}
              value={solution}
              onChange={(e) => setSolution(e.target.value)}
              placeholder="Deployment of Clean Core S/4HANA Cloud, BTP Integration Suite, Joule copilot..."
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] text-slate-900 font-mono bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Measurable Business Outcomes</label>
            <textarea
              rows={4}
              value={outcome}
              onChange={(e) => setOutcome(e.target.value)}
              placeholder="40% faster financial close, 99.98% SLA uptime, automated compliance..."
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] text-slate-900 font-mono bg-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Modules Deployed</label>
              <input
                type="text"
                value={modulesDeployed}
                onChange={(e) => setModulesDeployed(e.target.value)}
                placeholder="FICO, SD, MM, SuccessFactors EC, BTP"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] text-slate-900 bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Technologies (Comma separated)</label>
              <input
                type="text"
                value={technologies}
                onChange={(e) => setTechnologies(e.target.value)}
                placeholder="SAP S/4HANA, BTP, Fiori, Azure, Joule"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] text-slate-900 bg-white"
              />
            </div>
          </div>
        </div>

        {/* Media & Deliverables */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h2 className="text-sm font-bold text-slate-900">Assets & Deliverables</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Thumbnail Image Path</label>
              <input
                type="text"
                value={thumbnailImage}
                onChange={(e) => setThumbnailImage(e.target.value)}
                placeholder="/media/case-study/example.webp"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] text-slate-900 font-mono bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Downloadable PDF Deck Path</label>
              <input
                type="text"
                value={pdfUrl}
                onChange={(e) => setPdfUrl(e.target.value)}
                placeholder="/media/document/case-study-deck.pdf"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] text-slate-900 font-mono bg-white"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-end gap-3 pb-8">
          <Link
            href="/admin/case-studies"
            className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-xs font-semibold text-white bg-[#22A9A2] hover:bg-[#1b8c86] transition-colors shadow-xs disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Case Study'}
          </button>
        </div>
      </form>
    </div>
  );
}
