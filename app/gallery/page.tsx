'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  Image as ImageIcon,
  Images,
  MapPin,
  Maximize2,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import { AtmosphericBackground, Eyebrow, SpatialDivider } from '@/components/brand';
import { MaskLines } from '@/components/motion';
import { ConsultationSection } from '@/components/ConsultationSection';

interface GalleryPhotoRecord {
  id: string;
  eventName: string;
  category: string | null;
  galleryImages: string[];
  thumbnailImage: string | null;
  caption: string | null;
  description: string | null;
  displayOrder: number;
  createdAt: string;
}

interface AlbumRecord {
  id: string;
  title: string;
  slug: string;
  eventType: string | null;
  shortDescription: string | null;
  location: string | null;
  eventDateTime: string | null;
  mainImage: string | null;
  thumbnailImage: string | null;
  galleryImages: string[];
}

interface LightboxEntry {
  src: string;
  title: string;
  caption?: string | null;
  category?: string | null;
}

export default function GalleryPage() {
  const [viewMode, setViewMode] = useState<'photos' | 'albums'>('photos');
  const [photos, setPhotos] = useState<GalleryPhotoRecord[]>([]);
  const [albums, setAlbums] = useState<AlbumRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [lightboxItems, setLightboxItems] = useState<LightboxEntry[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const loadGallery = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/public/gallery?mode=unified');
      if (!res.ok) throw new Error('Unable to load media gallery.');
      const data = await res.json();
      setPhotos(Array.isArray(data.photos) ? data.photos : []);
      setAlbums(Array.isArray(data.albums) ? data.albums : []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to fetch gallery media.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/public/gallery?mode=unified')
      .then(async (res) => {
        if (!res.ok) throw new Error('Unable to load media gallery.');
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        setPhotos(Array.isArray(data.photos) ? data.photos : []);
        setAlbums(Array.isArray(data.albums) ? data.albums : []);
      })
      .catch((err: unknown) => {
        if (active) setError(err instanceof Error ? err.message : 'Failed to fetch gallery media.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (lightboxIdx === null || lightboxItems.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? 0 : (prev + 1) % lightboxItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? 0 : (prev - 1 + lightboxItems.length) % lightboxItems.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, lightboxItems.length]);

  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    for (const p of photos) if (p.category) set.add(p.category);
    for (const a of albums) if (a.eventType) set.add(a.eventType);
    return Array.from(set);
  }, [photos, albums]);

  const years = useMemo(() => {
    const set = new Set<string>(['All']);
    for (const p of photos) if (p.createdAt) set.add(String(new Date(p.createdAt).getFullYear()));
    for (const a of albums) if (a.eventDateTime) set.add(String(new Date(a.eventDateTime).getFullYear()));
    return Array.from(set);
  }, [photos, albums]);

  const filteredPhotoCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return photos.filter((p) => {
      const catOk = selectedCategory === 'All' || p.category === selectedCategory;
      const yearStr = p.createdAt ? String(new Date(p.createdAt).getFullYear()) : '';
      const yearOk = selectedYear === 'All' || yearStr === selectedYear;
      const qOk =
        !q ||
        p.eventName.toLowerCase().includes(q) ||
        (p.caption || '').toLowerCase().includes(q) ||
        (p.category || '').toLowerCase().includes(q);
      return catOk && yearOk && qOk;
    });
  }, [photos, selectedCategory, selectedYear, searchQuery]);

  const filteredAlbums = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return albums.filter((a) => {
      const catOk = selectedCategory === 'All' || a.eventType === selectedCategory;
      const yearStr = a.eventDateTime ? String(new Date(a.eventDateTime).getFullYear()) : '';
      const yearOk = selectedYear === 'All' || yearStr === selectedYear;
      const qOk =
        !q ||
        a.title.toLowerCase().includes(q) ||
        (a.shortDescription || '').toLowerCase().includes(q) ||
        (a.location || '').toLowerCase().includes(q);
      return catOk && yearOk && qOk;
    });
  }, [albums, selectedCategory, selectedYear, searchQuery]);

  const openPhotoItemLightbox = (item: GalleryPhotoRecord) => {
    const imgs = item.galleryImages?.length
      ? item.galleryImages
      : item.thumbnailImage
        ? [item.thumbnailImage]
        : [];
    const entries = imgs.map((src) => ({
      src,
      title: item.eventName,
      caption: item.caption || item.description,
      category: item.category,
    }));
    if (entries.length > 0) {
      setLightboxItems(entries);
      setLightboxIdx(0);
    }
  };

  const openAlbumLightbox = (album: AlbumRecord) => {
    const imgs = Array.from(
      new Set([
        ...(album.mainImage ? [album.mainImage] : []),
        ...(album.thumbnailImage ? [album.thumbnailImage] : []),
        ...(album.galleryImages || []),
      ])
    );
    const entries = imgs.map((src) => ({
      src,
      title: album.title,
      caption: album.shortDescription,
      category: album.eventType,
    }));
    if (entries.length > 0) {
      setLightboxItems(entries);
      setLightboxIdx(0);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050B17] text-[#F4F7FA] overflow-x-hidden">
      <AtmosphericBackground variant="subtle" intensity="medium" />

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-14 space-y-10">
        {/* Header */}
        <section className="text-center max-w-3xl mx-auto space-y-3">
          <Eyebrow
            className="justify-center"
            variant="dark"
            icon={<Images className="w-3.5 h-3.5 text-[#22A9A2]" />}
          >
            Corporate Moments &amp; Celebrations
          </Eyebrow>
          <MaskLines
            as="h1"
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-[1.15]"
          >
            Life, Culture &amp; Milestones
          </MaskLines>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal max-w-2xl mx-auto">
            Explore authentic moments from SAP customer summits, go-live celebrations, annual galas, and engineering hubs across Australia, APAC, and North America.
          </p>
        </section>

        {/* Controls Bar */}
        <section className="p-3 sm:p-4 rounded-xl bg-white/[0.02] border border-white/10 backdrop-blur-md space-y-3">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <div
                className="inline-flex p-0.5 rounded-lg bg-white/[0.03] border border-white/10"
                role="tablist"
                aria-label="Gallery view mode"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'photos'}
                  onClick={() => setViewMode('photos')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium cursor-pointer transition-all ${
                    viewMode === 'photos'
                      ? 'bg-[#22A9A2] text-[#050B17] font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Photo Highlights ({filteredPhotoCards.length})</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'albums'}
                  onClick={() => setViewMode('albums')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium cursor-pointer transition-all ${
                    viewMode === 'albums'
                      ? 'bg-[#22A9A2] text-[#050B17] font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <FolderOpen className="w-3.5 h-3.5" />
                  <span>Event Albums ({filteredAlbums.length})</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer transition-all ${
                      selectedCategory === cat
                        ? 'bg-[#22A9A2]/20 text-[#54F0E4] border border-[#22A9A2]'
                        : 'text-slate-300 hover:text-white bg-white/[0.03] border border-white/5'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {years.length > 1 && (
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  aria-label="Filter by year"
                  className="px-3 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-xs text-slate-200"
                >
                  {years.map((yr) => (
                    <option key={yr} value={yr} className="bg-[#050B17] text-white">
                      {yr === 'All' ? 'All Years' : yr}
                    </option>
                  ))}
                </select>
              )}

              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search albums, events, captions..."
                  className="w-full pl-9 pr-8 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-white text-xs placeholder-slate-400 focus:outline-none focus:border-[#22A9A2]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <Link
                href="/life-at-inkit"
                className="text-xs font-semibold text-[#54F0E4] hover:underline whitespace-nowrap"
              >
                Life at INKIT →
              </Link>
            </div>
          </div>
        </section>

        {/* Gallery Content */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div
                key={n}
                className="h-72 rounded-xl bg-white/[0.03] animate-pulse border border-white/5"
              />
            ))}
          </div>
        ) : error ? (
          <div className="p-10 rounded-2xl bg-white/[0.02] border border-red-500/30 text-center space-y-3">
            <p className="text-sm text-red-200">{error}</p>
            <button
              type="button"
              onClick={loadGallery}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#22A9A2] text-[#050B17] text-xs font-semibold cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
          </div>
        ) : viewMode === 'photos' ? (
          filteredPhotoCards.length === 0 ? (
            <div className="text-center py-16 p-8 rounded-2xl bg-white/[0.02] border border-white/10">
              <Images className="w-10 h-10 text-slate-500 mx-auto mb-3" />
              <h2 className="text-lg font-bold text-white">No gallery items found</h2>
              <p className="text-xs text-slate-400 mt-1">
                Try adjusting your search query, category filter, or Event Albums tab.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
              {filteredPhotoCards.map((item) => {
                const displayImage =
                  item.thumbnailImage || item.galleryImages[0] || '/brand/wave.svg';
                const imageCount = Math.max(1, item.galleryImages.length);

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openPhotoItemLightbox(item)}
                    className="group relative text-left rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/50 overflow-hidden cursor-pointer transition-all duration-300 flex flex-col justify-between hover:shadow-[0_0_25px_rgba(34,169,162,0.15)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900/40">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={displayImage}
                        alt={item.eventName}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050B17] via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                      <div className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-[#050B17]/80 backdrop-blur-md border border-white/15 text-xs font-semibold text-[#54F0E4] flex items-center gap-1.5 shadow-lg">
                        <Images className="w-3 h-3 text-[#22A9A2]" />
                        <span>
                          {imageCount} {imageCount === 1 ? 'Photo' : 'Photos'}
                        </span>
                      </div>

                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        <div className="w-9 h-9 rounded-full bg-[#22A9A2] text-[#050B17] flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                          <Maximize2 className="w-4 h-4" />
                        </div>
                      </div>
                    </div>

                    <div className="p-3.5 sm:p-4 space-y-1.5 border-t border-white/[0.06] w-full">
                      <div className="flex items-center justify-between text-xs text-[#22A9A2] font-semibold uppercase tracking-wider">
                        <span>{item.category || 'Event'}</span>
                        <span className="text-slate-400 font-mono">#{item.displayOrder}</span>
                      </div>
                      <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#54F0E4] transition-colors line-clamp-2 leading-snug">
                        {item.eventName}
                      </h3>
                      {item.caption && (
                        <p className="text-xs text-slate-400 line-clamp-1 font-normal">
                          {item.caption}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )
        ) : filteredAlbums.length === 0 ? (
          <div className="text-center py-16 p-8 rounded-2xl bg-white/[0.02] border border-white/10">
            <FolderOpen className="w-10 h-10 text-slate-500 mx-auto mb-3" />
            <h2 className="text-lg font-bold text-white">No event albums published</h2>
            <p className="text-xs text-slate-400 mt-1">
              Switch to Photo Highlights or manage Life at INKIT albums in Admin.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredAlbums.map((album) => {
              const cover = album.thumbnailImage || album.mainImage || album.galleryImages?.[0];
              const count = (album.galleryImages?.length || 0) + (album.mainImage ? 1 : 0);
              return (
                <button
                  key={album.id}
                  type="button"
                  onClick={() => openAlbumLightbox(album)}
                  className="group text-left rounded-xl overflow-hidden bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/50 hover:shadow-[0_0_25px_rgba(34,169,162,0.15)] transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full bg-slate-900/50 overflow-hidden">
                      {cover ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={cover}
                          alt={album.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-500">
                          <FolderOpen className="w-10 h-10" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050B17]/80 via-transparent to-transparent" />
                      <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#050B17]/85 border border-white/15 text-xs font-mono text-[#54F0E4]">
                        {count} photos
                      </span>
                    </div>
                    <div className="p-4 space-y-1.5">
                      {album.eventType && (
                        <div className="text-xs font-mono text-[#54F0E4] uppercase">
                          {album.eventType}
                        </div>
                      )}
                      <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-[#54F0E4] transition-colors">
                        {album.title}
                      </h3>
                      {album.shortDescription && (
                        <p className="text-xs text-slate-300 line-clamp-2">
                          {album.shortDescription}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="px-4 pb-4 pt-2 border-t border-white/[0.06] flex flex-wrap items-center gap-4 text-xs text-slate-400 w-full">
                    {album.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#22A9A2]" />
                        {album.location}
                      </span>
                    )}
                    {album.eventDateTime && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#22A9A2]" />
                        {new Date(album.eventDateTime).toLocaleDateString('en-AU', {
                          year: 'numeric',
                          month: 'short',
                        })}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        <SpatialDivider />
        <ConsultationSection />
      </main>

      {/* Restored Full-Featured Modal Lightbox with Thumbnail Strip */}
      {lightboxIdx !== null && lightboxItems[lightboxIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery Lightbox"
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6 text-white"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="flex items-center justify-between gap-4 border-b border-white/10 pb-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="text-xs font-mono text-[#54F0E4] uppercase">
                {lightboxItems[lightboxIdx].category || 'Gallery'} · {lightboxIdx + 1} /{' '}
                {lightboxItems.length}
              </div>
              <div className="text-sm sm:text-base font-bold text-white">
                {lightboxItems[lightboxIdx].title}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center my-4"
            onClick={(e) => e.stopPropagation()}
          >
            {lightboxItems.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx - 1 + lightboxItems.length) % lightboxItems.length)
                }
                aria-label="Previous image"
                className="absolute left-2 sm:left-6 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightboxItems[lightboxIdx].src}
              alt={lightboxItems[lightboxIdx].title}
              className="max-h-[68vh] max-w-full object-contain rounded-lg"
            />

            {lightboxItems.length > 1 && (
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % lightboxItems.length)}
                aria-label="Next image"
                className="absolute right-2 sm:right-6 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          <div
            className="space-y-3 border-t border-white/10 pt-3"
            onClick={(e) => e.stopPropagation()}
          >
            {lightboxItems[lightboxIdx].caption && (
              <p className="text-xs sm:text-sm text-slate-300 text-center max-w-2xl mx-auto">
                {lightboxItems[lightboxIdx].caption}
              </p>
            )}
            {lightboxItems.length > 1 && (
              <div className="flex items-center justify-center gap-2 overflow-x-auto pb-1">
                {lightboxItems.map((entry, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className={`w-14 h-10 rounded overflow-hidden border transition-all cursor-pointer shrink-0 ${
                      idx === lightboxIdx
                        ? 'border-[#54F0E4] ring-2 ring-[#22A9A2]/40'
                        : 'border-white/15 opacity-55 hover:opacity-100'
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={entry.src} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
