import type { Metadata, Viewport } from 'next';
import { Suspense } from 'react';
import { Space_Grotesk, IBM_Plex_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/experience/Header';
import { Footer } from '@/components/Footer';
import { ToastContainer } from '@/components/experience/Toast';
import { ScrollProgress } from '@/components/ScrollProgress';
import { CommandPalette } from '@/components/CommandPalette';
import { SmoothScroll } from '@/components/SmoothScroll';
import { PageTransition } from '@/components/PageTransition';
import { SceneProvider } from '@/components/motion/SceneContext';
import { TransitionProvider } from '@/components/transition';
import { SceneCanvasRoot } from '@/components/three/SceneCanvasRoot';
import { AnalyticsTracker } from '@/components/AnalyticsTracker';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const spaceGrotesk = Space_Grotesk({
  variable: '--font-display',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: '--font-sans',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Home - INKIT SOLUTIONS',
  description:
    'Global IT consultants, INK IT, enhance client performance through innovation, collaboration, and customer-centric solutions.',
  keywords: [
    'Ink IT Solutions',
    'SAP Gold Partner Australia',
    'SAP S/4HANA Cloud',
    'SAP Joule',
    'SAP Customer Experience',
    'SAP BTP',
    'Oracle Services',
    'PeopleSoft HCM',
    'HR Imprint',
    'IT Consulting Melbourne',
  ],
  authors: [{ name: 'Ink IT Solutions' }],
  metadataBase: new URL('https://inkitsolutions.com.au'),
  openGraph: {
    title: 'Home - INKIT SOLUTIONS',
    description:
      'Global IT consultants, INK IT, enhance client performance through innovation, collaboration, and customer-centric solutions.',
    url: 'https://inkitsolutions.com.au',
    siteName: 'INKIT SOLUTIONS - Imprint your future',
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
      data-chrome="ready"
      data-theme="light"
      suppressHydrationWarning
      className={`ink-intro-bypassed ${spaceGrotesk.variable} ${ibmPlexSans.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col font-sans relative"
      >
        {/* WCAG 2.2 AA Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[99999] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#007f74] focus:text-white focus:font-bold focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-white"
        >
          Skip to main content
        </a>


        <Suspense fallback={null}>
          <SceneProvider>
            <TransitionProvider>
              <SmoothScroll />
              <ScrollProgress />
              <CommandPalette />
              <Header />
              <main
                id="main-content"
                role="main"
                tabIndex={-1}
                suppressHydrationWarning
                className="flex-1 w-full relative focus:outline-none"
              >
                <PageTransition>{children}</PageTransition>
              </main>
              <Footer />
              <ToastContainer />
              <AnalyticsTracker />
            </TransitionProvider>
            <SceneCanvasRoot />
          </SceneProvider>
        </Suspense>
      </body>
    </html>
  );
}
