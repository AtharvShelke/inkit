'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  FileText,
  Plus,
  Search,
  Filter,
  Edit2,
  Trash2,
  ExternalLink,
  AlertTriangle,
  UploadCloud,
  X,
} from 'lucide-react';
import { ImageUploader } from '@/components/admin/ImageUploader';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  categoryName: string | null;
  publishDate: string;
  isFeatured: boolean;
  status: 'PUBLISHED' | 'DRAFT' | 'ARCHIVED';
  thumbnailImage: string | null;
}

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState('');

  const fetchBlogs = async () => {
    try {
      const res = await fetch(`/api/admin/blogs?search=${encodeURIComponent(search)}&status=${statusFilter}`);
      if (res.ok) {
        const data = await res.json();
        setBlogs(data);
      }
    } catch (err) {
      console.error('Failed to load blogs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, [search, statusFilter]);

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/blogs/${deleteId}`, { method: 'DELETE' });
      if (res.ok) {
        setBlogs((prev) => prev.filter((b) => b.id !== deleteId));
        setDeleteId(null);
      }
    } catch (err) {
      console.error('Failed to delete blog:', err);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Stripe-style Compact Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200/80">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-slate-900">
            Blogs & Insights
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage corporate thought leadership, tech articles, and editorial announcements.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setUploadedUrl('');
              setUploadModalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md text-xs font-medium text-slate-700 bg-white border border-slate-200/80 hover:bg-slate-50 transition-colors shadow-2xs"
          >
            <UploadCloud className="w-3.5 h-3.5 text-[#22A9A2]" />
            <span>Upload Image</span>
          </button>
          <Link
            href="/admin/blogs/new"
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-xs font-medium text-white bg-[#22A9A2] hover:bg-[#1b8c86] transition-colors shadow-2xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create Article</span>
          </Link>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5 bg-white p-2.5 rounded-lg border border-slate-200/80 shadow-2xs">
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Search articles by title or slug…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-2.5 py-1 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] bg-slate-50/50 focus:bg-white text-slate-900 placeholder:text-slate-400 transition-colors"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-xs text-slate-500 font-medium">Status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-xs border border-slate-200 rounded-md px-2 py-1 bg-white text-slate-700 font-medium focus:outline-none focus:ring-1 focus:ring-[#22A9A2]"
          >
            <option value="ALL">All ({blogs.length})</option>
            <option value="PUBLISHED">Published</option>
            <option value="DRAFT">Draft</option>
            <option value="ARCHIVED">Archived</option>
          </select>
        </div>
      </div>

      {/* Stripe-style High-Density Data Table */}
      <div className="bg-white rounded-lg border border-slate-200/80 shadow-2xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-xs text-slate-500">
            <div className="w-6 h-6 border-2 border-[#22A9A2] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            Loading blog records…
          </div>
        ) : blogs.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-400">
            No articles found matching query.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/70 border-b border-slate-200/80 text-slate-500 font-semibold uppercase tracking-wider text-xs">
                <tr>
                  <th className="py-2 px-3.5">Article</th>
                  <th className="py-2 px-3.5">Category</th>
                  <th className="py-2 px-3.5">Publish Date</th>
                  <th className="py-2 px-3.5">Status</th>
                  <th className="py-2 px-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {blogs.map((blog) => (
                  <tr key={blog.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-2.5 px-3.5 min-w-[280px]">
                      <div className="flex items-center gap-2.5">
                        {blog.thumbnailImage ? (
                          <img
                            src={blog.thumbnailImage}
                            alt=""
                            className="w-8 h-8 rounded object-cover border border-slate-100 shrink-0"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded bg-slate-100 text-slate-400 flex items-center justify-center shrink-0">
                            <FileText className="w-3.5 h-3.5" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <Link
                            href={`/admin/blogs/${blog.id}`}
                            className="font-medium text-slate-900 hover:text-[#22A9A2] line-clamp-1"
                          >
                            {blog.title}
                          </Link>
                          <span className="text-slate-400 font-mono block">/{blog.slug}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 px-3.5 whitespace-nowrap">
                      <span className="inline-block px-1.5 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200/60">
                        {blog.categoryName || 'Uncategorized'}
                      </span>
                    </td>
                    <td className="py-2.5 px-3.5 whitespace-nowrap font-mono text-slate-500">
                      {new Date(blog.publishDate).toLocaleDateString()}
                    </td>
                    <td className="py-2.5 px-3.5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-1.5 py-0.5 rounded text-xs font-mono font-medium border ${
                          blog.status === 'PUBLISHED'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200/60'
                            : 'bg-amber-50 text-amber-700 border-amber-200/60'
                        }`}
                      >
                        {blog.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3.5 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/blog/${blog.slug}`}
                          target="_blank"
                          title="View on Public Site"
                          className="p-1 text-slate-400 hover:text-[#22A9A2] hover:bg-slate-100 rounded transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          href={`/admin/blogs/${blog.id}`}
                          title="Edit Post"
                          className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded transition-colors"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          onClick={() => setDeleteId(blog.id)}
                          title="Delete Post"
                          className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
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

      {/* Quick Image Upload Modal */}
      {uploadModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-4 shadow-xl border border-slate-200/80 space-y-3">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <UploadCloud className="w-4 h-4 text-[#22A9A2]" />
                <h3 className="font-semibold text-slate-900 text-xs">Upload Article Media</h3>
              </div>
              <button
                onClick={() => setUploadModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ImageUploader
              label="Article Banner or Content Asset"
              value={uploadedUrl}
              onChange={setUploadedUrl}
              folder="blog"
              placeholder="/media/blog/example.webp"
              helperText="File will be stored in /public/media/blog and available across articles"
            />

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setUploadModalOpen(false)}
                className="px-2.5 py-1 rounded-md border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>
              {uploadedUrl && (
                <Link
                  href="/admin/blogs/new"
                  className="px-3 py-1 rounded-md bg-[#22A9A2] hover:bg-[#1b8c86] text-xs font-medium text-white shadow-2xs"
                >
                  Create Article with Image
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-sm w-full p-4 shadow-xl border border-slate-200/80 space-y-3">
            <div className="flex items-center gap-2.5 text-red-600">
              <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-4 h-4 text-red-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 text-xs">Delete Article?</h3>
                <p className="text-xs text-slate-500">This action cannot be undone.</p>
              </div>
            </div>
            <p className="text-xs text-slate-600">
              Are you sure you want to permanently remove this blog post and its editorial associations?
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
                disabled={deleting}
                className="px-2.5 py-1 rounded-md bg-red-600 hover:bg-red-700 text-xs font-medium text-white shadow-2xs disabled:opacity-50"
              >
                {deleting ? 'Deleting…' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
