'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ImageUploader } from '@/components/admin/ImageUploader';
import {
  ArrowLeft,
  Save,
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
  const [region, setRegion] = useState('');
  const [publishedDate, setPublishedDate] = useState('');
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
  const [resultsText, setResultsText] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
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
          setRegion(data.region || '');
          setPublishedDate(data.publishedDate ? String(data.publishedDate).slice(0, 10) : '');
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
          setResultsText(
            Array.isArray(data.results)
              ? data.results
                  .map((r: { metric?: string; label?: string }) =>
                    r.metric && r.label ? `${r.metric} | ${r.label}` : ''
                  )
                  .filter(Boolean)
                  .join('\n')
              : ''
          );
          setIsFeatured(Boolean(data.isFeatured));
          setStatus(data.status || 'PUBLISHED');
        } else {
          setMessage({ type: 'error', text: 'Failed to load case study' });
        }
      } catch (err: unknown) {
        setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Error loading case study.' });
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

    const parsedResults = resultsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [metric, label] = line.split('|').map((s) => s.trim());
        return metric && label ? { metric, label } : null;
      })
      .filter(Boolean);

    const payload = {
      title,
      slug,
      client,
      industry,
      region: region || undefined,
      publishedDate: publishedDate || undefined,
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
      results: parsedResults,
      isFeatured,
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

      setMessage({ type: 'success', text: 'Case study saved successfully.' });
      setTimeout(() => {
        router.push('/admin/case-studies');
      }, 800);
    } catch (err: unknown) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Error saving case study.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-xs text-slate-500">
        <div className="w-6 h-6 border-2 border-[#22A9A2] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
        Loading case study editor…
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200/80">
        <div className="flex items-center gap-2.5">
          <Link
            href="/admin/case-studies"
            className="p-1.5 rounded-md border border-slate-200/80 text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-slate-900">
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
              className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md text-xs font-medium text-slate-600 bg-white border border-slate-200/80 hover:bg-slate-50 transition-colors shadow-2xs"
            >
              <Eye className="w-3.5 h-3.5 text-slate-400" />
              <span>Preview</span>
            </Link>
          )}
          <button
            type="button"
            onClick={handleSubmit}
            disabled={saving}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-xs font-medium text-white bg-[#22A9A2] hover:bg-[#1b8c86] transition-colors shadow-2xs disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{saving ? 'Saving…' : 'Save Case Study'}</span>
          </button>
        </div>
      </div>

      {message && (
        <div
          className={`p-2.5 rounded-md text-xs flex items-center gap-2 border ${
            message.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-red-50 text-red-800 border-red-200'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="w-3.5 h-3.5 shrink-0 text-red-600" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="bg-white rounded-lg border border-slate-200/80 p-4 shadow-2xs space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-800">Project Identity</h2>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Project Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. S/4HANA Cloud Transformation for Leading APAC Utilities Provider"
              className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-medium text-slate-700">
                Slug <span className="text-red-500">*</span>
              </label>
              <button
                type="button"
                onClick={generateSlug}
                className="text-xs text-[#22A9A2] hover:text-[#1b8c86] font-medium flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3" /> Auto from title
              </button>
            </div>
            <div className="flex items-center">
              <span className="px-2.5 py-1.5 text-xs text-slate-400 bg-slate-50 border border-r-0 border-slate-200 rounded-l-md font-mono">
                /case-study/
              </span>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="s4hana-cloud-apac-utilities"
                className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-r-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 font-mono bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Client Name</label>
              <input
                type="text"
                value={client}
                onChange={(e) => setClient(e.target.value)}
                placeholder="e.g. Tier-1 Utilities"
                className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Industry</label>
              <input
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="e.g. Utilities & Energy, Retail, Mining"
                className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Category Domain</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white font-medium"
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
            <label className="block text-xs font-medium text-slate-700 mb-1">Client Overview</label>
            <textarea
              rows={2}
              value={clientOverview}
              onChange={(e) => setClientOverview(e.target.value)}
              placeholder="Background of the organization, employee scale, and geographic operations…"
              className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
            />
          </div>
        </div>

        {/* Narrative & Solutions Section */}
        <div className="bg-white rounded-lg border border-slate-200/80 p-4 shadow-2xs space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-800">Project Execution & Architecture</h2>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Business Challenges</label>
            <textarea
              rows={3}
              value={challenges}
              onChange={(e) => setChallenges(e.target.value)}
              placeholder="Legacy bottlenecks, manual reconciliation delays, disparate ERP silos…"
              className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 font-mono bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Architectural Solution</label>
            <textarea
              rows={3}
              value={solution}
              onChange={(e) => setSolution(e.target.value)}
              placeholder="Deployment of Clean Core S/4HANA Cloud, BTP Integration Suite, Joule copilot…"
              className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 font-mono bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Measurable Business Outcomes</label>
            <textarea
              rows={3}
              value={outcome}
              onChange={(e) => setOutcome(e.target.value)}
              placeholder="40% faster financial close, 99.98% SLA uptime, automated compliance…"
              className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 font-mono bg-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Modules Deployed</label>
              <input
                type="text"
                value={modulesDeployed}
                onChange={(e) => setModulesDeployed(e.target.value)}
                placeholder="FICO, SD, MM, SuccessFactors EC, BTP"
                className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Technologies (Comma separated)</label>
              <input
                type="text"
                value={technologies}
                onChange={(e) => setTechnologies(e.target.value)}
                placeholder="SAP S/4HANA, BTP, Fiori, Azure, Joule"
                className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Region</label>
              <input
                type="text"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                placeholder="ANZ, Global, APAC"
                className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Published Date</label>
              <input
                type="date"
                value={publishedDate}
                onChange={(e) => setPublishedDate(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
              />
            </div>
            <div className="flex items-end pb-1.5">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                />
                Feature on Homepage
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Verified Result KPIs (one per line: Metric | Label)
            </label>
            <textarea
              rows={3}
              value={resultsText}
              onChange={(e) => setResultsText(e.target.value)}
              placeholder={"40% | Faster Month-End Close\n99.98% | Production SLA Availability"}
              className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 font-mono bg-white"
            />
          </div>
        </div>

        {/* Media & Deliverables */}
        <div className="bg-white rounded-lg border border-slate-200/80 p-4 shadow-2xs space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-800">Assets & Deliverables</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <ImageUploader
              label="Thumbnail Card Image"
              value={thumbnailImage}
              onChange={setThumbnailImage}
              folder="case-study"
              placeholder="/media/case-study/example.webp"
              helperText="Card preview image shown on Case Studies index"
            />
            <ImageUploader
              label="Hero Banner Image (Optional)"
              value={mainImage}
              onChange={setMainImage}
              folder="case-study"
              placeholder="/media/case-study/example-hero.webp"
              helperText="Full-width header image for study detail view"
            />
          </div>

          <div className="pt-2 border-t border-slate-100">
            <ImageUploader
              label="Downloadable Executive PDF Deck"
              value={pdfUrl}
              onChange={setPdfUrl}
              folder="document"
              accept=".pdf,application/pdf"
              placeholder="/media/document/case-study-deck.pdf"
              helperText="Optional enterprise case study PDF deck for client download"
            />
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-end gap-2 pb-6">
          <Link
            href="/admin/case-studies"
            className="h-8 px-3 rounded-md border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors inline-flex items-center"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-1.5 h-8 px-4 rounded-md text-xs font-medium text-white bg-[#22A9A2] hover:bg-[#1b8c86] transition-colors shadow-2xs disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{saving ? 'Saving…' : 'Save Case Study'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
