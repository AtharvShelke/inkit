import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { blogPostsData, getBlogPostBySlug } from '@/data/blog';
import { 
  Calendar, 
  Clock, 
  Tag, 
  ChevronRight, 
  User 
} from 'lucide-react';
import { AtmosphericBackground } from '@/components/brand';

export const instant = false;

export function generateStaticParams() {
  return blogPostsData.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return { title: 'Article Not Found | Ink IT Solutions' };
  }
  return {
    title: `${post.title} | Ink IT Solutions Insights`,
    description: post.summary,
  };
}

export default async function BlogPostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPostsData
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <div className="relative min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-12 bg-transparent text-[#F4F7FA]">
      <AtmosphericBackground variant="subtle" />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="relative z-10 flex items-center gap-2 text-xs text-slate-400 font-mono">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
        <Link href="/blog" className="hover:text-white transition-colors">Insights</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
        <span className="text-[#65DCD0] font-semibold truncate">{post.title}</span>
      </nav>

      {/* Article Header */}
      <header className="relative z-10 space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#65DCD0] px-3 py-1 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30">
            {post.category}
          </span>
          <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5 font-medium">
            <Calendar className="w-3.5 h-3.5 text-[#22A9A2]" />
            {post.date}
          </span>
          <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5 font-medium">
            <Clock className="w-3.5 h-3.5 text-[#22A9A2]" />
            {post.readTime}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#F4F7FA] tracking-tight leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center gap-3 pt-2 pb-6 border-b border-white/8 text-xs text-slate-400">
          <div className="w-8 h-8 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 flex items-center justify-center text-[#65DCD0] font-bold">
            <User className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[#F4F7FA] font-semibold block">{post.author}</span>
            <span className="text-slate-400 text-[11px]">INK IT Solutions Advisory</span>
          </div>
        </div>
      </header>

      {/* Article Body */}
      <article className="relative z-10 max-w-none text-slate-300 text-sm sm:text-base leading-relaxed space-y-6">
        {post.content.split('\n\n').map((paragraph, idx) => {
          if (paragraph.startsWith('### ')) {
            return (
              <h3 key={idx} className="text-xl sm:text-2xl font-bold text-[#F4F7FA] pt-4 tracking-tight">
                {paragraph.replace('### ', '')}
              </h3>
            );
          }
          if (paragraph.startsWith('- ')) {
            const listItems = paragraph.split('\n- ');
            return (
              <ul key={idx} className="list-disc pl-5 space-y-1.5 text-slate-300">
                {listItems.map((li, i) => (
                  <li key={i}>{li.replace(/^- /, '')}</li>
                ))}
              </ul>
            );
          }
          return (
            <p key={idx} className="leading-relaxed">
              {paragraph}
            </p>
          );
        })}
      </article>

      {/* Tags */}
      <div className="relative z-10 pt-8 border-t border-white/8 flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-400 flex items-center gap-1.5 mr-2 font-medium">
          <Tag className="w-3.5 h-3.5 text-[#22A9A2]" />
          <span>Tags:</span>
        </span>
        {post.tags.map((t, idx) => (
          <span key={idx} className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/8 text-xs text-slate-300 font-mono shadow-xs">
            #{t}
          </span>
        ))}
      </div>

      {/* Related Insights Grid */}
      <div className="relative z-10 pt-12 border-t border-white/8 space-y-6">
        <h3 className="text-xl font-bold text-[#F4F7FA] tracking-tight">
          Related Industry Perspectives
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {relatedPosts.map((rel) => (
            <Link
              key={rel.slug}
              href={`/blog/${rel.slug}`}
              className="p-5 rounded-2xl bg-black/60 border border-white/10 hover:border-[#22A9A2]/40 shadow-[0_15px_35px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-all space-y-2 group"
            >
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#65DCD0] font-semibold">
                {rel.category}
              </span>
              <h4 className="text-sm font-bold text-[#F4F7FA] group-hover:text-[#65DCD0] transition-colors">
                {rel.title}
              </h4>
              <p className="text-xs text-slate-400 line-clamp-2">
                {rel.summary}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
