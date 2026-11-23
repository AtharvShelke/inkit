'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  Users, 
  Calendar, 
  MapPin, 
  Sparkles, 
  Images, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Tag, 
  Award,
  Globe,
  Heart
} from 'lucide-react';
import { AtmosphericBackground } from '@/components/brand';
import { Eyebrow } from '@/components/brand/Eyebrow';
import { ConsultationSection } from '@/components/ConsultationSection';

interface LifeEventRecord {
  id: string;
  title: string;
  slug: string;
  eventType: string | null;
  shortDescription: string | null;
  longDescription: string | null;
  location: string | null;
  eventDateTime: string | null;
  mainImage: string | null;
  thumbnailImage: string | null;
  galleryImages: string[];
  tags: string | null;
}

export default function LifeAtInkitPage() {
  const [events, setEvents] = useState<LifeEventRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState<string>('All');

  // Lightbox for event photos
  const [activePhotos, setActivePhotos] = useState<string[]>([]);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [activeTitle, setActiveTitle] = useState('');

  useEffect(() => {
    async function loadEvents() {
      try {
        const res = await fetch('/api/public/life-at-inkit');
        if (res.ok) {
          const data = await res.json();
          setEvents(data);
        }
      } catch (err) {
        console.error('Failed to load life at inkit:', err);
      } finally {
        setLoading(false);
      }
    }
    loadEvents();
  }, []);

  const eventTypes = useMemo(() => {
    const types = new Set<string>();
    events.forEach((ev) => {
      if (ev.eventType) types.add(ev.eventType);
    });
    return ['All', ...Array.from(types)];
  }, [events]);

  const filteredEvents = useMemo(() => {
    if (selectedType === 'All') return events;
    return events.filter((ev) => ev.eventType === selectedType);
  }, [events, selectedType]);

  const openPhotos = (title: string, photos: string[], idx: number = 0) => {
    if (!photos || photos.length === 0) return;
    setActiveTitle(title);
    setActivePhotos(photos);
    setActivePhotoIndex(idx);
    document.body.style.overflow = 'hidden';
  };

  const closePhotos = useCallback(() => {
    setActivePhotos([]);
    setActivePhotoIndex(0);
    document.body.style.overflow = '';
  }, []);

  const nextPhoto = useCallback(() => {
    if (activePhotos.length === 0) return;
    setActivePhotoIndex((prev) => (prev + 1) % activePhotos.length);
  }, [activePhotos]);

  const prevPhoto = useCallback(() => {
    if (activePhotos.length === 0) return;
    setActivePhotoIndex((prev) => (prev - 1 + activePhotos.length) % activePhotos.length);
  }, [activePhotos]);

  useEffect(() => {
    if (activePhotos.length === 0) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePhotos();
      if (e.key === 'ArrowRight') nextPhoto();
      if (e.key === 'ArrowLeft') prevPhoto();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotos, closePhotos, nextPhoto, prevPhoto]);

  return (
    <div className="relative min-h-screen bg-[#050B17] text-[#F4F7FA] overflow-x-hidden">
      <AtmosphericBackground variant="subtle" />

      <div className="relative z-10 w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 pt-28 sm:pt-32 pb-24 space-y-12 sm:space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto space-y-4 relative z-10">
          <div>
            <Eyebrow variant="dark" icon={<Users className="w-3.5 h-3.5 text-[#22A9A2]" />}>
              People, Culture &amp; Shared Victories
            </Eyebrow>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white tracking-tight leading-[1.08]">
            Life at INK IT Solutions
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed font-normal max-w-3xl mx-auto">
            From seamless customer go-lives to annual company celebrations and continuous technical mastery, discover what powers our global community of enterprise architects.
          </p>
        </div>

        {/* Culture Pillars Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#22A9A2]/15 border border-[#22A9A2]/30 flex items-center justify-center text-[#54F0E4]">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white">Innovation with Discipline</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              We empower our consultants to push architectural boundaries while maintaining strict Clean Core standards and engineering rigor.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#22A9A2]/15 border border-[#22A9A2]/30 flex items-center justify-center text-[#54F0E4]">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white">Global Collaboration</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              Seamless synergy between on-site client teams across Melbourne, Sydney, and Adelaide, and our world-class Global Capability Centers in APAC.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#22A9A2]/15 border border-[#22A9A2]/30 flex items-center justify-center text-[#54F0E4]">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white">Authentic Recognition</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              Every major enterprise milestone and individual technical achievement is honored and recognized openly across our entire international organization.
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="relative z-10 flex items-center justify-between gap-3 p-3 sm:p-4 rounded-xl bg-white/[0.02] border border-white/10 backdrop-blur-md overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-1.5">
            {eventTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium tracking-normal transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                  selectedType === type
                    ? 'bg-[#22A9A2] text-[#050B17] font-semibold shadow-[0_0_15px_rgba(34,169,162,0.35)]'
                    : 'text-slate-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.06] border border-white/5'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <span className="text-xs text-slate-400 hidden sm:inline font-mono">
            {filteredEvents.length} Events Logged
          </span>
        </div>

        {/* Events Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-96 rounded-2xl bg-white/[0.03] animate-pulse border border-white/5" />
            ))}
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="text-center py-20 p-8 rounded-2xl bg-white/[0.02] border border-white/10">
            <Users className="w-12 h-12 text-slate-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">No events found</h3>
            <p className="text-xs text-slate-400 mt-1">Please select another event category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {filteredEvents.map((ev) => {
              const displayImg = ev.thumbnailImage || ev.mainImage || (ev.galleryImages.length > 0 ? ev.galleryImages[0] : null);
              const allImages = [
                ...(ev.mainImage ? [ev.mainImage] : []),
                ...(ev.thumbnailImage ? [ev.thumbnailImage] : []),
                ...ev.galleryImages,
              ];
              const uniqueImages = Array.from(new Set(allImages));

              return (
                <article
                  key={ev.id}
                  className="rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/40 transition-all flex flex-col justify-between overflow-hidden group shadow-lg"
                >
                  <div>
                    {displayImg ? (
                      <div 
                        onClick={() => openPhotos(ev.title, uniqueImages)}
                        className="relative aspect-[16/10] w-full bg-slate-900/60 overflow-hidden cursor-pointer border-b border-white/10"
                      >
                        <img
                          src={displayImg}
                          alt={ev.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#050B17]/85 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-[#54F0E4] uppercase">
                          {ev.eventType || 'Milestone'}
                        </div>

                        {uniqueImages.length > 1 && (
                          <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-[#050B17]/85 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-white flex items-center gap-1.5">
                            <Images className="w-3.5 h-3.5 text-[#22A9A2]" />
                            <span>{uniqueImages.length} Photos</span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="p-6 border-b border-white/10 bg-white/[0.01]">
                        <span className="text-[11px] font-semibold text-[#54F0E4] uppercase px-2.5 py-0.5 rounded-full bg-[#22A9A2]/15 border border-[#22A9A2]/30">
                          {ev.eventType || 'Company Milestone'}
                        </span>
                      </div>
                    )}

                    <div className="p-5 sm:p-6 space-y-3">
                      <div className="flex items-center gap-3 text-xs text-slate-400 font-sans">
                        {ev.eventDateTime && (
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-[#22A9A2]" />
                            {new Date(ev.eventDateTime).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </span>
                        )}
                        {ev.location && (
                          <span className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#22A9A2]" />
                            {ev.location}
                          </span>
                        )}
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#54F0E4] transition-colors leading-snug">
                        {ev.title}
                      </h3>

                      {ev.shortDescription && ev.shortDescription !== 'test' && (
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal line-clamp-3">
                          {ev.shortDescription}
                        </p>
                      )}

                      {ev.tags && (
                        <div className="pt-2 flex flex-wrap gap-1.5">
                          {ev.tags.split(',').map((t, idx) => (
                            <span key={idx} className="text-[11px] text-slate-400 font-mono px-2 py-0.5 rounded bg-white/[0.04]">
                              #{t.trim()}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {uniqueImages.length > 0 && (
                    <div className="p-5 sm:p-6 pt-0 border-t border-white/[0.06] mt-3">
                      <button
                        onClick={() => openPhotos(ev.title, uniqueImages)}
                        className="text-xs font-semibold text-[#22A9A2] group-hover:text-[#54F0E4] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Images className="w-3.5 h-3.5" />
                        <span>View Photo Album</span>
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* Careers CTA */}
        <div className="relative z-10 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-white/[0.04] to-white/[0.01] border border-white/10 text-center max-w-4xl mx-auto space-y-5">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#54F0E4] block">
            Join Our Global Team
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Ready to Imprint Your Future with INK IT?
          </h2>
          <p className="text-xs sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            We are always looking for visionary SAP architects, CX consultants, PeopleSoft engineers, and full-stack innovators to join our teams in Australia and APAC.
          </p>
          <div className="pt-2">
            <a
              href="https://careers.inkitsolutions.com.au/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] font-semibold text-xs sm:text-sm transition-all shadow-[0_0_20px_rgba(34,169,162,0.4)] cursor-pointer"
            >
              <span>Explore Open Positions</span>
            </a>
          </div>
        </div>

      </div>

      {/* Lightbox Modal */}
      {activePhotos.length > 0 && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6 text-white animate-in fade-in duration-200"
          onClick={closePhotos}
        >
          <div 
            className="flex items-center justify-between w-full max-w-6xl mx-auto pb-4 border-b border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-0.5">
              <h2 className="text-sm sm:text-base font-bold text-white">{activeTitle}</h2>
              <p className="text-xs text-[#22A9A2]">Photo {activePhotoIndex + 1} of {activePhotos.length}</p>
            </div>
            <button
              onClick={closePhotos}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div 
            className="relative flex-1 flex items-center justify-center py-4 max-w-6xl w-full mx-auto overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {activePhotos.length > 1 && (
              <button
                onClick={prevPhoto}
                className="absolute left-2 sm:left-4 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-[#22A9A2] hover:text-[#050B17] border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <img
              src={activePhotos[activePhotoIndex]}
              alt={`${activeTitle} photo ${activePhotoIndex + 1}`}
              className="max-h-[72vh] max-w-full object-contain rounded-lg shadow-2xl border border-white/10"
            />

            {activePhotos.length > 1 && (
              <button
                onClick={nextPhoto}
                className="absolute right-2 sm:right-4 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-[#22A9A2] hover:text-[#050B17] border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {activePhotos.length > 1 && (
            <div 
              className="w-full max-w-6xl mx-auto pt-4 border-t border-white/10 flex items-center gap-2 overflow-x-auto py-2 scrollbar-none"
              onClick={(e) => e.stopPropagation()}
            >
              {activePhotos.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActivePhotoIndex(idx)}
                  className={`relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    activePhotoIndex === idx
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
