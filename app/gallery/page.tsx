'use client';

import React, { useState, useMemo, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { 
  Images, 
  Search, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  Calendar, 
  Tag, 
  Sparkles 
} from 'lucide-react';
import { AtmosphericBackground } from '@/components/brand';
import { Eyebrow } from '@/components/brand/Eyebrow';
import { ConsultationSection } from '@/components/ConsultationSection';

interface GalleryItemData {
  id: string;
  eventName: string;
  category: string | null;
  galleryImages: string[];
  thumbnailImage: string | null;
  caption: string | null;
  displayOrder: number;
}

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryItemData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Lightbox state
  const [activeItem, setActiveItem] = useState<GalleryItemData | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch('/api/public/gallery');
        if (res.ok) {
          const data = await res.json();
          setItems(data);
        }
      } catch (err) {
        console.error('Failed to load gallery items:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const categories = useMemo(() => {
    const cats = new Set<string>();
    items.forEach((it) => {
      if (it.category) cats.add(it.category);
    });
    return ['All', ...Array.from(cats)];
  }, [items]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchSearch =
        searchQuery === '' ||
        item.eventName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.caption && item.caption.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchSearch;
    });
  }, [items, selectedCategory, searchQuery]);

  const openLightbox = (item: GalleryItemData, imgIndex: number = 0) => {
    setActiveItem(item);
    setActiveImageIndex(imgIndex);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = useCallback(() => {
    setActiveItem(null);
    setActiveImageIndex(0);
    document.body.style.overflow = '';
  }, []);

  const nextImage = useCallback(() => {
    if (!activeItem || !activeItem.galleryImages.length) return;
    setActiveImageIndex((prev) => (prev + 1) % activeItem.galleryImages.length);
  }, [activeItem]);

  const prevImage = useCallback(() => {
    if (!activeItem || !activeItem.galleryImages.length) return;
    setActiveImageIndex((prev) => (prev - 1 + activeItem.galleryImages.length) % activeItem.galleryImages.length);
  }, [activeItem]);

  // Keyboard navigation
  useEffect(() => {
    if (!activeItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeItem, closeLightbox, nextImage, prevImage]);

  return (
    <div className="relative min-h-screen bg-[#050B17] text-[#F4F7FA] overflow-x-hidden">
      <AtmosphericBackground variant="subtle" />

      {/* Main Expansive Container */}
      <div className="relative z-10 w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 pt-28 sm:pt-32 pb-24 space-y-12 sm:space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto space-y-4 relative z-10">
          <div>
            <Eyebrow variant="dark" icon={<Images className="w-3.5 h-3.5 text-[#22A9A2]" />}>
              Corporate Moments &amp; Celebrations
            </Eyebrow>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white tracking-tight leading-[1.08]">
            Life, Culture &amp; Milestones
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed font-normal max-w-3xl mx-auto">
            Explore authentic moments from our project go-lives, annual galas, global leadership summits, and team culture across Australia, APAC, and North America.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="relative z-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 p-3 sm:p-4 rounded-xl bg-white/[0.02] border border-white/10 backdrop-blur-md">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium tracking-normal transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-[#22A9A2] text-[#050B17] font-semibold shadow-[0_0_15px_rgba(34,169,162,0.35)]'
                    : 'text-slate-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.06] border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80 shrink-0">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search albums, events, captions..."
              className="w-full pl-9 pr-8 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-white text-xs placeholder-slate-400 focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-72 rounded-2xl bg-white/[0.03] animate-pulse border border-white/5" />
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-20 p-8 rounded-2xl bg-white/[0.02] border border-white/10">
            <Images className="w-12 h-12 text-slate-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">No gallery items found</h3>
            <p className="text-xs text-slate-400 mt-1">Try adjusting your search query or category filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 relative z-10">
            {filteredItems.map((item) => {
              const displayImage = item.thumbnailImage || item.galleryImages[0] || '/brand/wave.svg';
              const imageCount = item.galleryImages.length;

              return (
                <div
                  key={item.id}
                  onClick={() => openLightbox(item, 0)}
                  className="group relative rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/50 overflow-hidden cursor-pointer transition-all duration-300 flex flex-col justify-between hover:shadow-[0_0_25px_rgba(34,169,162,0.15)]"
                >
                  {/* Image container */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900/40">
                    <img
                      src={displayImage}
                      alt={item.eventName}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050B17] via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                    
                    {/* Badge: Photo count */}
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#050B17]/80 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-[#54F0E4] flex items-center gap-1.5 shadow-lg">
                      <Images className="w-3 h-3 text-[#22A9A2]" />
                      <span>{imageCount} {imageCount === 1 ? 'Photo' : 'Photos'}</span>
                    </div>

                    {/* Hover expand overlay icon */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      <div className="w-10 h-10 rounded-full bg-[#22A9A2] text-[#050B17] flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                        <Maximize2 className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  {/* Caption & details */}
                  <div className="p-4 sm:p-5 space-y-2 border-t border-white/[0.06]">
                    <div className="flex items-center justify-between text-[11px] text-[#22A9A2] font-semibold uppercase tracking-wider">
                      <span>{item.category || 'Event'}</span>
                      <span className="text-slate-500">#{item.displayOrder}</span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-[#54F0E4] transition-colors line-clamp-2 leading-snug">
                      {item.eventName}
                    </h3>
                    {item.caption && (
                      <p className="text-xs text-slate-400 line-clamp-1 font-normal">
                        {item.caption}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Consultation Section */}
        <section id="consultation" className="relative z-10 pt-8 border-t border-white/10">
          <ConsultationSection />
        </section>

      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6 text-white animate-in fade-in duration-200"
          onClick={closeLightbox}
        >
          {/* Top Bar */}
          <div 
            className="flex items-center justify-between w-full max-w-6xl mx-auto pb-4 border-b border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-0.5">
              <h2 className="text-sm sm:text-base font-bold text-white">
                {activeItem.eventName}
              </h2>
              <p className="text-xs text-[#22A9A2]">
                Photo {activeImageIndex + 1} of {activeItem.galleryImages.length}
              </p>
            </div>

            <button
              onClick={closeLightbox}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Photo Center */}
          <div 
            className="relative flex-1 flex items-center justify-center py-4 max-w-6xl w-full mx-auto overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {activeItem.galleryImages.length > 1 && (
              <button
                onClick={prevImage}
                className="absolute left-2 sm:left-4 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-[#22A9A2] hover:text-[#050B17] border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
                aria-label="Previous Photo"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <div className="relative max-h-full max-w-full flex items-center justify-center">
              <img
                src={activeItem.galleryImages[activeImageIndex] || activeItem.thumbnailImage || ''}
                alt={`${activeItem.eventName} photo ${activeImageIndex + 1}`}
                className="max-h-[72vh] max-w-full object-contain rounded-lg shadow-2xl border border-white/10"
              />
            </div>

            {activeItem.galleryImages.length > 1 && (
              <button
                onClick={nextImage}
                className="absolute right-2 sm:right-4 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-[#22A9A2] hover:text-[#050B17] border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
                aria-label="Next Photo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Bottom Thumbnails Strip */}
          {activeItem.galleryImages.length > 1 && (
            <div 
              className="w-full max-w-6xl mx-auto pt-4 border-t border-white/10 flex items-center gap-2 overflow-x-auto py-2 scrollbar-none"
              onClick={(e) => e.stopPropagation()}
            >
              {activeItem.galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    activeImageIndex === idx
                      ? 'border-[#22A9A2] scale-105 shadow-[0_0_10px_#22A9A2]'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumb" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
