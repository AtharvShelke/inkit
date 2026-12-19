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
    alternates: { canonical: `/blog/${slug}` },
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
    <div className="relative min-h-screen bg-[#fcfbf9] text-[#18181b] overflow-x-hidden">
      <AtmosphericBackground variant="subtle" intensity="medium" />
      <ReadingProgressBar />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-20 space-y-14">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-slate-500"
        >
          <Link href="/" className="hover:text-slate-900 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link href="/blog" className="hover:text-slate-900 transition-colors">
            Insights &amp; Press
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[#00857b] font-medium truncate max-w-xs sm:max-w-md">
            {post.title}
          </span>
        </nav>

        {/* Article Header */}
        <header className="space-y-4 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <Eyebrow variant="light">{post.categoryName || 'Market Perspective'}</Eyebrow>
            {post.publishDate && (
              <span className="text-xs text-slate-500 flex items-center gap-1.5 font-medium">
                <Calendar className="w-3.5 h-3.5 text-[#22A9A2]" />
                {new Date(post.publishDate).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
            )}
            {post.readingTime && (
              <span className="text-xs text-slate-500 flex items-center gap-1.5 font-medium">
                <Clock className="w-3.5 h-3.5 text-[#22A9A2]" />
                {post.readingTime}
              </span>
            )}
          </div>

          <MaskLines
            as="h1"
            className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight"
          >
            {post.title}
          </MaskLines>

          <div className="flex items-center justify-between gap-4 pt-1 text-xs text-slate-600">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 flex items-center justify-center text-[#00857b]">
                <User className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="font-semibold text-slate-900">
                  {post.author || 'INK IT Editorial Team'}
                </div>
                <div className="text-slate-500">INK IT Enterprise Advisory</div>
              </div>
            </div>
            <Link href="/blog" className="inline-flex items-center gap-1.5 text-[#00857b] hover:underline">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Insights</span>
            </Link>
          </div>
        </header>

        {heroImage && (
          <div className="relative aspect-[21/9] w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={heroImage} alt={post.title} className="w-full h-full object-cover" />
          </div>
        )}

        {/* Main Content + Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start pt-2">
          <article className="lg:col-span-8 space-y-6">
            {isHtml ? (
              <div
                className="prose prose-slate max-w-none prose-headings:text-slate-900 prose-headings:font-bold prose-headings:tracking-tight prose-h2:text-xl sm:prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-3 prose-h2:border-b prose-h2:border-slate-200 prose-h2:pb-2 prose-h3:text-base sm:prose-h3:text-lg prose-h3:mt-6 prose-h3:mb-2 prose-h3:text-[#00857b] prose-p:text-slate-700 prose-p:leading-relaxed prose-p:text-xs sm:prose-p:text-sm prose-li:text-slate-700 prose-li:my-0.5 prose-li:text-xs sm:prose-li:text-sm prose-strong:text-slate-900 prose-a:text-[#00857b] hover:prose-a:text-[#006e65] prose-blockquote:border-l-[#22A9A2] prose-blockquote:bg-slate-50 prose-blockquote:p-3 prose-blockquote:rounded-r-lg"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            ) : (
              <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {post.content}
              </div>
            )}

            {post.tags && post.tags.length > 0 && (
              <div className="pt-6 border-t border-slate-200 space-y-2">
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#22A9A2]" />
                  <span>Related Topics</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2.5 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-slate-700"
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
              <div className="p-5 rounded-md bg-white border border-slate-200 space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-[#00857b]">
                  Related INK IT Capabilities
                </div>
                <div className="divide-y divide-slate-200">
                  {relatedServices.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      className="block py-2.5 first:pt-1 last:pb-1 text-xs sm:text-sm font-semibold text-slate-900 hover:text-[#00857b] transition-colors"
                    >
                      {svc.title} →
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="p-5 rounded-xl bg-white border border-[#22A9A2]/40 shadow-xs space-y-3">
              <div className="text-sm font-bold text-slate-900">Discuss With Our Architects</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Applying these patterns to an upcoming SAP or PeopleSoft rollout? Book a briefing directly with our technical leads.
              </p>
              <Link
                href="/contact-us?mode=consultation"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#22A9A2] hover:bg-[#1C8F89] text-white text-xs font-semibold"
              >
                <span>Schedule Briefing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>
        </div>

        {relatedPosts.length > 0 && (
          <section className="space-y-4 border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-slate-900">More From INK IT Insights</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedPosts.map((rp) => (
                <Link
                  key={rp.id}
                  href={`/blog/${rp.slug}`}
                  className="p-5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 hover:border-[#22A9A2]/50 shadow-xs transition-all space-y-2 block"
                >
                  <div className="text-xs font-mono text-[#00857b]">
                    {rp.categoryName || 'Insights'}
                  </div>
                  <div className="text-sm sm:text-base font-bold text-slate-900">{rp.title}</div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#00857b]">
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
      </div>
    </div>
  );
}
