'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Clock,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import { AtmosphericBackground, Eyebrow, SpatialDivider } from '@/components/brand';
import { MaskLines } from '@/components/motion';
import { ConsultationSection } from '@/components/ConsultationSection';
import { MOTION } from '@/lib/motion';

interface BlogRecord {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  categoryName: string | null;
  tags: string[];
  publishDate: string | null;
  readingTime: string | null;
  readTime?: string | null;
  author: string | null;
  thumbnailImage: string | null;
  mainImage: string | null;
  isFeatured: boolean;
}

interface CategoryRecord {
  id: string;
  name: string;
  slug: string;
}

function isPressOrAward(post: BlogRecord): boolean {
  const hay = `${post.categoryName || ''} ${(post.tags || []).join(' ')} ${post.title}`.toLowerCase();
  return (
    hay.includes('press') ||
    hay.includes('award') ||
    hay.includes('recognition') ||
    hay.includes('news') ||
    hay.includes('announcement')
  );
}

export default function BlogIndexPage() {
  const [posts, setPosts] = useState<BlogRecord[]>([]);
  const [categories, setCategories] = useState<CategoryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [contentKind, setContentKind] = useState<'all' | 'articles' | 'press'>('all');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');

  const loadBlogs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/public/blogs');
      if (!res.ok) throw new Error('Unable to load articles right now.');
      const data = await res.json();
      setPosts(Array.isArray(data.posts) ? data.posts : []);
      setCategories(Array.isArray(data.categories) ? data.categories : []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load blog posts.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/public/blogs')
      .then(async (res) => {
        if (!res.ok) throw new Error('Unable to load articles right now.');
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        setPosts(Array.isArray(data.posts) ? data.posts : []);
        setCategories(Array.isArray(data.categories) ? data.categories : []);
      })
      .catch((err: unknown) => {
        if (active) setError(err instanceof Error ? err.message : 'Failed to load blog posts.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((p) => {
      const pressFlag = isPressOrAward(p);
      if (contentKind === 'press' && !pressFlag) return false;
      if (contentKind === 'articles' && pressFlag) return false;
      if (selectedCategory !== 'All' && p.categoryName !== selectedCategory) return false;
      if (q) {
        const hay = `${p.title} ${p.excerpt || ''} ${p.categoryName || ''} ${(p.tags || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [posts, contentKind, selectedCategory, search]);

  const featuredSpotlight = useMemo(
    () => posts.find((p) => p.isFeatured) || posts[0] || null,
    [posts]
  );

  return (
    <div className="relative min-h-screen bg-[#050B17] text-[#F4F7FA] overflow-x-hidden">
      <AtmosphericBackground variant="subtle" intensity="medium" />

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-14 space-y-10">
        {/* Header */}
        <section className="text-center max-w-3xl mx-auto space-y-3">
          <Eyebrow
            className="justify-center"
            variant="dark"
            icon={<BookOpen className="w-3.5 h-3.5 text-[#22A9A2]" />}
          >
            Editorial Perspectives &amp; Market Insights
          </Eyebrow>
          <MaskLines
            as="h1"
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-[1.15]"
          >
            Enterprise Perspectives &amp; Awards
          </MaskLines>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal max-w-2xl mx-auto">
            Deep dives on SAP Clean Core migrations, embedded generative AI, Single Touch Payroll Phase 2 compliance, and official press releases &amp; awards from our global team.
          </p>
        </section>

        {/* Featured Spotlight */}
        {!loading &&
          !error &&
          featuredSpotlight &&
          contentKind === 'all' &&
          selectedCategory === 'All' &&
          !search && (
            <section className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/40 transition-all group overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center">
                <div className="lg:col-span-7 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-[#54F0E4] px-2.5 py-0.5 rounded-full bg-[#22A9A2]/15 border border-[#22A9A2]/30">
                      {isPressOrAward(featuredSpotlight) ? (
                        <>
                          <Award className="w-3.5 h-3.5" /> Press &amp; Recognition
                        </>
                      ) : (
                        `Featured · ${featuredSpotlight.categoryName || 'Insight'}`
                      )}
                    </span>
                    {featuredSpotlight.publishDate && (
                      <span className="text-slate-300 flex items-center gap-1.5 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-[#22A9A2]" />
                        {new Date(featuredSpotlight.publishDate).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    )}
                    <span className="text-slate-300 flex items-center gap-1.5 font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#22A9A2]" />
                      {featuredSpotlight.readingTime || featuredSpotlight.readTime || '5 min read'}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-3xl font-bold text-white group-hover:text-[#54F0E4] transition-colors leading-snug">
                    <Link href={`/blog/${featuredSpotlight.slug}`}>{featuredSpotlight.title}</Link>
                  </h2>

                  {featuredSpotlight.excerpt && (
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                      {featuredSpotlight.excerpt}
                    </p>
                  )}

                  <div className="pt-1">
                    <Link
                      href={`/blog/${featuredSpotlight.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#22A9A2] group-hover:text-[#54F0E4] transition-colors"
                    >
                      <span>Read Featured Brief</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>

                {(featuredSpotlight.mainImage || featuredSpotlight.thumbnailImage) && (
                  <div className="lg:col-span-5 relative aspect-[16/9] rounded-xl overflow-hidden bg-slate-900/60 border border-white/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={(featuredSpotlight.mainImage || featuredSpotlight.thumbnailImage)!}
                      alt={featuredSpotlight.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050B17]/60 via-transparent to-transparent" />
                  </div>
                )}
              </div>
            </section>
          )}

        {/* Filter Bar */}
        <section className="p-3 sm:p-4 rounded-xl bg-white/[0.02] border border-white/10 backdrop-blur-md flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex p-0.5 rounded-lg bg-white/[0.03] border border-white/10">
              {(
                [
                  { id: 'all', label: 'All Insights' },
                  { id: 'articles', label: 'Technical Articles' },
                  { id: 'press', label: 'Press & Awards' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setContentKind(tab.id)}
                  className={`px-3 py-1.5 rounded text-xs font-medium cursor-pointer transition-all ${
                    contentKind === tab.id
                      ? 'bg-[#22A9A2] text-[#050B17] font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {categories.length > 0 && (
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('All')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                    selectedCategory === 'All'
                      ? 'bg-[#22A9A2]/20 text-[#54F0E4] border border-[#22A9A2]'
                      : 'bg-white/[0.03] text-slate-300 border border-white/5 hover:text-white'
                  }`}
                >
                  All Topics
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer ${
                      selectedCategory === cat.name
                        ? 'bg-[#22A9A2]/20 text-[#54F0E4] border border-[#22A9A2]'
                        : 'bg-white/[0.03] text-slate-300 border border-white/5 hover:text-white'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search perspectives, tags..."
              className="w-full pl-9 pr-8 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-white text-xs placeholder-slate-400 focus:outline-none focus:border-[#22A9A2]"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </section>

        {/* Animated Posts Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-80 rounded-xl bg-white/[0.03] animate-pulse border border-white/5"
              />
            ))}
          </div>
        ) : error ? (
          <div className="p-10 rounded-2xl bg-white/[0.02] border border-red-500/30 text-center space-y-3">
            <p className="text-sm text-red-200">{error}</p>
            <button
              type="button"
              onClick={loadBlogs}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#22A9A2] text-[#050B17] text-xs font-semibold cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 p-8 rounded-2xl bg-white/[0.02] border border-white/10">
            <BookOpen className="w-10 h-10 text-slate-500 mx-auto mb-3" />
            <h2 className="text-lg font-bold text-white">No articles found</h2>
            <p className="text-xs text-slate-400 mt-1">Try another category or search keyword.</p>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((post) => {
                const img = post.thumbnailImage || post.mainImage;
                return (
                  <motion.article
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: MOTION.durations.base, ease: MOTION.easings.smooth }}
                    key={post.id}
                    className="p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/50 hover:bg-white/[0.04] hover:shadow-[0_0_25px_rgba(34,169,162,0.12)] transition-all duration-300 flex flex-col justify-between group overflow-hidden"
                  >
                    <div className="space-y-3">
                      {img && (
                        <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden bg-slate-900/60">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={img}
                            alt={post.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold px-2 py-0.5 rounded-full bg-[#22A9A2]/15 text-[#54F0E4] border border-[#22A9A2]/30">
                          {post.categoryName || 'Insight'}
                        </span>
                        <span className="text-slate-400">
                          {post.readingTime || post.readTime || '5 min read'}
                        </span>
                      </div>

                      <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-[#54F0E4] transition-colors leading-snug line-clamp-2">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>

                      {post.excerpt && (
                        <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                          {post.excerpt}
                        </p>
                      )}

                      {post.tags && post.tags.length > 0 && (
                        <div className="pt-2 flex flex-wrap gap-1.5 border-t border-white/[0.08]">
                          {post.tags.slice(0, 3).map((tag, i) => (
                            <span
                              key={i}
                              className="text-xs text-slate-400 px-2 py-0.5 rounded bg-white/[0.04]"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="pt-3 mt-3 border-t border-white/[0.08] flex items-center justify-between text-xs">
                      <span className="text-slate-400">
                        {post.publishDate
                          ? new Date(post.publishDate).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })
                          : 'INK IT Insights'}
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="font-semibold text-[#22A9A2] group-hover:text-[#54F0E4] inline-flex items-center gap-1 transition-colors"
                      >
                        <span>Read Article</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        <SpatialDivider />
        <ConsultationSection />
      </main>
    </div>
  );
}
