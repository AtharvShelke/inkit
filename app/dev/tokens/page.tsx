import React from 'react';
import { notFound } from 'next/navigation';

interface Swatch {
  name: string;
  token: string;
  hex: string;
  cssClass: string;
  textColor: 'light' | 'dark';
}

const BRAND_CORE_SWATCHES: Swatch[] = [
  { name: 'Forest 900', token: '--ink-forest-900', hex: '#1f3d2b', cssClass: 'bg-forest-900', textColor: 'light' },
  { name: 'Forest 700', token: '--ink-forest-700', hex: '#3f7a55', cssClass: 'bg-forest-700', textColor: 'light' },
  { name: 'Forest 500', token: '--ink-forest-500', hex: '#5b9a6f', cssClass: 'bg-forest-500', textColor: 'light' },
  { name: 'Mint 200', token: '--ink-mint-200', hex: '#cfe6d3', cssClass: 'bg-mint-200', textColor: 'dark' },
  { name: 'Teal 500 (Primary)', token: '--ink-teal-500', hex: '#00a397', cssClass: 'bg-teal-500', textColor: 'light' },
  { name: 'Teal 600 (Hover)', token: '--ink-teal-600', hex: '#00857b', cssClass: 'bg-teal-600', textColor: 'light' },
  { name: 'Teal 100 (Tint)', token: '--ink-teal-100', hex: '#e6f6f4', cssClass: 'bg-teal-100', textColor: 'dark' },
];

const ACCENT_SWATCHES: Swatch[] = [
  { name: 'Coral 500', token: '--ink-coral-500', hex: '#ee6f6c', cssClass: 'bg-coral-500', textColor: 'light' },
  { name: 'Amber 400', token: '--ink-amber-400', hex: '#f7bf6c', cssClass: 'bg-amber-400', textColor: 'dark' },
  { name: 'Periwinkle 400', token: '--ink-periwinkle-400', hex: '#7f95d8', cssClass: 'bg-periwinkle-400', textColor: 'light' },
  { name: 'Plum 700', token: '--ink-plum-700', hex: '#4b3f8f', cssClass: 'bg-plum-700', textColor: 'light' },
];

const NEUTRAL_SWATCHES: Swatch[] = [
  { name: 'Canvas Base', token: '--canvas', hex: '#fcfbf9', cssClass: 'bg-canvas', textColor: 'dark' },
  { name: 'Cream 100', token: '--cream-100', hex: '#f5f4f0', cssClass: 'bg-cream-100', textColor: 'dark' },
  { name: 'Cream 200 (Testimonials)', token: '--cream-200', hex: '#ebe8df', cssClass: 'bg-cream-200', textColor: 'dark' },
  { name: 'Ink 950 (Near-black)', token: '--ink-950', hex: '#111513', cssClass: 'bg-ink-950', textColor: 'light' },
];

const TEXT_TIER_SWATCHES: Swatch[] = [
  { name: 'Text Strong', token: '--text-strong', hex: '#18181b', cssClass: 'bg-[#18181b]', textColor: 'light' },
  { name: 'Text Body', token: '--text-body', hex: '#3f4a44', cssClass: 'bg-[#3f4a44]', textColor: 'light' },
  { name: 'Text Muted', token: '--text-muted', hex: '#6b7770', cssClass: 'bg-[#6b7770]', textColor: 'light' },
];

const ALIAS_SWATCHES: Swatch[] = [
  { name: 'ink-teal', token: '--ink-teal', hex: '#00a397', cssClass: 'bg-teal-500', textColor: 'light' },
  { name: 'ink-teal-light', token: '--ink-teal-light', hex: '#e6f6f4', cssClass: 'bg-teal-100', textColor: 'dark' },
  { name: 'ink-teal-dark', token: '--ink-teal-dark', hex: '#00857b', cssClass: 'bg-teal-600', textColor: 'light' },
  { name: 'ink-forest', token: '--ink-forest', hex: '#3f7a55', cssClass: 'bg-forest-700', textColor: 'light' },
  { name: 'ink-cream', token: '--ink-cream', hex: '#f5f4f0', cssClass: 'bg-cream-100', textColor: 'dark' },
  { name: 'ink-blue', token: '--ink-blue', hex: '#1976d2', cssClass: 'bg-[#1976d2]', textColor: 'light' },
];

