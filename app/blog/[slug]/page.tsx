import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { 
  Calendar, 
  Clock, 
  User, 
  ArrowLeft, 
  ArrowRight, 
  Share2, 
  Bookmark, 
  BookOpen, 
  Tag, 
  ChevronRight 
} from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { AtmosphericBackground } from '@/components/brand';
import { Eyebrow } from '@/components/brand/Eyebrow';
import { ConsultationSection } from '@/components/ConsultationSection';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({
    where: { slug },
  });

  if (!post) {
    return { title: 'Article Not Found - INKIT SOLUTIONS' };
  }

  return {
    title: `${post.metaTitle || post.title} | INKIT SOLUTIONS`,
    description: post.metaDescription || post.excerpt || undefined,
    openGraph: {
      title: post.title,
      description: post.metaDescription || post.excerpt || undefined,
      images: post.mainImage ? [{ url: post.mainImage }] : undefined,
    },
  };
}

export default async function BlogPostDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({
    where: { slug },
    include: { category: true },
  });

  if (!post) {
    notFound();
  }

  // Get next and previous articles
  const [prevPost, nextPost, relatedPosts] = await Promise.all([
    prisma.blogPost.findFirst({
      where: {
        publishDate: { lt: post.publishDate || new Date() },
        status: 'PUBLISHED',
      },
      orderBy: { publishDate: 'desc' },
      select: { title: true, slug: true },
    }),
    prisma.blogPost.findFirst({
      where: {
        publishDate: { gt: post.publishDate || new Date() },
        status: 'PUBLISHED',
      },
      orderBy: { publishDate: 'asc' },
      select: { title: true, slug: true },
    }),
    prisma.blogPost.findMany({
      where: {
        status: 'PUBLISHED',
        slug: { not: post.slug },
        OR: [
          { categoryName: post.categoryName },
          { categoryId: post.categoryId },
        ],
      },
      take: 3,
      orderBy: { publishDate: 'desc' },
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        publishDate: true,
        readingTime: true,
        thumbnailImage: true,
        categoryName: true,
      },
    }),
  ]);

  return (
    <div className="relative min-h-screen bg-[#050B17] text-[#F4F7FA] overflow-x-hidden">
      <AtmosphericBackground variant="subtle" />

      <article className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 space-y-8 sm:space-y-10">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/blog" className="hover:text-white transition-colors">Insights</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#54F0E4] truncate max-w-xs sm:max-w-md">{post.title}</span>
        </nav>

        {/* Article Header */}
        <header className="space-y-4 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#54F0E4] px-2.5 py-0.5 rounded-full bg-[#22A9A2]/15 border border-[#22A9A2]/30">
              {post.categoryName || 'Market Perspective'}
            </span>
            <span className="text-xs text-slate-300 flex items-center gap-1.5 font-medium">
              <Calendar className="w-3.5 h-3.5 text-[#22A9A2]" />
              {new Date(post.publishDate || Date.now()).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
            <span className="text-xs text-slate-300 flex items-center gap-1.5 font-medium">
              <Clock className="w-3.5 h-3.5 text-[#22A9A2]" />
              {post.readingTime || '5 min read'}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
            {post.title}
          </h1>

          {post.author && (
            <div className="flex items-center gap-2.5 pt-1 text-xs text-slate-300">
              <div className="w-7 h-7 rounded-full bg-[#22A9A2]/20 border border-[#22A9A2]/40 flex items-center justify-center text-[#54F0E4]">
                <User className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="font-semibold text-white">{post.author}</div>
                <div className="text-slate-400">INK IT Enterprise Advisory</div>
              </div>
            </div>
          )}
        </header>

        {/* Featured Banner Image */}
        {post.mainImage && (
          <div className="relative aspect-[21/9] w-full rounded-xl overflow-hidden bg-slate-900/60 border border-white/10 shadow-xl">
            <img
              src={post.mainImage}
              alt={post.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050B17]/60 via-transparent to-transparent pointer-events-none" />
          </div>
        )}

        {/* Main Content Layout with Sticky Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start pt-2">
          
          {/* Article Body */}
          <div className="lg:col-span-8 space-y-6">
            <div 
              className="prose prose-invert prose-slate max-w-none 
                prose-headings:text-white prose-headings:font-bold prose-headings:tracking-tight
                prose-h2:text-xl sm:prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-3 prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2
                prose-h3:text-base sm:prose-h3:text-lg prose-h3:mt-6 prose-h3:mb-2 prose-h3:text-[#54F0E4]
                prose-p:text-slate-300 prose-p:leading-relaxed prose-p:text-xs sm:prose-p:text-sm prose-p:font-normal prose-p:mb-4
                prose-li:text-slate-300 prose-li:my-0.5 prose-li:text-xs sm:prose-li:text-sm
                prose-strong:text-white prose-strong:font-semibold
                prose-a:text-[#22A9A2] hover:prose-a:text-[#54F0E4] prose-a:transition-colors
                prose-blockquote:border-l-[#22A9A2] prose-blockquote:bg-white/[0.02] prose-blockquote:p-3 prose-blockquote:rounded-r-lg
                prose-img:rounded-xl prose-img:border prose-img:border-white/10 prose-img:shadow-lg"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Tags Strip */}
            {post.tags && post.tags.length > 0 && (
              <div className="pt-6 border-t border-white/10 space-y-2">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#22A9A2]" />
                  <span>Related Topics</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-slate-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Next / Previous Article Navigation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-6 border-t border-white/10">
              {prevPost ? (
                <Link
                  href={`/blog/${prevPost.slug}`}
                  className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/40 transition-all flex flex-col justify-between group"
                >
                  <span className="text-xs text-slate-400 flex items-center gap-1 font-mono uppercase">
                    <ArrowLeft className="w-3.5 h-3.5 text-[#22A9A2] group-hover:-translate-x-1 transition-transform" />
                    Previous Article
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-[#54F0E4] transition-colors mt-1.5 line-clamp-2">
                    {prevPost.title}
                  </span>
                </Link>
              ) : <div />}

              {nextPost ? (
                <Link
                  href={`/blog/${nextPost.slug}`}
                  className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/40 transition-all flex flex-col justify-between items-end text-right group"
                >
                  <span className="text-xs text-slate-400 flex items-center gap-1 font-mono uppercase">
                    Next Article
                    <ArrowRight className="w-3.5 h-3.5 text-[#22A9A2] group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-[#54F0E4] transition-colors mt-1.5 line-clamp-2">
                    {nextPost.title}
                  </span>
                </Link>
              ) : <div />}
            </div>

          </div>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
            
            {/* Consultation Card */}
            <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/10 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#54F0E4] block">
                Executive Briefing
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                Need enterprise guidance on Clean Core, CX or STP Phase 2?
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Schedule an architecture consultation with our SAP and PeopleSoft practice leads in Melbourne and Sydney.
              </p>
              <a
                href="#consultation"
                className="inline-flex items-center justify-center w-full py-2 rounded-lg bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] font-semibold text-xs transition-all shadow-[0_0_15px_rgba(34,169,162,0.3)] cursor-pointer"
              >
                <span>Request Briefing</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </a>
            </div>

            {/* Related Articles */}
            {relatedPosts.length > 0 && (
              <div className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-3">
                <h4 className="text-xs font-semibold text-white uppercase tracking-wider flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-[#22A9A2]" />
                  <span>Related Articles</span>
                </h4>
                <div className="divide-y divide-white/[0.06] space-y-2">
                  {relatedPosts.map((rel) => (
                    <Link
                      key={rel.id}
                      href={`/blog/${rel.slug}`}
                      className="block pt-2 group"
                    >
                      <h5 className="text-xs sm:text-sm font-semibold text-white group-hover:text-[#54F0E4] transition-colors line-clamp-2 leading-snug">
                        {rel.title}
                      </h5>
                      <span className="text-xs text-slate-400 mt-0.5 block font-mono">
                        {new Date(rel.publishDate || Date.now()).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Back to all articles */}
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#22A9A2]" />
              <span>Back to all perspectives</span>
            </Link>

          </aside>

        </div>

        {/* Consultation Section */}
        <section id="consultation" className="relative z-10 pt-8 border-t border-white/10">
          <ConsultationSection />
        </section>

      </article>
    </div>
  );
}
