import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ScrollProgress } from '@/components/ScrollProgress';
import { CommandPalette } from '@/components/CommandPalette';
import { PersistentWorldLayer } from '@/components/PersistentWorldLayer';
import { SmoothScroll } from '@/components/SmoothScroll';
import { PageTransition } from '@/components/PageTransition';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Ink IT Solutions | Premier SAP Gold Partner & Enterprise Cloud Transformation',
  description: 'Global IT consulting company specializing in SAP S/4HANA Clean Core, SAP Joule AI, modern CX, Oracle PeopleSoft CoE, and proprietary enterprise software (ChatINK, SAPBlox). ISO/IEC 27001:2022 certified.',
  keywords: [
    'Ink IT Solutions',
    'SAP Gold Partner Australia',
    'SAP S/4HANA Cloud',
    'Clean Core ERP',
    'SAP Joule Generative AI',
    'SAP Customer Experience',
    'SAP BTP Extensions',
    'ChatINK',
    'SAPBlox Blockchain',
    'PeopleSoft HCM CoE',
    'Single Touch Payroll STP Phase 2',
    'IT Consulting Melbourne'
  ],
  authors: [{ name: 'Ink IT Solutions' }],
  metadataBase: new URL('https://inkitsolutions.com.au'),
  openGraph: {
    title: 'Ink IT Solutions | Premier SAP Gold Partner & Enterprise Cloud Transformation',
    description: 'Transforming enterprise experiences with SAP S/4HANA Clean Core, SAP Joule AI, and Next-Gen Cloud Architecture.',
    url: 'https://inkitsolutions.com.au',
    siteName: 'Ink IT Solutions',
    locale: 'en_AU',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#fcfbf9] text-slate-900 flex flex-col font-sans selection:bg-[#00a397] selection:text-white relative">
        <SmoothScroll />
        <PersistentWorldLayer />
        <ScrollProgress />
        <CommandPalette />
        <Navbar />
        <main className="flex-1 w-full pt-20 sm:pt-24 relative z-10">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