export default function DevTokensPage() {
  if (process.env.NODE_ENV === 'production' && process.env.SCREENSHOT !== '1') {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-[#18181b] p-6 sm:p-12 max-w-7xl mx-auto space-y-16">
      {/* Header */}
      <header className="border-b border-black/10 pb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-600 text-mono-label font-bold uppercase tracking-wider mb-4">
          Dev Only · Phase 1 Gate
        </div>
        <h1 className="text-display-lg text-[#18181b] text-balance mb-3">
          Design System v2.0 Tokens &amp; Base Styles
        </h1>
        <p className="text-body-lg text-[#3f4a44] max-w-3xl">
          Visual verification of the Playful Futurism design tokens: colours, typography scale, font stacks, scene theme classes, and balance rules per design.md §2 &amp; §3.
        </p>
      </header>

      {/* SECTION 1: COLOUR TOKENS */}
      <section className="space-y-8">
        <div>
          <h2 className="text-h2 text-[#18181b] mb-2">1. Colour Tokens (design.md §2)</h2>
          <p className="text-body text-[#6b7770]">All CSS variables and Tailwind utilities mapped with active fallbacks and backwards-compatible aliases.</p>
        </div>

        {/* Brand Core */}
        <div className="space-y-3">
          <h3 className="text-h3 text-[#18181b]">Brand Core (Forest, Mint, Teal)</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
            {BRAND_CORE_SWATCHES.map((swatch) => (
              <div
                key={swatch.token}
                className="rounded-2xl border border-black/10 overflow-hidden shadow-xs flex flex-col"
              >
                <div
                  className={`h-24 p-3 flex flex-col justify-end ${swatch.cssClass}`}
                  style={{ backgroundColor: `var(${swatch.token})` }}
                >
                  <span
                    className={`text-mono-label font-bold ${
                      swatch.textColor === 'light' ? 'text-white' : 'text-[#18181b]'
                    }`}
                  >
                    {swatch.hex}
                  </span>
                </div>
                <div className="p-3 bg-white flex-1 flex flex-col justify-between">
                  <div className="font-semibold text-small text-[#18181b]">{swatch.name}</div>
                  <div className="text-mono-label text-[#6b7770]">{swatch.token}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Playful Accents */}
        <div className="space-y-3">
          <h3 className="text-h3 text-[#18181b]">Playful Accents (Coral, Amber, Periwinkle, Plum)</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {ACCENT_SWATCHES.map((swatch) => (
              <div
                key={swatch.token}
                className="rounded-2xl border border-black/10 overflow-hidden shadow-xs flex flex-col"
              >
                <div
                  className={`h-24 p-3 flex flex-col justify-end ${swatch.cssClass}`}
                  style={{ backgroundColor: `var(${swatch.token})` }}
                >
                  <span
                    className={`text-mono-label font-bold ${
                      swatch.textColor === 'light' ? 'text-white' : 'text-[#18181b]'
                    }`}
                  >
                    {swatch.hex}
                  </span>
                </div>
                <div className="p-3 bg-white flex-1 flex flex-col justify-between">
                  <div className="font-semibold text-small text-[#18181b]">{swatch.name}</div>
                  <div className="text-mono-label text-[#6b7770]">{swatch.token}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Neutrals */}
        <div className="space-y-3">
          <h3 className="text-h3 text-[#18181b]">Neutrals (Canvas, Cream, Ink-950)</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {NEUTRAL_SWATCHES.map((swatch) => (
              <div
                key={swatch.token}
                className="rounded-2xl border border-black/10 overflow-hidden shadow-xs flex flex-col"
              >
                <div
                  className={`h-24 p-3 flex flex-col justify-end ${swatch.cssClass}`}
                  style={{ backgroundColor: `var(${swatch.token})` }}
                >
                  <span
                    className={`text-mono-label font-bold ${
                      swatch.textColor === 'light' ? 'text-white' : 'text-[#18181b]'
                    }`}
                  >
                    {swatch.hex}
                  </span>
                </div>
                <div className="p-3 bg-white flex-1 flex flex-col justify-between">
                  <div className="font-semibold text-small text-[#18181b]">{swatch.name}</div>
                  <div className="text-mono-label text-[#6b7770]">{swatch.token}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Text Tiers */}
        <div className="space-y-3">
          <h3 className="text-h3 text-[#18181b]">Text Tiers (Strong, Body, Muted)</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {TEXT_TIER_SWATCHES.map((swatch) => (
              <div
                key={swatch.token}
                className="rounded-2xl border border-black/10 overflow-hidden shadow-xs flex flex-col"
              >
                <div
                  className={`h-20 p-3 flex flex-col justify-end ${swatch.cssClass}`}
                  style={{ backgroundColor: `var(${swatch.token})` }}
                >
                  <span className="text-mono-label font-bold text-white">{swatch.hex}</span>
                </div>
                <div className="p-3 bg-white flex-1 flex flex-col justify-between">
                  <div className="font-semibold text-small text-[#18181b]">{swatch.name}</div>
                  <div className="text-mono-label text-[#6b7770]">{swatch.token}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Backwards-Compatible Aliases */}
        <div className="space-y-3">
          <h3 className="text-h3 text-[#18181b]">Backwards-Compatible Aliases</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {ALIAS_SWATCHES.map((swatch) => (
              <div
                key={swatch.name}
                className="rounded-2xl border border-black/10 overflow-hidden shadow-xs flex flex-col"
              >
                <div
                  className={`h-16 p-2 flex flex-col justify-end ${swatch.cssClass}`}
                  style={{ backgroundColor: `var(${swatch.token})` }}
                >
                  <span
                    className={`text-mono-label font-bold text-[11px] ${
                      swatch.textColor === 'light' ? 'text-white' : 'text-[#18181b]'
                    }`}
                  >
                    {swatch.hex}
                  </span>
                </div>
                <div className="p-2.5 bg-white flex-1 flex flex-col justify-between">
                  <div className="font-semibold text-small text-[#18181b] truncate">{swatch.name}</div>
                  <div className="text-mono-label text-[#6b7770] text-[10px] truncate">{swatch.token}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: SCENE THEME CLASSES */}
      <section className="space-y-6">
        <div>
          <h2 className="text-h2 text-[#18181b] mb-2">2. Scene Theme Classes (design.md §2.1)</h2>
          <p className="text-body text-[#6b7770]">Setting contextual background and text colours for alternating story scenes.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Light Scene */}
          <div className="scene-light p-8 rounded-3xl border border-black/10 space-y-3 shadow-sm">
            <span className="text-mono-label px-2.5 py-1 rounded bg-black/5 uppercase font-bold tracking-wider">
              .scene-light
            </span>
            <h3 className="text-h2">Scene Light (Canvas)</h3>
            <p className="text-body">
              Used in Scene 1 (Hero), Scene 3 (Why us), and Scene 6 (Case studies). Background is <code className="text-mono-label">--canvas</code> (#fcfbf9) with <code className="text-mono-label">--text-strong</code> (#18181b).
            </p>
          </div>

          {/* Forest Scene */}
          <div className="scene-forest p-8 rounded-3xl border border-white/10 space-y-3 shadow-sm">
            <span className="text-mono-label px-2.5 py-1 rounded bg-white/10 uppercase font-bold tracking-wider text-emerald-200">
              .scene-forest
            </span>
            <h3 className="text-h2">Scene Forest (Deep Brand)</h3>
            <p className="text-body text-emerald-100">
              Used in Scene 2 (What we do), Scene 7 (ROI / ChatINK), and Scene 8 (CTA + footer). Background is <code className="text-mono-label text-white">--ink-forest-900</code> (#1f3d2b) with crisp white text.
            </p>
          </div>

          {/* Dark Scene */}
          <div className="scene-dark p-8 rounded-3xl border border-white/10 space-y-3 shadow-sm">
            <span className="text-mono-label px-2.5 py-1 rounded bg-white/10 uppercase font-bold tracking-wider text-teal-300">
              .scene-dark
            </span>
            <h3 className="text-h2">Scene Dark (Signature Architecture)</h3>
            <p className="text-body text-slate-300">
              Used in Scene 4 (Architecture Explorer). Background is <code className="text-mono-label text-white">--ink-950</code> (#111513) near-black with green undertone, highlighting teal glows and line work.
            </p>
          </div>

          {/* Cream Scene */}
          <div className="scene-cream p-8 rounded-3xl border border-black/10 space-y-3 shadow-sm">
            <span className="text-mono-label px-2.5 py-1 rounded bg-black/5 uppercase font-bold tracking-wider text-amber-900">
              .scene-cream
            </span>
            <h3 className="text-h2">Scene Cream (Proof &amp; Testimonials)</h3>
            <p className="text-body text-slate-700">
              Used in Scene 5 (Proof, client logos, stat tiles, and testimonials). Background is <code className="text-mono-label">--cream-200</code> (#ebe8df) warm neutral with strong text.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: THREE FONTS RENDERING */}
      <section className="space-y-6">
        <div>
          <h2 className="text-h2 text-[#18181b] mb-2">3. Three Loaded Fonts (Bricolage Grotesque, Geist Sans, Geist Mono)</h2>
          <p className="text-body text-[#6b7770]">Exposed via CSS variables <code className="text-mono-label">--font-display</code>, <code className="text-mono-label">--font-sans</code>, and <code className="text-mono-label">--font-mono</code>.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Display Font */}
          <div className="p-6 bg-white rounded-3xl border border-black/10 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-mono-label font-bold text-teal-600 bg-teal-100 px-2 py-0.5 rounded">
                Display Font
              </span>
              <span className="text-mono-label text-[#6b7770]">--font-display</span>
            </div>
            <div>
              <div className="text-2xl font-bold font-display text-[#18181b]">Bricolage Grotesque</div>
              <p className="text-small text-[#6b7770]">Variable weights 700–800, friendly-but-sharp personality for headlines.</p>
            </div>
            <div className="p-4 bg-cream-100 rounded-xl space-y-2">
              <p className="font-display font-bold text-xl text-[#18181b]">
                Playful Futurism ERP Excellence
              </p>
              <p className="font-display font-extrabold text-lg text-teal-600">
                0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZ
              </p>
            </div>
          </div>

          {/* Sans Font */}
          <div className="p-6 bg-white rounded-3xl border border-black/10 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-mono-label font-bold text-forest-700 bg-mint-200 px-2 py-0.5 rounded">
                Body &amp; UI Font
              </span>
              <span className="text-mono-label text-[#6b7770]">--font-sans</span>
            </div>
            <div>
              <div className="text-2xl font-bold font-sans text-[#18181b]">Geist Sans</div>
              <p className="text-small text-[#6b7770]">Neutral, high legibility grotesque for paragraphs, navigation, and UI.</p>
            </div>
            <div className="p-4 bg-cream-100 rounded-xl space-y-2">
              <p className="font-sans font-normal text-sm text-[#3f4a44] leading-relaxed">
                Enterprise cloud transformations delivered with architectural precision and verified customer trust.
              </p>
              <p className="font-sans font-semibold text-xs text-[#18181b]">
                abcdefghijklmnopqrstuvwxyz 0123456789
              </p>
            </div>
          </div>

          {/* Mono Font */}
          <div className="p-6 bg-white rounded-3xl border border-black/10 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-mono-label font-bold text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded">
                Data / Telemetry Font
              </span>
              <span className="text-mono-label text-[#6b7770]">--font-mono</span>
            </div>
            <div>
              <div className="text-2xl font-bold font-mono text-[#18181b]">Geist Mono</div>
              <p className="text-small text-[#6b7770]">Restricted data font: numbers, versions, telemetry, coordinates only.</p>
            </div>
            <div className="p-4 bg-cream-100 rounded-xl space-y-2">
              <p className="font-mono text-mono-label font-semibold text-[#18181b]">
                LATENCY: 14MS // SAP_S4HANA_CLEAN_CORE
              </p>
              <p className="font-mono text-mono-label text-[#3f4a44]">
                UUID: 99a50a31-8242-4f70-bd14-6d8a74885876
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: FLUID TYPE SCALE UTILITIES */}
      <section className="space-y-6">
        <div>
          <h2 className="text-h2 text-[#18181b] mb-2">4. Fluid Type Scale (design.md §3.1)</h2>
          <p className="text-body text-[#6b7770]">Tested through generated Tailwind utility classes across viewport scales.</p>
        </div>

        <div className="space-y-6 bg-white p-8 rounded-3xl border border-black/10 shadow-xs">
          {/* display-xl */}
          <div className="border-b border-black/5 pb-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <span className="text-mono-label text-teal-600 font-bold">.text-display-xl</span>
              <span className="text-mono-label text-[#6b7770]">clamp(2.75rem, 6vw + 1rem, 5.5rem) · 800 · LH 1.02 · -0.035em</span>
            </div>
            <p className="text-display-xl text-[#18181b]">
              Clean Core Architecture
            </p>
          </div>

          {/* display-lg */}
          <div className="border-b border-black/5 pb-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <span className="text-mono-label text-teal-600 font-bold">.text-display-lg</span>
              <span className="text-mono-label text-[#6b7770]">clamp(2.25rem, 4vw + 1rem, 4rem) · 800 · LH 1.05 · -0.03em</span>
            </div>
            <p className="text-display-lg text-[#18181b]">
              Enterprise Cloud Transformation
            </p>
          </div>

          {/* h2 */}
          <div className="border-b border-black/5 pb-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <span className="text-mono-label text-teal-600 font-bold">.text-h2</span>
              <span className="text-mono-label text-[#6b7770]">clamp(1.75rem, 2.5vw + 1rem, 2.75rem) · 700 · LH 1.15 · -0.02em</span>
            </div>
            <h2 className="text-h2 text-[#18181b]">
              Next-Gen ERP &amp; Intelligent Automation
            </h2>
          </div>

          {/* h3 */}
          <div className="border-b border-black/5 pb-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <span className="text-mono-label text-teal-600 font-bold">.text-h3</span>
              <span className="text-mono-label text-[#6b7770]">clamp(1.25rem, 1vw + 1rem, 1.5rem) · 700 · LH 1.3 · -0.01em</span>
            </div>
            <h3 className="text-h3 text-[#18181b]">
              Packaged Solutions &amp; Industry Acceleration
            </h3>
          </div>

          {/* body-lg */}
          <div className="border-b border-black/5 pb-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <span className="text-mono-label text-teal-600 font-bold">.text-body-lg</span>
              <span className="text-mono-label text-[#6b7770]">1.125rem · 400 · LH 1.6 · 0</span>
            </div>
            <p className="text-body-lg text-[#3f4a44]">
              Strategic consulting engineered for mission-critical reliability, transforming complex workflows into clean, observable, high-performance systems with human craft.
            </p>
          </div>

          {/* body */}
          <div className="border-b border-black/5 pb-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <span className="text-mono-label text-teal-600 font-bold">.text-body</span>
              <span className="text-mono-label text-[#6b7770]">1rem · 400 · LH 1.6 · 0</span>
            </div>
            <p className="text-body text-[#3f4a44]">
              Operating across Australia, Malaysia, and India with certified excellence and deep industry partnerships across Higher Education, Manufacturing, and Logistics.
            </p>
          </div>

          {/* small */}
          <div className="border-b border-black/5 pb-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <span className="text-mono-label text-teal-600 font-bold">.text-small</span>
              <span className="text-mono-label text-[#6b7770]">0.875rem · 500 · LH 1.5 · 0</span>
            </div>
            <p className="text-small text-[#6b7770]">
              ISO/IEC 27001:2022 Certified Information Security Management · SAP Gold Partner · Premier AWS &amp; Azure Network
            </p>
          </div>

          {/* mono-label */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <span className="text-mono-label text-teal-600 font-bold">.text-mono-label</span>
              <span className="text-mono-label text-[#6b7770]">0.75rem (min 12px) · 600 · LH 1.2 · +0.06em</span>
            </div>
            <p className="text-mono-label text-[#18181b]">
              DEPLOYMENT_STATUS: ACTIVE // HUB_NODES: 10 // TELEMETRY: REALTIME // REV: 2.0.0
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: TEXT BALANCE UTILITY & HEADLINE WRAPPING */}
      <section className="space-y-6">
        <div>
          <h2 className="text-h2 text-[#18181b] mb-2">5. Text Wrap Balance Utility (.text-balance)</h2>
          <p className="text-body text-[#6b7770]">Applied globally to all &lt;h1&gt; and &lt;h2&gt; tags to prevent orphaned words at any viewport.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-white rounded-3xl border border-black/10 space-y-3">
            <span className="text-mono-label text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded font-bold">
              With .text-balance (Default on h1/h2)
            </span>
            <h2 className="text-h2 text-[#18181b]">
              We Architect Cloud ERP Foundations for the World&apos;s Leading Enterprises
            </h2>
            <p className="text-small text-[#6b7770]">Evenly distributed line lengths with no single-word typographic orphans.</p>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-black/10 space-y-3">
            <span className="text-mono-label text-amber-700 bg-amber-100 px-2 py-0.5 rounded font-bold">
              Standard Wrapping (style=&quot;text-wrap: wrap&quot;)
            </span>
            <div className="text-h2 text-[#18181b]" style={{ textWrap: 'wrap' }}>
              We Architect Cloud ERP Foundations for the World&apos;s Leading Enterprises
            </div>
            <p className="text-small text-[#6b7770]">Uneven line break with potential typographic orphan on final line.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
