'use client';

import React, { useEffect, useState, useRef } from 'react';
import {
  FolderOpen,
  Upload,
  Search,
  Copy,
  Check,
  Trash2,
  FileText,
  File,
  AlertTriangle,
  X,
} from 'lucide-react';

interface MediaAsset {
  id: string;
  fileName: string;
  originalName: string;
  mimeType: string;
  fileSize: number;
  publicUrl: string;
  folder: string | null;
  altText: string | null;
  usageCount: number;
  createdAt: string;
}

export default function AdminMediaPage() {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [folderFilter, setFolderFilter] = useState('all');
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  // Upload modal states
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadFolder, setUploadFolder] = useState('general');
  const [uploadAlt, setUploadAlt] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Deletion modal
  const [deleteTarget, setDeleteTarget] = useState<MediaAsset | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchAssets = async () => {
    try {
      const res = await fetch(`/api/admin/media?search=${encodeURIComponent(search)}&folder=${folderFilter}`);
      if (res.ok) {
        const data = await res.json();
        setAssets(data);
      }
    } catch (err) {
      console.error('Failed to load media assets:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssets();
  }, [search, folderFilter]);

  const copyToClipboard = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) return;

    setUploading(true);
    setUploadError(null);

    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('folder', uploadFolder);
    formData.append('altText', uploadAlt);

    try {
      const res = await fetch('/api/admin/media', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to upload asset');
      }

      setUploadOpen(false);
      setSelectedFile(null);
      setUploadAlt('');
      fetchAssets();
    } catch (err: any) {
      setUploadError(err.message || 'Error uploading file');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (force: boolean = false) => {
    if (!deleteTarget) return;
    setDeleting(true);
    setDeleteError(null);

    try {
      const res = await fetch(`/api/admin/media/${deleteTarget.id}${force ? '?force=true' : ''}`, {
        method: 'DELETE',
      });

      const data = await res.json();
      if (!res.ok) {
        if (res.status === 409) {
          setDeleteError(data.error);
          return;
        }
        throw new Error(data.error || 'Failed to delete asset');
      }

      setAssets((prev) => prev.filter((a) => a.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err: any) {
      setDeleteError(err.message || 'Error deleting file');
    } finally {
      setDeleting(false);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const folders = ['all', 'blog', 'case-study', 'gallery', 'event', 'news', 'document'];

  return (
    <div className="space-y-4">
      {/* Stripe-style Compact Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200/80">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-slate-900">
            Media & Asset Library
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Central repository for images, documents, PDFs, and optimized visual media assets.
          </p>
        </div>
        <button
          onClick={() => {
            setUploadError(null);
            setSelectedFile(null);
            setUploadOpen(true);
          }}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-xs font-medium text-white bg-[#22A9A2] hover:bg-[#1b8c86] transition-colors shadow-2xs"
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Upload Asset</span>
        </button>
      </div>

      {/* Filter and Folder Pills */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-2.5 bg-white p-2.5 rounded-lg border border-slate-200/80 shadow-2xs">
        <div className="relative w-full md:w-72">
          <input
            type="text"
            placeholder="Search by filename or alt text…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-2.5 py-1 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] bg-slate-50/50 focus:bg-white text-slate-900 placeholder:text-slate-400 transition-colors"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
        </div>

        <div className="flex items-center gap-1 overflow-x-auto w-full md:w-auto pb-0.5 md:pb-0">
          {folders.map((f) => (
            <button
              key={f}
              onClick={() => setFolderFilter(f)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium capitalize whitespace-nowrap transition-colors ${
                folderFilter === f
                  ? 'bg-slate-100 text-slate-900 font-semibold border border-slate-200'
                  : 'text-slate-600 hover:bg-slate-50 border border-transparent'
              }`}
            >
              {f === 'all' ? 'All Assets' : f.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Media Asset Grid */}
      {loading ? (
        <div className="p-12 text-center text-xs text-slate-500 bg-white rounded-lg border border-slate-200/80">
          <div className="w-6 h-6 border-2 border-[#22A9A2] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          Loading media library…
        </div>
      ) : assets.length === 0 ? (
        <div className="p-12 text-center text-xs text-slate-400 bg-white rounded-lg border border-slate-200/80">
          No media assets found matching search criteria.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {assets.map((asset) => {
            const isImage = asset.mimeType.startsWith('image/');
            const isPdf = asset.mimeType.includes('pdf');

            return (
              <div
                key={asset.id}
                className="bg-white rounded-lg border border-slate-200/80 overflow-hidden shadow-2xs hover:border-slate-300 transition-all flex flex-col group"
              >
                {/* Preview Box */}
                <div className="h-28 bg-slate-100 relative flex items-center justify-center overflow-hidden">
                  {isImage ? (
                    <img
                      src={asset.publicUrl}
                      alt={asset.altText || asset.fileName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      loading="lazy"
                    />
                  ) : isPdf ? (
                    <div className="flex flex-col items-center justify-center text-rose-500">
                      <FileText className="w-8 h-8" />
                      <span className="text-xs font-medium mt-1 text-slate-600">PDF</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center text-slate-400">
                      <File className="w-8 h-8" />
                      <span className="text-xs font-medium mt-1">File</span>
                    </div>
                  )}

                  {asset.folder && (
                    <span className="absolute top-1.5 left-1.5 bg-black/60 backdrop-blur-2xs text-white text-xs px-1.5 py-0.2 rounded capitalize">
                      {asset.folder}
                    </span>
                  )}
                </div>

                {/* Details */}
                <div className="p-2.5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-slate-900 truncate" title={asset.fileName}>
                      {asset.fileName}
                    </p>
                    <p className="text-xs font-mono text-slate-400 mt-0.5">
                      {formatFileSize(asset.fileSize)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 mt-2 border-t border-slate-100">
                    <button
                      onClick={() => copyToClipboard(asset.publicUrl)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#22A9A2] transition-colors"
                      title="Copy Public URL"
                    >
                      {copiedUrl === asset.publicUrl ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span className="text-emerald-600">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-slate-400" />
                          <span>Copy URL</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => {
                        setDeleteTarget(asset);
                        setDeleteError(null);
                      }}
                      className="p-1 text-slate-300 hover:text-red-600 rounded transition-colors"
                      title="Delete Asset"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Upload Modal */}
      {uploadOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-4 shadow-xl border border-slate-200/80 space-y-3">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
              <h3 className="font-semibold text-slate-900 text-xs">Upload Media Asset</h3>
              <button onClick={() => setUploadOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            {uploadError && (
              <div className="p-2.5 rounded-md bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                <span>{uploadError}</span>
              </div>
            )}

            <form onSubmit={handleUploadSubmit} className="space-y-3">
              {/* File Dropzone Area */}
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-200 hover:border-[#22A9A2] rounded-lg p-5 text-center cursor-pointer bg-slate-50/50 hover:bg-teal-50/10 transition-colors"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  required
                  onChange={(e) => {
                    if (e.target.files?.[0]) setSelectedFile(e.target.files[0]);
                  }}
                  className="hidden"
                />
                <Upload className="w-6 h-6 text-[#22A9A2] mx-auto mb-1.5" />
                {selectedFile ? (
                  <div>
                    <p className="text-xs font-semibold text-slate-900">{selectedFile.name}</p>
                    <p className="text-xs font-mono text-slate-400 mt-0.5">{formatFileSize(selectedFile.size)}</p>
                  </div>
                ) : (
                  <div>
                    <p className="text-xs font-medium text-slate-700">Click to choose a file</p>
                    <p className="text-xs text-slate-400 mt-0.5">PNG, JPG, WebP, SVG, PDF up to 25MB</p>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Target Folder</label>
                <select
                  value={uploadFolder}
                  onChange={(e) => setUploadFolder(e.target.value)}
                  className="w-full px-2.5 py-1 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] bg-white text-slate-900"
                >
                  <option value="general">general</option>
                  <option value="blog">blog</option>
                  <option value="case-study">case-study</option>
                  <option value="gallery">gallery</option>
                  <option value="event">event</option>
                  <option value="news">news</option>
                  <option value="document">document</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Alt Text (Accessibility)</label>
                <input
                  type="text"
                  value={uploadAlt}
                  onChange={(e) => setUploadAlt(e.target.value)}
                  placeholder="Descriptive image label for SEO and screen readers"
                  className="w-full px-2.5 py-1 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
                />
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setUploadOpen(false)}
                  className="px-2.5 py-1 rounded-md border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading || !selectedFile}
                  className="px-3 py-1 rounded-md bg-[#22A9A2] hover:bg-[#1b8c86] text-xs font-medium text-white shadow-2xs disabled:opacity-50"
                >
                  {uploading ? 'Uploading…' : 'Upload File'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-sm w-full p-4 shadow-xl border border-slate-200/80 space-y-3">
            <div className="flex items-center gap-2.5 text-red-600">
              <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-4 h-4 text-red-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 text-xs">Delete Media Asset?</h3>
                <p className="text-xs text-slate-500">This action cannot be undone.</p>
              </div>
            </div>

            {deleteError ? (
              <div className="space-y-2">
                <p className="text-xs text-red-600">{deleteError}</p>
                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(null)}
                    className="px-2.5 py-1 rounded-md border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(true)}
                    disabled={deleting}
                    className="px-2.5 py-1 rounded-md bg-red-600 hover:bg-red-700 text-xs font-medium text-white shadow-2xs"
                  >
                    {deleting ? 'Deleting…' : 'Force Delete'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-slate-600">
                  Are you sure you want to delete <strong className="font-mono text-slate-800">{deleteTarget.fileName}</strong> from file storage?
                </p>
                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(null)}
                    className="px-2.5 py-1 rounded-md border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(false)}
                    disabled={deleting}
                    className="px-2.5 py-1 rounded-md bg-red-600 hover:bg-red-700 text-xs font-medium text-white shadow-2xs"
                  >
                    {deleting ? 'Deleting…' : 'Confirm Delete'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
