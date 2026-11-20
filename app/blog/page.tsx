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
import { AtmosphericBackground } from '@/components/brand';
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
    <div className="relative min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 bg-transparent text-[#F4F7FA]">
      <AtmosphericBackground variant="subtle" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-mono font-semibold">
          <BookOpen className="w-3.5 h-3.5 text-[#22A9A2]" />
          <span>INK IT Solutions Editorial &amp; Insights</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#F4F7FA] tracking-tight leading-tight">
          Enterprise Perspectives, Architecture &amp; Awards
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Deep dives on SAP Clean Core migrations, embedded generative AI, Single Touch Payroll Phase 2 compliance, and award recognitions from our global consulting team.
        </p>
      </div>

      {/* Featured Lead Post */}
      {featuredPost && (
        <div className="relative z-10 p-8 sm:p-12 rounded-3xl bg-black/75 border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl overflow-hidden group">
          <div className="ambient-glow-teal -top-20 -right-20 opacity-20" />

          <div className="space-y-4 max-w-3xl relative z-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#65DCD0] px-3 py-1 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30">
                Featured · {featuredPost.category}
              </span>
              <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5 font-medium">
                <Calendar className="w-3.5 h-3.5 text-[#22A9A2]" />
                {featuredPost.date}
              </span>
              <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5 font-medium">
                <Clock className="w-3.5 h-3.5 text-[#22A9A2]" />
                {featuredPost.readTime}
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#F4F7FA] group-hover:text-[#65DCD0] transition-colors leading-tight">
              {featuredPost.title}
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {featuredPost.summary}
            </p>

            <div className="pt-2">
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] font-bold text-xs tracking-wide transition-all shadow-[0_0_20px_rgba(34,169,162,0.3)] cursor-pointer"
              >
                <span>Read Full Article</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4 p-3 rounded-2xl bg-black/70 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {blogCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#22A9A2] text-[#050B17] font-bold shadow-[0_0_15px_rgba(34,169,162,0.35)]'
                  : 'text-slate-300 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/5'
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
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-black/60 border border-white/10 text-[#F4F7FA] text-xs placeholder-slate-500 focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2]"
          />
        </div>
      </div>

      {/* Editorial Posts Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        <AnimatePresence>
          {filteredPosts.map((post) => (
            <motion.article
              layout
              key={post.slug}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: MOTION.durations.base, ease: MOTION.easings.smooth }}
              className="relative p-6 sm:p-7 rounded-2xl bg-black/65 border border-white/10 hover:border-[#22A9A2]/50 backdrop-blur-xl transition-all flex flex-col justify-between group shadow-[0_15px_35px_rgba(0,0,0,0.7)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.9)] overflow-hidden"
            >
              <LiquidRippleCanvas color="#22A9A2" />
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#65DCD0] px-2 py-0.5 rounded bg-[#22A9A2]/10 border border-[#22A9A2]/30">
                    {post.category}
                  </span>
                  <span className="text-xs font-mono text-slate-400 font-medium">
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#F4F7FA] group-hover:text-[#65DCD0] transition-colors leading-snug">
                  {post.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {post.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {post.tags.slice(0, 2).map((tag, i) => (
                    <span key={i} className="text-xs font-mono text-slate-400 px-2 py-0.5 rounded bg-white/[0.04] border border-white/8">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-4 border-t border-white/8 flex items-center justify-between relative z-10">
                <span className="text-xs font-mono text-slate-400 font-medium">
                  {post.date}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-xs font-semibold text-[#22A9A2] group-hover:text-[#65DCD0] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Read Story</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
                </Link>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
