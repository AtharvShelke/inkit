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

      setMessage({ type: 'success', text: 'Article saved successfully.' });
      setTimeout(() => {
        router.push('/admin/blogs');
      }, 800);
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Error saving article.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-xs text-slate-500">
        <div className="w-6 h-6 border-2 border-[#22A9A2] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
        Loading article editor…
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Top action header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200/80">
        <div className="flex items-center gap-2.5">
          <Link
            href="/admin/blogs"
            className="p-1.5 rounded-md border border-slate-200/80 text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-slate-900">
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
            <span>{saving ? 'Saving…' : 'Save Article'}</span>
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
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-800">Article Details</h2>

          {/* Title */}
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Navigating S/4HANA Cloud Migration: Key Architectural Strategies"
              className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
            />
          </div>

          {/* Slug */}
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
                /blog/
              </span>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="navigating-s4hana-cloud-migration"
                className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-r-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 font-mono bg-white"
              />
            </div>
          </div>

          {/* Category & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Category
              </label>
              <input
                type="text"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                placeholder="e.g. SAP Solutions, AI & Automation"
                className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Publication Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white font-medium"
              >
                <option value="PUBLISHED">Published (Visible on site)</option>
                <option value="DRAFT">Draft (Internal only)</option>
              </select>
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Tags (Comma separated)
            </label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="SAP S/4HANA, BTP, Clean Core, Cloud ERP"
              className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
            />
          </div>

          {/* Excerpt */}
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Excerpt / Meta Description
            </label>
            <textarea
              rows={2}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Concise overview displayed in search engines and blog cards…"
              className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
            />
          </div>
        </div>

        {/* Media Assets Section */}
        <div className="bg-white rounded-lg border border-slate-200/80 p-4 shadow-2xs space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-800">Media Assets</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <ImageUploader
              label="Thumbnail Card Image"
              value={thumbnailImage}
              onChange={setThumbnailImage}
              folder="blog"
              placeholder="/media/blog/example.webp"
              helperText="Preview image shown on Insight grid cards"
            />
            <ImageUploader
              label="Main Article Hero Image"
              value={mainImage}
              onChange={setMainImage}
              folder="blog"
              placeholder="/media/blog/example-hero.webp"
              helperText="Full-width header image for the article detail page"
            />
          </div>

          <div className="pt-1 flex items-center gap-2">
            <input
              type="checkbox"
              id="isFeatured"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
              className="rounded border-slate-300 text-[#22A9A2] focus:ring-[#22A9A2] w-3.5 h-3.5"
            />
            <label htmlFor="isFeatured" className="text-xs font-medium text-slate-700 cursor-pointer">
              Pin as Featured Article on public Insights page
            </label>
          </div>
        </div>

        {/* Content Body Section */}
        <div className="bg-white rounded-lg border border-slate-200/80 p-4 shadow-2xs space-y-3">
          <div className="flex items-center justify-between pb-1">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-800">Article Content (HTML / Rich Format)</h2>
            <span className="text-xs text-slate-400">Supports standard HTML markup</span>
          </div>

          <textarea
            rows={12}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="<p>Write or paste your article content here…</p>"
            className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] font-mono text-slate-800 bg-white leading-relaxed"
          />
        </div>

        {/* Submit */}
        <div className="flex items-center justify-end gap-2 pb-6">
          <Link
            href="/admin/blogs"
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
            <span>{saving ? 'Saving…' : 'Save Article'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
