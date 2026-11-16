import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Manrope } from 'next/font/google';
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

const manrope = Manrope({
  variable: '--font-display',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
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
  title: 'INK IT Solutions | SAP Gold Partner & Enterprise Technology',
  description: 'INK IT Solutions is an SAP Gold Partner providing SAP, enterprise technology, and conversational AI services.',
  keywords: [
    'Ink IT Solutions',
    'SAP Gold Partner Australia',
    'SAP S/4HANA Cloud',
    'Clean Core ERP',
    'SAP Joule Generative AI',
    'SAP Customer Experience',
    'SAP BTP Extensions',
    'ChatINK',
    'ChatInk',
    'PeopleSoft HCM CoE',
    'Single Touch Payroll STP Phase 2',
    'IT Consulting Melbourne'
  ],
  authors: [{ name: 'Ink IT Solutions' }],
  metadataBase: new URL('https://inkitsolutions.com.au'),
  openGraph: {
    title: 'INK IT Solutions | SAP Gold Partner & Enterprise Technology',
    description: 'INK IT Solutions is an SAP Gold Partner providing SAP, enterprise technology, and conversational AI services.',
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
      suppressHydrationWarning
      className={`${manrope.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        {/* Critical synchronous pre-hydration intro bypass check to eliminate content flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var perf=window.performance&&window.performance.getEntriesByType&&window.performance.getEntriesByType('navigation');var isReload=(perf&&perf[0]&&perf[0].type==='reload')||(window.performance&&window.performance.navigation&&window.performance.navigation.type===1);if(isReload){sessionStorage.removeItem('inkit_intro_v4_seen');sessionStorage.removeItem('inkit_hero_intro_seen');}var force=window.location.search.indexOf('intro')!==-1;var s=!isReload&&!force&&(sessionStorage.getItem('inkit_intro_v4_seen')==='1'||sessionStorage.getItem('inkit_hero_intro_seen')==='1');var r=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;var sc=window.__SCREENSHOT==='1';if(s||r||sc){document.documentElement.classList.add('ink-intro-bypassed');}}catch(e){}})();`,
          }}
        />
        <noscript>
          <style>{`#ink-initial-curtain { display: none !important; }`}</style>
        </noscript>
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#fcfbf9] text-slate-900 flex flex-col font-sans selection:bg-[#00a397] selection:text-white relative"
      >
        {/* WCAG 2.2 AA Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[99999] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#007f74] focus:text-white focus:font-bold focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-white"
        >
          Skip to main content
        </a>

        {/* Critical Opaque Pre-Hydration Curtain (Byte-0 Zero Content Exposure, Netflix / Prime Intro Stage) */}
        <div id="ink-initial-curtain" aria-hidden="true">
          {/* Atmospheric Parallax Portal Cone */}
          <div className="initial-curtain-bg-cone" />

          {/* Anamorphic Horizontal Lens Flare Line & Soft Dispersion Beam */}
          <div className="initial-curtain-flare" />
          <div className="initial-curtain-flare-beam" />

          {/* Expanding Volumetric Primary & Secondary Shockwave Rings */}
          <div className="initial-curtain-shockwave" />
          <div className="initial-curtain-shockwave-secondary" />

          {/* Central Luminous Assembly */}
          <div className="relative flex flex-col items-center justify-center pointer-events-none select-none z-10">
            {/* Ambient Multi-Tier Radial Glow Aura & Precision Optical Bloom */}
            <div className="initial-curtain-glow absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#22A9A2]/20 blur-3xl pointer-events-none" />
            <div className="initial-curtain-halo absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-[#38e8db]/15 blur-2xl pointer-events-none" />
            <div className="initial-curtain-bloom" />

            {/* Central Luminous Ignition Spark Point */}
            <div className="initial-curtain-spark" />

            {/* The 16-Ridge Protagonist Mark with Cinematic Forward Camera Dolly */}
            <div className="initial-curtain-mark relative z-10 flex flex-col items-center justify-center will-change-transform">
              <svg viewBox="2 0 42 43" className="w-20 h-20 sm:w-24 sm:h-24 block drop-shadow-[0_0_20px_rgba(34,169,162,0.45)]">
                {FINGERPRINT_RIDGES.map((ridge) => {
                  const isCore = ['ridge-07', 'ridge-06', 'ridge-05', 'ridge-12', 'ridge-09'].includes(ridge.id);
                  const isMid = ['ridge-03', 'ridge-01', 'ridge-08', 'ridge-15'].includes(ridge.id);
                  const tierClass = isCore ? 'curtain-ridge-core' : isMid ? 'curtain-ridge-mid' : 'curtain-ridge-outer';

                  return (
                    <path
                      key={ridge.id}
                      id={`curtain-${ridge.id}`}
                      d={ridge.d}
                      className={`initial-curtain-ridge ${tierClass}`}
                      fill="#052620"
                      opacity={0.35}
                      shapeRendering="geometricPrecision"
                    />
                  );
                })}
              </svg>
            </div>

            {/* Cinematic Identity Eyebrow */}
            <div className="initial-curtain-text mt-5 flex flex-col items-center gap-1 opacity-0 pointer-events-none select-none">
              <span className="text-[11px] sm:text-xs font-mono tracking-[0.32em] text-[#38e8db] uppercase font-semibold">
                Ink IT Solutions
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono tracking-[0.24em] text-slate-400 uppercase">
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
            <main id="main-content" role="main" tabIndex={-1} className="flex-1 w-full relative z-10 focus:outline-none">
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
