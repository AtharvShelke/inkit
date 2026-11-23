'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Save,
  FileText,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Eye,
} from 'lucide-react';

export default function BlogEditorPage() {
  const params = useParams();
  const router = useRouter();
  const blogId = params?.id as string;
  const isNew = blogId === 'new';

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [categoryName, setCategoryName] = useState('SAP Solutions');
  const [tags, setTags] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [thumbnailImage, setThumbnailImage] = useState('');
  const [mainImage, setMainImage] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [status, setStatus] = useState<'PUBLISHED' | 'DRAFT' | 'ARCHIVED'>('PUBLISHED');

  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (isNew) return;

    async function loadPost() {
      try {
        const res = await fetch(`/api/admin/blogs/${blogId}`);
        if (res.ok) {
          const data = await res.json();
          setTitle(data.title || '');
          setSlug(data.slug || '');
          setCategoryName(data.categoryName || 'SAP Solutions');
          setTags(Array.isArray(data.tags) ? data.tags.join(', ') : '');
          setExcerpt(data.excerpt || '');
          setContent(data.content || '');
          setThumbnailImage(data.thumbnailImage || '');
          setMainImage(data.mainImage || '');
          setIsFeatured(Boolean(data.isFeatured));
          setStatus(data.status || 'PUBLISHED');
        } else {
          setMessage({ type: 'error', text: 'Failed to load post data' });
        }
      } catch (err: any) {
        setMessage({ type: 'error', text: err.message });
      } finally {
        setLoading(false);
      }
    }

    loadPost();
  }, [blogId, isNew]);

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
      categoryName,
      tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
      excerpt,
      content,
      thumbnailImage: thumbnailImage || undefined,
      mainImage: mainImage || thumbnailImage || undefined,
      isFeatured,
      status,
    };

    try {
      const url = isNew ? '/api/admin/blogs' : `/api/admin/blogs/${blogId}`;
      const method = isNew ? 'POST' : 'PUT';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Failed to save article');
      }

      setMessage({ type: 'success', text: 'Article saved successfully!' });
      setTimeout(() => {
        router.push('/admin/blogs');
      }, 800);
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Error saving article' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-xs text-slate-500">
        <div className="w-6 h-6 border-2 border-[#22A9A2] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
        Loading article editor...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top action header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/blogs"
            className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              {isNew ? 'Create New Article' : 'Edit Article'}
            </h1>
            <p className="text-xs text-slate-500">
              {isNew ? 'Draft and publish a new thought leadership piece' : `Editing /${slug}`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!isNew && (
            <Link
              href={`/blog/${slug}`}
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
            {saving ? 'Saving...' : 'Save Article'}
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
          <h2 className="text-sm font-bold text-slate-900">Article Details</h2>

          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Navigating S/4HANA Cloud Migration: Key Architectural Strategies"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] text-slate-900 bg-white"
            />
          </div>

          {/* Slug */}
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
                /blog/
              </span>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="navigating-s4hana-cloud-migration"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] text-slate-900 font-mono bg-white"
              />
            </div>
          </div>

          {/* Category & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Category
              </label>
              <input
                type="text"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                placeholder="e.g. SAP Solutions, AI & Automation"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] text-slate-900 bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Publication Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] text-slate-900 bg-white font-medium"
              >
                <option value="PUBLISHED">Published (Visible on site)</option>
                <option value="DRAFT">Draft (Internal only)</option>
              </select>
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Tags (Comma separated)
            </label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="SAP S/4HANA, BTP, Clean Core, Cloud ERP"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] text-slate-900 bg-white"
            />
          </div>

          {/* Excerpt */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Excerpt / Meta Description
            </label>
            <textarea
              rows={2}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Concise overview displayed in search engines and blog cards..."
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] text-slate-900 bg-white"
            />
          </div>
        </div>

        {/* Media Assets Section */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h2 className="text-sm font-bold text-slate-900">Media Assets</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Thumbnail Image Path
              </label>
              <input
                type="text"
                value={thumbnailImage}
                onChange={(e) => setThumbnailImage(e.target.value)}
                placeholder="/media/blog/example.webp"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] text-slate-900 font-mono bg-white"
              />
              {thumbnailImage && (
                <div className="mt-2 w-32 h-20 rounded-lg border border-slate-200 overflow-hidden bg-slate-50">
                  <img src={thumbnailImage} alt="Thumbnail preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Main Hero Image Path
              </label>
              <input
                type="text"
                value={mainImage}
                onChange={(e) => setMainImage(e.target.value)}
                placeholder="/media/blog/example-hero.webp"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] text-slate-900 font-mono bg-white"
              />
              {mainImage && (
                <div className="mt-2 w-32 h-20 rounded-lg border border-slate-200 overflow-hidden bg-slate-50">
                  <img src={mainImage} alt="Main preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          </div>

          <div className="pt-2 flex items-center gap-2">
            <input
              type="checkbox"
              id="isFeatured"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
              className="rounded border-slate-300 text-[#22A9A2] focus:ring-[#22A9A2] w-4 h-4"
            />
            <label htmlFor="isFeatured" className="text-xs font-medium text-slate-700 cursor-pointer">
              Pin as Featured Article on public Insights page
            </label>
          </div>
        </div>

        {/* Content Body Section */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">Article Content (HTML / Rich Format)</h2>
            <span className="text-[11px] text-slate-400">Supports standard HTML markup</span>
          </div>

          <textarea
            rows={14}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="<p>Write or paste your article content here...</p>"
            className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] font-mono text-slate-800 bg-white leading-relaxed"
          />
        </div>

        {/* Submit */}
        <div className="flex items-center justify-end gap-3 pb-8">
          <Link
            href="/admin/blogs"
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
            {saving ? 'Saving...' : 'Save Article'}
          </button>
        </div>
      </form>
    </div>
  );
}
