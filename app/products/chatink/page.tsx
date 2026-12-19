import { notFound } from 'next/navigation';
import { getProductById } from '@/data/products';
import { ProductDetailPage } from '@/components/products/ProductDetailPage';

export const metadata = {
  alternates: { canonical: "/products/chatink" },
  title: 'ChatInk | Conversational AI for SAP SuccessFactors | INK IT Solutions',
  description:
    'ChatInk is listed by SAP as a two-way conversational AI app for SAP SuccessFactors.',
};

export default function ChatInkPage() {
  const product = getProductById('chatink');
  if (!product) notFound();

  return <ProductDetailPage product={product} />;
}
