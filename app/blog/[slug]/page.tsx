import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  Tag,
  User,
} from 'lucide-react';
import {
  AtmosphericBackground,
  Eyebrow,
  SpatialDivider,
} from '@/components/brand';
import { MaskLines } from '@/components/motion';
import { ReadingProgressBar } from '@/components/blog/ReadingProgressBar';
import { ConsultationSection } from '@/components/ConsultationSection';
import {
  getAllServicesEnriched,
  getBlogPostBySlug,
  getPublishedBlogPosts,
} from '@/lib/content';

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    return { title: 'Article Not Found | INK IT Solutions' };
  }
  return {
    title: post.metaTitle || `${post.title} | INK IT Insights`,
    description:
      post.metaDescription || post.excerpt || 'Enterprise SAP insights from INK IT Solutions.',
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, recentPosts, allServices] = await Promise.all([
    getBlogPostBySlug(slug),
    getPublishedBlogPosts({ limit: 6 }),
    getAllServicesEnriched(),
  ]);

  if (!post) {
    notFound();
  }

  const relatedPosts = recentPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const keywords = `${post.title} ${post.categoryName || ''} ${(post.tags || []).join(' ')}`.toLowerCase();
  const relatedServices = allServices
    .filter(
      (svc) =>
        keywords.includes(svc.slug.split('-')[0]) ||
        svc.technologies.some((t) => keywords.includes(t.toLowerCase()))
    )
    .slice(0, 3);

  const heroImage = post.mainImage || post.thumbnailImage;
  const isHtml = /<[a-z][\s\S]*>/i.test(post.content || '');

  return (
    <div className="relative min-h-screen bg-[#050B17] text-[#F4F7FA] overflow-x-hidden">
      <AtmosphericBackground variant="subtle" intensity="medium" />
      <ReadingProgressBar />

      <main className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 space-y-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-slate-400"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
          <Link href="/blog" className="hover:text-white transition-colors">
            Insights &amp; Press
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
          <span className="text-[#54F0E4] font-medium truncate max-w-xs sm:max-w-md">
            {post.title}
          </span>
        </nav>

        {/* Article Header */}
        <header className="space-y-4 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <Eyebrow variant="dark">{post.categoryName || 'Market Perspective'}</Eyebrow>
            {post.publishDate && (
              <span className="text-xs text-slate-300 flex items-center gap-1.5 font-medium">
                <Calendar className="w-3.5 h-3.5 text-[#22A9A2]" />
                {new Date(post.publishDate).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
            )}
            {post.readingTime && (
              <span className="text-xs text-slate-300 flex items-center gap-1.5 font-medium">
                <Clock className="w-3.5 h-3.5 text-[#22A9A2]" />
                {post.readingTime}
              </span>
            )}
          </div>

          <MaskLines
            as="h1"
            className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight"
          >
            {post.title}
          </MaskLines>

          <div className="flex items-center justify-between gap-4 pt-1 text-xs text-slate-300">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-[#22A9A2]/20 border border-[#22A9A2]/40 flex items-center justify-center text-[#54F0E4]">
                <User className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="font-semibold text-white">
                  {post.author || 'INK IT Editorial Team'}
                </div>
                <div className="text-slate-400">INK IT Enterprise Advisory</div>
              </div>
            </div>
            <Link href="/blog" className="inline-flex items-center gap-1.5 text-[#54F0E4] hover:underline">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Insights</span>
            </Link>
          </div>
        </header>

        {heroImage && (
          <div className="relative aspect-[21/9] w-full rounded-xl overflow-hidden bg-slate-900/60 border border-white/10 shadow-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={heroImage} alt={post.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050B17]/60 via-transparent to-transparent pointer-events-none" />
          </div>
        )}

        {/* Main Content + Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start pt-2">
          <article className="lg:col-span-8 space-y-6">
            {isHtml ? (
              <div
                className="prose prose-invert prose-slate max-w-none prose-headings:text-white prose-headings:font-bold prose-headings:tracking-tight prose-h2:text-xl sm:prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-3 prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2 prose-h3:text-base sm:prose-h3:text-lg prose-h3:mt-6 prose-h3:mb-2 prose-h3:text-[#54F0E4] prose-p:text-slate-300 prose-p:leading-relaxed prose-p:text-xs sm:prose-p:text-sm prose-li:text-slate-300 prose-li:my-0.5 prose-li:text-xs sm:prose-li:text-sm prose-strong:text-white prose-a:text-[#22A9A2] hover:prose-a:text-[#54F0E4] prose-blockquote:border-l-[#22A9A2] prose-blockquote:bg-white/[0.02] prose-blockquote:p-3 prose-blockquote:rounded-r-lg"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            ) : (
              <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                {post.content}
              </div>
            )}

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
          </article>

          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            {relatedServices.length > 0 && (
              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-[#54F0E4]">
                  Related INK IT Capabilities
                </div>
                <div className="divide-y divide-white/10">
                  {relatedServices.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      className="block py-2.5 first:pt-1 last:pb-1 text-xs sm:text-sm font-semibold text-white hover:text-[#54F0E4] transition-colors"
                    >
                      {svc.title} →
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="p-5 rounded-xl bg-white/[0.02] border border-[#22A9A2]/30 space-y-3">
              <div className="text-sm font-bold text-white">Discuss With Our Architects</div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Applying these patterns to an upcoming SAP or PeopleSoft rollout? Book a briefing directly with our technical leads.
              </p>
              <Link
                href="/contact-us?mode=consultation"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#22A9A2] text-[#050B17] text-xs font-semibold"
              >
                <span>Schedule Briefing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>
        </div>

        {relatedPosts.length > 0 && (
          <section className="space-y-4 border-t border-white/10 pt-8">
            <h2 className="text-xl font-bold text-white">More From INK IT Insights</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedPosts.map((rp) => (
                <Link
                  key={rp.id}
                  href={`/blog/${rp.slug}`}
                  className="p-5 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/10 hover:border-[#22A9A2]/40 transition-all space-y-2 block"
                >
                  <div className="text-xs font-mono text-[#54F0E4]">
                    {rp.categoryName || 'Insights'}
                  </div>
                  <div className="text-sm sm:text-base font-bold text-white">{rp.title}</div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#54F0E4]">
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <SpatialDivider />
        <ConsultationSection />
      </main>
    </div>
  );
}
