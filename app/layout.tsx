import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Bricolage_Grotesque } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ScrollProgress } from '@/components/ScrollProgress';
import { CommandPalette } from '@/components/CommandPalette';
import { SmoothScroll } from '@/components/SmoothScroll';
import { PageTransition } from '@/components/PageTransition';
import { SceneProvider } from '@/components/motion/SceneContext';
import { CustomCursor } from '@/components/motion/CustomCursor';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const bricolageGrotesque = Bricolage_Grotesque({
  variable: '--font-display',
  subsets: ['latin'],
  display: 'swap',
});

const geistSans = Geist({
  variable: '--font-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  display: 'swap',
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
      className={`${bricolageGrotesque.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#fcfbf9] text-slate-900 flex flex-col font-sans selection:bg-[#00a397] selection:text-white relative">
        {/* WCAG 2.2 AA Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[99999] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#007f74] focus:text-white focus:font-bold focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-white"
        >
          Skip to main content
        </a>
        <SceneProvider>
          <SmoothScroll />
          <CustomCursor />
          <ScrollProgress />
          <CommandPalette />
          <Navbar />
          <main id="main-content" role="main" tabIndex={-1} className="flex-1 w-full pt-20 sm:pt-24 relative z-10 focus:outline-none">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </SceneProvider>
      </body>
    </html>
  );
}
