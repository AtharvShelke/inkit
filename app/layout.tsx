import type { Metadata, Viewport } from 'next';
import { Suspense } from 'react';
import { Plus_Jakarta_Sans, Inter, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/experience/Header';
import { Footer } from '@/components/Footer';
import { ToastContainer } from '@/components/experience/Toast';
import { ScrollProgress } from '@/components/ScrollProgress';
import { CommandPalette } from '@/components/CommandPalette';
import { SmoothScroll } from '@/components/SmoothScroll';
import { PageTransition } from '@/components/PageTransition';
import { SceneProvider } from '@/components/motion/SceneContext';
import { CustomCursor } from '@/components/motion/CustomCursor';
import { TransitionProvider } from '@/components/transition';
import { IntroController } from '@/components/experience/IntroController';
import { SceneCanvasRoot } from '@/components/three/SceneCanvasRoot';
import { AnalyticsTracker } from '@/components/AnalyticsTracker';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: '--font-display',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const geistMono = Geist_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  display: 'swap',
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
      data-chrome="pending"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${inter.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        {/* Critical synchronous pre-hydration intro bypass & chrome ready check (§Phase 1.2) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var perf=window.performance&&window.performance.getEntriesByType&&window.performance.getEntriesByType('navigation');var isReload=(perf&&perf[0]&&perf[0].type==='reload')||(window.performance&&window.performance.navigation&&window.performance.navigation.type===1);if(isReload){sessionStorage.removeItem('inkit_intro_v5_seen');sessionStorage.removeItem('inkit_intro_v4_seen');sessionStorage.removeItem('inkit_hero_intro_seen');}var force=window.location.search.indexOf('intro')!==-1;var s=!isReload&&!force&&(sessionStorage.getItem('inkit_intro_v5_seen')==='1'||sessionStorage.getItem('inkit_intro_v4_seen')==='1'||sessionStorage.getItem('inkit_hero_intro_seen')==='1');var r=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;var sc=window.__SCREENSHOT==='1';var isSubpage=typeof window!=='undefined'&&window.location&&window.location.pathname!=='/';if(!force&&(s||r||sc||isSubpage)){document.documentElement.classList.add('ink-intro-bypassed');document.documentElement.setAttribute('data-chrome','ready');}else{document.documentElement.setAttribute('data-chrome','pending');}}catch(e){document.documentElement.setAttribute('data-chrome','ready');}})();`,
          }}
        />
        {/* Eagerly ensure Plus Jakarta Sans 800 display font is requested (§B1) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if(typeof document!=='undefined'&&document.fonts&&document.fonts.load){document.fonts.load('800 64px "Plus Jakarta Sans"').catch(function(){});}`,
          }}
        />
        <noscript>
          <style>{`
            #ink-initial-curtain, #intro-controller { display: none !important; }
            html[data-chrome="pending"] .site-header,
            html[data-chrome="pending"] .header-scrim,
            html[data-chrome="pending"] .chapter-rail,
            html[data-chrome="pending"] .chapter-counter,
            html[data-chrome="pending"] .grid-lines,
            html[data-chrome="pending"] .grid-horizontal-line,
            html[data-chrome="pending"] .scroll-cue {
              opacity: 1 !important;
              transform: none !important;
              pointer-events: auto !important;
            }
          `}</style>
        </noscript>
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-black text-[#F4F7FA] flex flex-col font-sans relative"
      >
        {/* WCAG 2.2 AA Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[99999] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#007f74] focus:text-white focus:font-bold focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-white"
        >
          Skip to main content
        </a>

        {/* Phase D Intro Loader (Server HTML, >= 2.5s timing contract, zero flash) */}
        <IntroController />

        <Suspense fallback={null}>
          <SceneProvider>
            <TransitionProvider>
              <SmoothScroll />
              <CustomCursor />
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
