'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ImageUploader, MultiImageUploader } from '@/components/admin/ImageUploader';
import {
  Image as ImageIcon,
  Plus,
  Search,
  Edit2,
  Trash2,
  ExternalLink,
  Layers,
  AlertTriangle,
  X,
} from 'lucide-react';

interface GalleryItem {
  id: string;
  eventName: string;
  category: string | null;
  galleryImages: string[];
  thumbnailImage: string | null;
  caption: string | null;
  description: string | null;
  enable: boolean;
  displayOrder: number;
}

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Form states
  const [eventName, setEventName] = useState('');
  const [category, setCategory] = useState('Celebrations & Culture');
  const [thumbnailImage, setThumbnailImage] = useState('');
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [galleryImagesText, setGalleryImagesText] = useState('');
  const [caption, setCaption] = useState('');
  const [enable, setEnable] = useState(true);

  const fetchGallery = async () => {
    try {
      const res = await fetch('/api/admin/gallery');
      if (res.ok) {
        const data = await res.json();
        setItems(data);
      }
    } catch (err) {
      console.error('Failed to load gallery items:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const openCreateModal = () => {
    setSelectedItem(null);
    setEventName('');
    setCategory('Celebrations & Culture');
    setThumbnailImage('');
    setGalleryImages([]);
    setGalleryImagesText('');
    setCaption('');
    setEnable(true);
    setIsModalOpen(true);
  };

  const openEditModal = (item: GalleryItem) => {
    setSelectedItem(item);
    setEventName(item.eventName);
    setCategory(item.category || 'Celebrations & Culture');
    setThumbnailImage(item.thumbnailImage || '');
    const imgs = Array.isArray(item.galleryImages) ? item.galleryImages : [];
    setGalleryImages(imgs);
    setGalleryImagesText(imgs.join('\n'));
    setCaption(item.caption || '');
    setEnable(item.enable);
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const textImages = galleryImagesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const mergedImages = Array.from(new Set([...galleryImages, ...textImages]));

    const payload = {
      eventName,
      category,
      thumbnailImage: thumbnailImage || mergedImages[0] || '',
      galleryImages: mergedImages,
      caption,
      enable,
    };

    try {
      const url = selectedItem
        ? `/api/admin/gallery/${selectedItem.id}`
        : '/api/admin/gallery';
      const method = selectedItem ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setIsModalOpen(false);
        fetchGallery();
      }
    } catch (err) {
      console.error('Error saving gallery item:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      const res = await fetch(`/api/admin/gallery/${deleteId}`, { method: 'DELETE' });
      if (res.ok) {
        setItems((prev) => prev.filter((i) => i.id !== deleteId));
        setDeleteId(null);
      }
    } catch (err) {
      console.error('Failed to delete item:', err);
    }
  };

  const filteredItems = items.filter((item) =>
    item.eventName.toLowerCase().includes(search.toLowerCase()) ||
    (item.category && item.category.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-4">
      {/* Stripe-style Compact Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200/80">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-slate-900">
            Photo Gallery Collections
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage company albums, milestone celebrations, employee gatherings, and visual archives.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/gallery"
            target="_blank"
            className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md text-xs font-medium text-slate-700 bg-white border border-slate-200/80 hover:bg-slate-50 transition-colors shadow-2xs"
          >
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            <span>Public Gallery</span>
          </Link>
          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-xs font-medium text-white bg-[#22A9A2] hover:bg-[#1b8c86] transition-colors shadow-2xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Album</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-2.5 rounded-lg border border-slate-200/80 shadow-2xs flex items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Search albums by name or category…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-2.5 py-1 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] bg-slate-50/50 focus:bg-white text-slate-900 placeholder:text-slate-400 transition-colors"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
        </div>
        <span className="text-xs text-slate-500 font-mono">
          Total: <strong className="text-slate-800 font-mono">{items.length}</strong>
        </span>
      </div>

      {/* Stripe-style High-Density Data Table */}
      <div className="bg-white rounded-lg border border-slate-200/80 shadow-2xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-xs text-slate-500">
            <div className="w-6 h-6 border-2 border-[#22A9A2] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            Loading gallery records…
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-400">
            No albums found matching query.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/70 border-b border-slate-200/80 text-slate-500 font-semibold uppercase tracking-wider text-xs">
                <tr>
                  <th className="py-2 px-3.5">Album</th>
                  <th className="py-2 px-3.5">Category</th>
                  <th className="py-2 px-3.5">Photos Count</th>
                  <th className="py-2 px-3.5">Visibility</th>
                  <th className="py-2 px-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-2.5 px-3.5 min-w-[260px]">
                      <div className="flex items-center gap-2.5">
                        {item.thumbnailImage ? (
                          <img
                            src={item.thumbnailImage}
                            alt=""
                            className="w-9 h-9 rounded object-cover border border-slate-100 shrink-0"
                          />
                        ) : (
                          <div className="w-9 h-9 rounded bg-slate-100 text-slate-400 flex items-center justify-center shrink-0">
                            <ImageIcon className="w-4 h-4" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="font-medium text-slate-900 line-clamp-1">{item.eventName}</p>
                          {item.caption && (
                            <p className="text-slate-400 truncate max-w-sm">{item.caption}</p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 px-3.5 whitespace-nowrap">
                      <span className="inline-block px-1.5 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200/60">
                        {item.category || 'Celebrations'}
                      </span>
                    </td>
                    <td className="py-2.5 px-3.5 whitespace-nowrap font-mono text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        <Layers className="w-3 h-3 text-slate-400" />
                        {item.galleryImages?.length || 1} photos
                      </span>
                    </td>
                    <td className="py-2.5 px-3.5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-1.5 py-0.5 rounded text-xs font-mono font-medium border ${
                          item.enable
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200/60'
                            : 'bg-slate-100 text-slate-600 border-slate-200'
                        }`}
                      >
                        {item.enable ? 'Visible' : 'Hidden'}
                      </span>
                    </td>
                    <td className="py-2.5 px-3.5 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => openEditModal(item)}
                          className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded transition-colors"
                          title="Edit Album"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeleteId(item.id)}
                          className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                          title="Delete Album"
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

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-lg w-full p-4 shadow-xl border border-slate-200/80 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
              <h3 className="font-semibold text-slate-900 text-xs">
                {selectedItem ? 'Edit Album' : 'Create New Gallery Album'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-3 mt-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Album / Event Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                  placeholder="e.g. Annual Strategy Summit"
                  className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Category</label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="Celebrations & Culture, Team Highlights, Innovation"
                  className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
                />
              </div>

              <ImageUploader
                label="Album Cover / Thumbnail"
                value={thumbnailImage}
                onChange={setThumbnailImage}
                folder="gallery"
                placeholder="/media/gallery/example.webp"
                helperText="Primary cover image for the album card"
              />

              <MultiImageUploader
                label="Album Photos"
                values={galleryImages}
                onChange={setGalleryImages}
                folder="gallery"
                helperText="Upload event photos or drag multiple files into the album"
              />

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Caption / Summary</label>
                <textarea
                  rows={2}
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Brief description of the event or gathering…"
                  className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="enableToggle"
                  checked={enable}
                  onChange={(e) => setEnable(e.target.checked)}
                  className="rounded border-slate-300 text-[#22A9A2] focus:ring-[#22A9A2]"
                />
                <label htmlFor="enableToggle" className="text-xs font-medium text-slate-700">
                  Visible on public gallery page
                </label>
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
                  {saving ? 'Saving…' : 'Save Album'}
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
                <h3 className="font-semibold text-slate-900 text-xs">Delete Album?</h3>
                <p className="text-xs text-slate-500">This action cannot be undone.</p>
              </div>
            </div>
            <p className="text-xs text-slate-600">
              Are you sure you want to delete this gallery album from the website?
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
