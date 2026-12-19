import { notFound } from 'next/navigation';
import { getProductById } from '@/data/products';
import { ProductDetailPage } from '@/components/products/ProductDetailPage';

export const metadata = {
  alternates: { canonical: "/products/sapblox" },
  title: 'SAPBlox | Blockchain Master Data Ledger for SAP | INK IT Solutions',
  description:
    'SAPBlox connects SAP S/4HANA to distributed cryptographic ledgers, providing immutable master record verification and fraud prevention.',
};

export default function SapBloxPage() {
  const product = getProductById('sapblox');
  if (!product) notFound();

  return <ProductDetailPage product={product} />;
}
