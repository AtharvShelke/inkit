'use client';

import { useState } from 'react';
import Link from 'next/link';
import { blogPostsData, blogCategories } from '@/data/blog';
import { 
  ArrowRight, 
  Clock, 
  Calendar, 
  Search, 
  BookOpen 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LiquidRippleCanvas } from '@/components/LiquidRippleCanvas';
import { MOTION } from '@/lib/motion';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredPosts = blogPostsData.filter((post) => {
    const matchesCategory =
      selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredPost = blogPostsData.find((p) => p.featured) || blogPostsData[0];

  return (
    <div className="relative min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 bg-transparent text-[#18181b]">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00a397]/10 border border-[#00a397]/20 text-[#00a397] text-xs font-mono font-semibold">
          <BookOpen className="w-3.5 h-3.5" />
          <span>INK IT Solutions Editorial & Insights</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#18181b] tracking-tight leading-tight">
          Enterprise Perspectives, Architecture & Awards
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Deep dives on SAP Clean Core migrations, embedded generative AI, Single Touch Payroll Phase 2 compliance, and award recognitions from our global consulting team.
        </p>
      </div>

      {/* Featured Lead Post */}
      {featuredPost && (
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#f8fcfb] via-[#ffffff] to-[#f4f8f6] border border-black/[0.08] shadow-[0_20px_50px_-15px_rgba(0,163,151,0.1)] relative overflow-hidden group">
          <div className="ambient-glow-teal -top-20 -right-20 opacity-20" />

          <div className="space-y-4 max-w-3xl relative z-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#00a397] px-3 py-1 rounded-full bg-[#00a397]/10 border border-[#00a397]/20">
                Featured · {featuredPost.category}
              </span>
              <span className="text-xs font-mono text-slate-500 flex items-center gap-1.5 font-medium">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                {featuredPost.date}
              </span>
              <span className="text-xs font-mono text-slate-500 flex items-center gap-1.5 font-medium">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                {featuredPost.readTime}
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18181b] group-hover:text-[#00a397] transition-colors leading-tight">
              {featuredPost.title}
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {featuredPost.summary}
            </p>

            <div className="pt-2">
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00a397] hover:bg-[#008f84] text-white font-semibold text-xs tracking-wide transition-all shadow-[0_4px_15px_rgba(0,163,151,0.3)] cursor-pointer"
              >
                <span>Read Full Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-3 rounded-2xl bg-[#f8f7f4] border border-black/[0.08] shadow-2xs">
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {blogCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#00a397] text-white shadow-[0_4px_15px_rgba(0,163,151,0.3)]'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-black/[0.04]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search insights, tags..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-white border border-black/[0.1] text-slate-800 text-xs placeholder-slate-400 focus:outline-none focus:border-[#00a397] focus:ring-1 focus:ring-[#00a397]"
          />
        </div>
      </div>

      {/* Editorial Posts Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredPosts.map((post) => (
            <motion.article
              layout
              key={post.slug}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: MOTION.durations.base, ease: MOTION.easings.smooth }}
              className="relative p-6 sm:p-7 rounded-2xl bg-white border border-black/[0.08] hover:border-[#00a397]/40 transition-all flex flex-col justify-between group shadow-[0_10px_30px_-10px_rgba(0,0,0,0.04)] overflow-hidden"
            >
              <LiquidRippleCanvas color="#00a397" />
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#00a397] px-2 py-0.5 rounded bg-[#00a397]/10 border border-[#00a397]/20">
                    {post.category}
                  </span>
                  <span className="text-xs font-mono text-slate-500 font-medium">
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#00a397] transition-colors leading-snug">
                  {post.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {post.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {post.tags.slice(0, 2).map((tag, i) => (
                    <span key={i} className="text-[10px] font-mono text-slate-600 px-2 py-0.5 rounded bg-[#f5f4f0] border border-black/[0.04]">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-4 border-t border-black/[0.06] flex items-center justify-between relative z-10">
                <span className="text-[11px] font-mono text-slate-500 font-medium">
                  {post.date}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-xs font-semibold text-[#00a397] group-hover:text-[#008f84] inline-flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>Read Story</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
