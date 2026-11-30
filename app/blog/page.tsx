'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  Clock, 
  Calendar, 
  Search, 
  BookOpen,
  X,
  Tag
} from 'lucide-react';
import { motion } from 'motion/react';
import { AtmosphericBackground } from '@/components/brand';
import { MOTION } from '@/lib/motion';
import { Eyebrow } from '@/components/brand/Eyebrow';
import { handleSpotlightMove } from '@/lib/spotlight';

interface BlogPostRecord {
  id: string;
  slug: string;
  title: string;
  author: string | null;
  excerpt: string | null;
  readingTime: string | null;
  categoryName: string | null;
  tags: string[];
  thumbnailImage: string | null;
  mainImage: string | null;
  publishDate: string;
  isFeatured: boolean;
}

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPostRecord[]>([]);
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    async function loadBlogs() {
      try {
        const res = await fetch('/api/public/blogs');
        if (res.ok) {
          const data = await res.json();
          setPosts(data.posts || []);
          setCategories(data.categories || []);
        }
      } catch (err) {
        console.error('Failed to load blogs:', err);
      } finally {
        setLoading(false);
      }
    }
    loadBlogs();
  }, []);

  const categoryNames = useMemo(() => {
    return ['All', ...categories.map((c) => c.name)];
  }, [categories]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.categoryName === selectedCategory;
      const matchesSearch =
        searchQuery === '' ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (post.excerpt && post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())) ||
        post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

  const featuredPost = useMemo(() => {
    return posts.find((p) => p.isFeatured) || posts[0];
  }, [posts]);

  return (
    <div className="relative min-h-screen bg-[#050B17] text-[#F4F7FA] overflow-x-hidden">
      <AtmosphericBackground variant="subtle" />

      {/* Main Expansive Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 space-y-10 sm:space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 relative z-10">
          <div>
            <Eyebrow variant="dark" icon={<BookOpen className="w-3.5 h-3.5 text-[#22A9A2]" />}>
              Editorial Perspectives &amp; Market Insights
            </Eyebrow>
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
            Enterprise Perspectives &amp; Awards
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal max-w-2xl mx-auto">
            Deep dives on SAP Clean Core migrations, embedded generative AI, Single Touch Payroll Phase 2 compliance, and award recognitions from our global team.
          </p>
        </div>

        {/* Featured Lead Post */}
        {featuredPost && (
          <div
            onPointerMove={handleSpotlightMove}
            className="linear-spotlight relative z-10 p-5 sm:p-6 rounded-2xl liquid-glass hover:border-[#22A9A2]/45 transition-all duration-300 group overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#54F0E4] px-2.5 py-0.5 rounded-full bg-[#22A9A2]/15 border border-[#22A9A2]/30">
                    Featured · {featuredPost.categoryName || 'Insight'}
                  </span>
                  <span className="text-xs text-slate-300 flex items-center gap-1.5 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-[#22A9A2]" />
                    {new Date(featuredPost.publishDate).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                  <span className="text-xs text-slate-300 flex items-center gap-1.5 font-medium">
                    <Clock className="w-3.5 h-3.5 text-[#22A9A2]" />
                    {featuredPost.readingTime || '5 min read'}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#54F0E4] transition-colors leading-tight">
                  {featuredPost.title}
                </h2>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal line-clamp-3">
                  {featuredPost.excerpt}
                </p>

                <div className="pt-1">
                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] font-semibold text-xs transition-all shadow-[0_0_15px_rgba(34,169,162,0.3)] cursor-pointer"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </Link>
                </div>
              </div>

              {featuredPost.mainImage && (
                <div className="lg:col-span-5 relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-900/60 border border-white/10">
                  <img
                    src={featuredPost.mainImage}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Full-Width Filter and Search Bar */}
        <div className="relative z-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#081322]/68 border border-white/[0.10] backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            {categoryNames.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium tracking-normal transition-colors whitespace-nowrap cursor-pointer shrink-0 ${
                    isSelected
                      ? 'text-[#041817] font-semibold'
                      : 'text-slate-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.06]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="blog-cat-pill"
                      transition={MOTION.springs.snappy}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-gradient-to-b from-[#25BFB7] to-[#1A948E] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3)]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-80 shrink-0">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search perspectives, tags..."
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

        {/* Editorial Posts Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-80 rounded-2xl bg-white/[0.03] animate-pulse border border-white/5" />
            ))}
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="text-center py-20 p-8 rounded-2xl bg-white/[0.02] border border-white/10">
            <BookOpen className="w-12 h-12 text-slate-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">No articles found</h3>
            <p className="text-xs text-slate-400 mt-1">Try another category or search keyword.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 relative z-10">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/50 hover:bg-white/[0.04] transition-all duration-300 flex flex-col justify-between group overflow-hidden"
              >
                <div className="space-y-3 relative z-10">
                  {post.thumbnailImage && (
                    <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden bg-slate-900/60 mb-1.5">
                      <img
                        src={post.thumbnailImage}
                        alt={post.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#22A9A2]/15 text-[#54F0E4] border border-[#22A9A2]/30">
                      {post.categoryName || 'Insight'}
                    </span>
                    <span className="text-xs text-slate-400 font-sans">
                      {post.readingTime || '5 min read'}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-[#54F0E4] transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed font-normal line-clamp-3">
                    {post.excerpt}
                  </p>

                  {post.tags && post.tags.length > 0 && (
                    <div className="pt-2 flex flex-wrap gap-1.5 border-t border-white/[0.08]">
                      {post.tags.slice(0, 3).map((tag, i) => (
                        <span key={i} className="text-xs text-slate-400 font-sans px-2 py-0.5 rounded bg-white/[0.04]">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-3 mt-3 border-t border-white/[0.08] flex items-center justify-between relative z-10">
                  <span className="text-xs text-slate-400 font-sans">
                    {new Date(post.publishDate).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-xs font-semibold text-[#22A9A2] group-hover:text-[#54F0E4] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform shrink-0" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
