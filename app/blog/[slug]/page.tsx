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
    <div className="relative min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-12 bg-transparent text-[#18181b]">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 font-mono">
        <Link href="/" className="hover:text-slate-900 transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/blog" className="hover:text-slate-900 transition-colors">Insights</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#00a397] font-semibold truncate">{post.title}</span>
      </nav>

      {/* Article Header */}
      <header className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#00a397] px-3 py-1 rounded-full bg-[#00a397]/10 border border-[#00a397]/20">
            {post.category}
          </span>
          <span className="text-xs font-mono text-slate-500 flex items-center gap-1.5 font-medium">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            {post.date}
          </span>
          <span className="text-xs font-mono text-slate-500 flex items-center gap-1.5 font-medium">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            {post.readTime}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#18181b] tracking-tight leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center gap-3 pt-2 pb-6 border-b border-black/[0.08] text-xs text-slate-500">
          <div className="w-8 h-8 rounded-full bg-[#00a397]/10 border border-[#00a397]/20 flex items-center justify-center text-[#00a397] font-bold">
            <User className="w-4 h-4" />
          </div>
          <div>
            <span className="text-slate-900 font-semibold block">{post.author}</span>
            <span className="text-slate-500 text-[11px]">INK IT Solutions Advisory</span>
          </div>
        </div>
      </header>

      {/* Article Body */}
      <article className="max-w-none text-slate-700 text-sm sm:text-base leading-relaxed space-y-6">
        {post.content.split('\n\n').map((paragraph, idx) => {
          if (paragraph.startsWith('### ')) {
            return (
              <h3 key={idx} className="text-xl sm:text-2xl font-bold text-slate-900 pt-4 tracking-tight">
                {paragraph.replace('### ', '')}
              </h3>
            );
          }
          if (paragraph.startsWith('- ')) {
            const listItems = paragraph.split('\n- ');
            return (
              <ul key={idx} className="list-disc pl-5 space-y-1.5 text-slate-700">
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
      <div className="pt-8 border-t border-black/[0.08] flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-500 flex items-center gap-1.5 mr-2 font-medium">
          <Tag className="w-3.5 h-3.5 text-[#00a397]" />
          <span>Tags:</span>
        </span>
        {post.tags.map((t, idx) => (
          <span key={idx} className="px-3 py-1 rounded-lg bg-white border border-black/[0.08] text-xs text-slate-700 font-mono shadow-2xs">
            #{t}
          </span>
        ))}
      </div>

      {/* Related Insights Grid */}
      <div className="pt-12 border-t border-black/[0.08] space-y-6">
        <h3 className="text-xl font-bold text-[#18181b] tracking-tight">
          Related Industry Perspectives
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {relatedPosts.map((rel) => (
            <Link
              key={rel.slug}
              href={`/blog/${rel.slug}`}
              className="p-5 rounded-2xl bg-white border border-black/[0.08] hover:border-[#00a397]/40 shadow-2xs transition-all space-y-2 group"
            >
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#00a397] font-semibold">
                {rel.category}
              </span>
              <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#00a397] transition-colors">
                {rel.title}
              </h4>
              <p className="text-xs text-slate-600 line-clamp-2">
                {rel.summary}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
