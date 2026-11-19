import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Inter, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ScrollProgress } from '@/components/ScrollProgress';
import { CommandPalette } from '@/components/CommandPalette';
import { SmoothScroll } from '@/components/SmoothScroll';
import { PageTransition } from '@/components/PageTransition';
import { SceneProvider } from '@/components/motion/SceneContext';
import { CustomCursor } from '@/components/motion/CustomCursor';
import { TransitionProvider } from '@/components/transition';
import { FINGERPRINT_RIDGES } from '@/components/brand/FingerprintMark';
import { SceneCanvasRoot } from '@/components/three/SceneCanvasRoot';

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
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${inter.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        {/* Critical synchronous pre-hydration intro bypass check to eliminate content flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var perf=window.performance&&window.performance.getEntriesByType&&window.performance.getEntriesByType('navigation');var isReload=(perf&&perf[0]&&perf[0].type==='reload')||(window.performance&&window.performance.navigation&&window.performance.navigation.type===1);if(isReload){sessionStorage.removeItem('inkit_intro_v5_seen');sessionStorage.removeItem('inkit_intro_v4_seen');sessionStorage.removeItem('inkit_hero_intro_seen');}var force=window.location.search.indexOf('intro')!==-1;var s=!isReload&&!force&&(sessionStorage.getItem('inkit_intro_v5_seen')==='1'||sessionStorage.getItem('inkit_intro_v4_seen')==='1'||sessionStorage.getItem('inkit_hero_intro_seen')==='1');var r=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;var sc=window.__SCREENSHOT==='1';if(!force&&(s||r||sc)){document.documentElement.classList.add('ink-intro-bypassed');}}catch(e){}})();`,
          }}
        />
        <noscript>
          <style>{`#ink-initial-curtain { display: none !important; }`}</style>
        </noscript>
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#050B17] text-[#F4F7FA] flex flex-col font-sans selection:bg-[#22A9A2] selection:text-white relative"
      >
        {/* WCAG 2.2 AA Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[99999] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#007f74] focus:text-white focus:font-bold focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-white"
        >
          Skip to main content
        </a>

        {/* Critical Opaque Pre-Hydration Curtain (Byte-0 Zero Content Exposure, Netflix-Style Cinematic Reveal) */}
        <div id="ink-initial-curtain" aria-hidden="true">
          {/* Central Netflix-Style Cinematic Logo Assembly */}
          <div className="relative flex flex-col items-center justify-center pointer-events-none select-none z-10">
            {/* The 16-Ridge Protagonist Mark with Cinematic Forward Camera Dolly */}
            <div className="initial-curtain-mark relative z-10 flex flex-col items-center justify-center will-change-transform">
              <svg
                viewBox="2 0 42 43"
                className="w-28 h-28 sm:w-36 sm:h-36 block relative z-10"
                shapeRendering="geometricPrecision"
              >
                {FINGERPRINT_RIDGES.map((ridge, index) => {
                  const isCore = ['ridge-07', 'ridge-06', 'ridge-05', 'ridge-12', 'ridge-09'].includes(ridge.id);
                  const isMid = ['ridge-03', 'ridge-01', 'ridge-08', 'ridge-15'].includes(ridge.id);
                  const tierClass = isCore ? 'curtain-ridge-core' : isMid ? 'curtain-ridge-mid' : 'curtain-ridge-outer';

                  return (
                    <path
                      key={ridge.id}
                      id={`curtain-${ridge.id}`}
                      d={ridge.d}
                      className={`initial-curtain-ridge ${tierClass}`}
                      fill="#22A9A2"
                      style={{ animationDelay: `${(index % 8) * 0.08}s` }}
                      shapeRendering="geometricPrecision"
                    />
                  );
                })}
              </svg>
            </div>

            {/* Cinematic Identity Eyebrow */}
            <div className="initial-curtain-text mt-6 flex flex-col items-center gap-1.5 pointer-events-none select-none">
              <span className="text-[12px] sm:text-[13px] font-mono tracking-[0.38em] text-[#38e8db] uppercase font-semibold">
                Ink IT Solutions
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono tracking-[0.28em] text-slate-400 uppercase">
                Enterprise Clean Core
              </span>
            </div>
          </div>
        </div>

        <SceneProvider>
          <TransitionProvider>
            <SmoothScroll />
            <CustomCursor />
            <ScrollProgress />
            <CommandPalette />
            <Navbar />
            <main id="main-content" role="main" tabIndex={-1} className="flex-1 w-full relative focus:outline-none">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
          </TransitionProvider>
          <SceneCanvasRoot />
        </SceneProvider>
      </body>
    </html>
  );
}
