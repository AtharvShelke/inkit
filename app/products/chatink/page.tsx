import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import { getProductById } from '@/data/products';
import { ContactForm } from '@/components/ContactForm';

export const metadata = {
  title: 'ChatInk | INK IT Solutions',
  description: 'ChatInk is listed by SAP as a two-way conversational AI app for SAP SuccessFactors.',
};

export default function ChatInkPage() {
  const product = getProductById('chatink');
  if (!product) notFound();

  return (
    <div className="relative min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 bg-transparent text-[#18181b]">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500">
        <Link href="/" className="hover:text-slate-900">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/products" className="hover:text-slate-900">Products</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#005a52] font-semibold">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <section className="lg:col-span-7 space-y-5">
          <span className="inline-flex px-3 py-1 rounded-full bg-[#007f74]/10 border border-[#007f74]/30 text-[#005a52] text-xs font-semibold">
            {product.badge}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">{product.name}</h1>
          <p className="text-lg text-slate-600">{product.description}</p>
          <a href={product.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex text-sm font-semibold text-[#005a52] underline underline-offset-4">
            View SAP Partner Finder profile
          </a>
        </section>

        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <ContactForm defaultService={`${product.name} inquiry`} />
        </div>
      </div>
    </div>
  );
}
