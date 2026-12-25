'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExecutiveLoader } from '@/components/experience/ExecutiveLoader';
import {
  ClipParallaxMedia,
  DrawnUnderline,
  EditorialQuoteBar,
  FocusText,
  KineticHeadline,
  MaskedHeading,
  ScrollHighlightText,
  ScrollProgressBar,
  ScrollRule,
  SectionScrollNav,
  StrikethroughSwap,
  type ChapterItem,
} from '@/components/experience/ScrollInteractions';
import { GlobalOfficesMap } from '@/components/GlobalOfficesMap';
import { IndustriesExplorer } from '@/components/IndustriesExplorer';
import {
  conciseCaseHeadline,
  conciseExcerpt,
  extractVerifiedMetrics,
} from '@/components/visuals/domainVisuals';
import { ACCREDITATIONS } from '@/data/accreditations';
import { CAPABILITY_FAMILIES } from '@/data/capabilityFamilies';
import { caseStudiesData } from '@/data/case-studies';
import { CLIENTS_ROW_1, CLIENTS_ROW_2 } from '@/data/clients';
import { PACKAGED_SOLUTIONS } from '@/data/packagedSolutions';
import { productsData } from '@/data/products';
import { TESTIMONIALS } from '@/data/testimonials';
import siteConfig from '@/data/cms/site-config.json';
import type { HomepagePayload, ServiceDTO } from '@/lib/cms-types';
import type { MouseEvent, ReactNode } from 'react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const PRIORITY_CASE_SLUGS = [
  'abunayyan-group-case-study',
  'al-tasnim-case-study',
  'transforming-emirati-airline',
];

const HOME_CHAPTERS: ChapterItem[] = [
  { id: 'hero', label: 'Overview', theme: 'dark' },
  { id: 'trust', label: 'Scale', theme: 'light' },
  { id: 'proof', label: 'Outcomes', theme: 'light' },
  { id: 'about', label: 'Story', theme: 'light' },
  { id: 'what-we-do', label: 'Capabilities', theme: 'light' },
  { id: 'solutions', label: 'AI & IP', theme: 'dark' },
  { id: 'methodology', label: 'Delivery', theme: 'light' },
  { id: 'industries', label: 'Industries', theme: 'light' },
  { id: 'voices', label: 'Voices', theme: 'light' },
  { id: 'global-presence', label: 'Global', theme: 'light' },
  { id: 'insights', label: 'Insights', theme: 'light' },
  { id: 'consultation', label: 'Connect', theme: 'dark' },
];

const BUSINESS_LABELS: Record<string, { label: string; productHint: string; index: string }> = {
  'erp-finance': {
    index: '01',
    label: 'Core Operations & Finance',
    productHint: 'SAP S/4HANA · Finance · Supply Chain',
  },
  'people-hr': {
    index: '02',
    label: 'Workforce & Payroll',
    productHint: 'SuccessFactors · PeopleSoft HCM',
  },
  'customer-experience': {
    index: '03',
    label: 'Customer & Field Experience',
    productHint: 'Commerce, Service Cloud & FSM',
  },
  'data-platform-ai': {
    index: '04',
    label: 'Data, Platform & AI',
    productHint: 'SAP BTP · Data Platform · Joule AI',
  },
};

function stripHtml(value?: string | null): string {
  if (!value) return '';
  return value
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;|&#8217;/gi, '’')
    .replace(/&#8220;|&#8221;/gi, '"')
    .replace(/&#8211;|&ndash;/gi, '–')
    .replace(/&#8212;|&mdash;/gi, '—')
    .replace(/\s+/g, ' ')
    .trim();
}

function handleSpotlightMove(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

function ContentImage({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  if (src.startsWith('/')) {
    return <Image src={src} alt={alt} fill sizes={sizes} />;
  }
  // Uploaded CMS assets can use an external media origin.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} width={640} height={360} loading="lazy" />;
}

function AnimatedStat({
  value,
  suffix,
  label,
  detail,
  progress,
}: {
  value: number;
  suffix: string;
  label: string;
  detail: string;
  progress: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(0);
  const [barReady, setBarReady] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !ref.current) return;

    const node = ref.current;
    let animated = false;
    let tween: gsap.core.Tween | null = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          setBarReady(true);
          const obj = { val: 0 };
          tween = gsap.to(obj, {
            val: value,
            duration: 2.2,
            ease: 'power2.out',
            onUpdate: () => setDisplay(Math.round(obj.val)),
            onComplete: () => setDisplay(value),
          });
          observer.disconnect();
        }
      },
      {
        threshold: 0.6,
        rootMargin: '0px 0px -22% 0px',
      }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      tween?.kill();
    };
  }, [value, reduced]);

  const scale = reduced || barReady ? Math.max(0.15, Math.min(1, progress / 100)) : 0;
  const shown = reduced ? value : display;

  return (
    <div ref={ref} className="exec-metric">
      <div className="exec-metric__head">
        <strong className="exec-metric__num" data-numeric="true">
          {shown}
          {suffix && <em>{suffix}</em>}
        </strong>
        <span className="exec-metric__label">{label}</span>
      </div>
      <div className="exec-metric__bar" aria-hidden="true">
        <span style={{ transform: `scaleX(${scale})` }} />
      </div>
      <span className="exec-metric__detail">{stripHtml(detail)}</span>
    </div>
  );
}

/* Scroll-pinned editorial split showcase for Connected Enterprise */
function CapabilityMatrix({ services }: { services: ServiceDTO[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(CAPABILITY_FAMILIES[0].id);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const progressScale = useTransform(smoothProgress, [0, 1], [0.08, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!isDesktop) return;
    const nextIdx = Math.min(
      CAPABILITY_FAMILIES.length - 1,
      Math.max(0, Math.floor(latest * CAPABILITY_FAMILIES.length))
    );
    const nextId = CAPABILITY_FAMILIES[nextIdx]?.id;
    if (nextId && nextId !== selected) {
      setSelected(nextId);
      setHoveredIdx(null);
    }
  });

  const jumpToFamily = (familyId: string) => {
    const idx = CAPABILITY_FAMILIES.findIndex((item) => item.id === familyId);
    if (idx < 0) return;
    setSelected(familyId);
    setHoveredIdx(null);

    if (isDesktop && trackRef.current) {
      const rect = trackRef.current.getBoundingClientRect();
      const scrollable = trackRef.current.offsetHeight - window.innerHeight;
      if (scrollable > 0) {
        const targetRatio = (idx + 0.5) / CAPABILITY_FAMILIES.length;
        const targetTop = window.scrollY + rect.top + targetRatio * scrollable;
        window.scrollTo({ top: targetTop, behavior: reduced ? 'instant' : 'smooth' });
      }
    }
  };

  useEffect(() => {
    const selectFamily = (event: Event) => {
      const familyId = (event as CustomEvent<string>).detail;
      if (CAPABILITY_FAMILIES.some((item) => item.id === familyId)) {
        jumpToFamily(familyId);
      }
    };
    window.addEventListener('inkit-select-capability', selectFamily);
    return () => window.removeEventListener('inkit-select-capability', selectFamily);
  });

  const family =
    CAPABILITY_FAMILIES.find((item) => item.id === selected) || CAPABILITY_FAMILIES[0];
  const liveServices = services.filter((service) => service.familyId === selected);
  const items = liveServices.length
    ? liveServices.map((service) => ({
        name: stripHtml(service.title),
        description: stripHtml(service.shortDescription),
        href: `/services/${service.slug}`,
      }))
    : family.services.map((s) => ({
        name: stripHtml(s.name),
        description: stripHtml(s.description),
        href: s.href,
      }));
  const activeMeta = BUSINESS_LABELS[family.id];
  const activeIdx = Math.max(
    0,
    CAPABILITY_FAMILIES.findIndex((item) => item.id === selected)
  );

  return (
    <div
      ref={trackRef}
      className={`exec-cap-scroll${isDesktop ? ' is-pinned' : ''}`}
    >
      <div className="exec-cap-sticky">
        <div className="exec-shell">
          <div className="exec-head exec-cap-head">
            <div className="exec-head__left">
              <FocusText id="ecosystem-title" className="exec-h2">
                Every part of your enterprise. In sync.
              </FocusText>
            </div>
            <div className="exec-head__right">
              <p className="exec-lead">
                Business outcomes first, enterprise technology second—unified on one clean core.
              </p>
            </div>
          </div>

          <div className="exec-cap-progress" aria-hidden="true">
            {isDesktop ? (
              <motion.span style={{ scaleX: progressScale }} />
            ) : (
              <motion.span
                animate={{ scaleX: (activeIdx + 1) / CAPABILITY_FAMILIES.length }}
                transition={{ duration: reduced ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
              />
            )}
          </div>

          <div className="exec-bento-cap">
            {/* Left: Editorial domain selector rail */}
            <div
              className="exec-bento-cap__rail"
              role="tablist"
              aria-label="Enterprise capability areas"
              aria-orientation="vertical"
              onKeyDown={(e) => {
                const currentIdx = CAPABILITY_FAMILIES.findIndex((item) => item.id === selected);
                if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                  e.preventDefault();
                  jumpToFamily(
                    CAPABILITY_FAMILIES[(currentIdx + 1) % CAPABILITY_FAMILIES.length].id
                  );
                } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                  e.preventDefault();
                  jumpToFamily(
                    CAPABILITY_FAMILIES[
                      (currentIdx - 1 + CAPABILITY_FAMILIES.length) % CAPABILITY_FAMILIES.length
                    ].id
                  );
                }
              }}
            >
              {CAPABILITY_FAMILIES.map((item, idx) => {
                const copy = BUSINESS_LABELS[item.id];
                const active = selected === item.id;
                const count =
                  services.filter((s) => s.familyId === item.id).length || item.services.length;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`exec-bento-cap__tab${active ? ' is-active' : ''}`}
                    onClick={() => jumpToFamily(item.id)}
                  >
                    {active && (
                      <motion.span
                        layoutId="cap-rail-active"
                        className="exec-bento-cap__rail-bg"
                        transition={
                          reduced
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 400, damping: 34 }
                        }
                        aria-hidden="true"
                      />
                    )}
                    <div className="exec-bento-cap__tab-top">
                      <span className="exec-bento-cap__tab-num" data-numeric="true">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="exec-bento-cap__tab-count" data-numeric="true">
                        {String(count).padStart(2, '0')} modules
                      </span>
                    </div>
                    <span className="exec-bento-cap__tab-title">
                      {copy ? copy.label : item.name}
                    </span>
                    <span className="exec-bento-cap__tab-sub">
                      {copy ? copy.productHint : item.name}
                    </span>
                  </button>
                );
              })}

              <Link href="/services" className="exec-bento-cap__catalogue-link">
                <span>Explore full service catalogue</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>

            {/* Right: Dark architectural spotlight showcase */}
            <div className="exec-bento-cap__stage" role="tabpanel">
              <div className="exec-bento-cap__stage-grid" aria-hidden="true" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={selected}
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="exec-bento-cap__stage-inner"
                >
                  <div className="exec-bento-cap__stage-head">
                    <div>
                      <div className="exec-bento-cap__stage-meta">
                        <motion.span
                          className="exec-matrix__core-mark"
                          initial={reduced ? false : { scale: 0.8, rotate: -14 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <Image src="/brand/ink-fingerprint-mark.svg" alt="" width={20} height={20} />
                        </motion.span>
                        <span>Domain {String(activeIdx + 1).padStart(2, '0')}</span>
                        <span className="exec-meta-dot" aria-hidden="true" />
                        <span>{family.name}</span>
                      </div>
                      <h3 className="exec-bento-cap__stage-title">
                        {activeMeta?.label || family.name}
                      </h3>
                    </div>
                    <span className="exec-bento-cap__big-num" data-numeric="true" aria-hidden="true">
                      {String(activeIdx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="exec-bento-cap__list">
                    {items.slice(0, 6).map((item, idx) => {
                      const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
                      return (
                        <motion.div
                          key={item.name}
                          initial={reduced ? false : { opacity: 0, x: 14 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.34,
                            delay: reduced ? 0 : idx * 0.045,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        >
                          <Link
                            href={item.href}
                            className={`exec-bento-cap__row${isDimmed ? ' is-dimmed' : ''}`}
                            onMouseMove={handleSpotlightMove}
                            onMouseEnter={() => setHoveredIdx(idx)}
                            onMouseLeave={() => setHoveredIdx(null)}
                          >
                            <span className="exec-bento-cap__row-idx" data-numeric="true">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <div className="exec-bento-cap__row-body">
                              <strong>{item.name}</strong>
                              <p>{item.description}</p>
                            </div>
                            <span className="exec-bento-cap__row-cta" aria-hidden="true">
                              <ArrowUpRight size={16} />
                            </span>
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Scroll-pinned 7-stage SAP Activate delivery showcase */
function ActivateStepper({
  stages,
}: {
  stages: { step: number; phase: string; description: string }[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isDesktop, setIsDesktop] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const progressScale = useTransform(smoothProgress, [0, 1], [0.06, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!isDesktop || !stages.length) return;
    const nextIdx = Math.min(stages.length - 1, Math.max(0, Math.floor(latest * stages.length)));
    if (nextIdx !== activeIndex) {
      setDirection(nextIdx >= activeIndex ? 1 : -1);
      setActiveIndex(nextIdx);
    }
  });

  if (!stages.length) return null;
  const active = stages[activeIndex] || stages[0];
  const progressPct = ((activeIndex + 1) / stages.length) * 100;

  const selectIndex = (nextIdx: number) => {
    const normalized = (nextIdx + stages.length) % stages.length;
    setDirection(normalized >= activeIndex ? 1 : -1);
    setActiveIndex(normalized);

    if (isDesktop && trackRef.current) {
      const rect = trackRef.current.getBoundingClientRect();
      const scrollable = trackRef.current.offsetHeight - window.innerHeight;
      if (scrollable > 0) {
        const targetRatio = (normalized + 0.5) / stages.length;
        const targetTop = window.scrollY + rect.top + targetRatio * scrollable;
        window.scrollTo({ top: targetTop, behavior: reduced ? 'instant' : 'smooth' });
      }
    }
  };

  return (
    <div
      ref={trackRef}
      className={`exec-activate-scroll${isDesktop ? ' is-pinned' : ''}`}
    >
      <div className="exec-activate-sticky">
        {/* Subtle brand fingerprint watermark behind the pinned framework */}
        <div className="exec-activate__watermark" aria-hidden="true">
          <Image
            src="/brand/ink-fingerprint-mark.svg"
            alt=""
            width={640}
            height={640}
          />
        </div>

        <div className="exec-activate">
          <div className="exec-activate__bar">
            <div className="exec-activate__title">
              <span className="exec-eyebrow" style={{ marginBottom: 0 }}>
                SAP Activate
              </span>
              <h3>7-stage delivery framework</h3>
            </div>

            <div className="exec-activate__controls">
              <span className="exec-activate__counter" data-numeric="true">
                {String(active.step).padStart(2, '0')} / {String(stages.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="exec-icon-btn exec-icon-btn--sm"
                onClick={() => selectIndex(activeIndex - 1)}
                aria-label="Previous delivery stage"
              >
                <ArrowLeft size={14} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="exec-icon-btn exec-icon-btn--sm"
                onClick={() => selectIndex(activeIndex + 1)}
                aria-label="Next delivery stage"
              >
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="exec-activate__track" aria-hidden="true">
            {isDesktop ? (
              <motion.span
                style={{ width: '100%', scaleX: progressScale, transformOrigin: 'left center' }}
              />
            ) : (
              <motion.span
                animate={{ width: `${progressPct}%` }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
                }
              />
            )}
          </div>

          <div
            className="exec-activate__rail"
            role="tablist"
            aria-label="SAP Activate stages"
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                selectIndex(activeIndex + 1);
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                selectIndex(activeIndex - 1);
              }
            }}
          >
            {stages.map((stage, idx) => {
              const isSelected = idx === activeIndex;
              const isCompleted = idx < activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`exec-activate__node${isCompleted ? ' is-completed' : ''}`}
                  onClick={() => selectIndex(idx)}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activate-node-bg"
                      className="exec-activate__node-bg"
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      aria-hidden="true"
                    />
                  )}
                  <span className="exec-activate__node-num" data-numeric="true">
                    {String(stage.step).padStart(2, '0')}
                  </span>
                  <span className="exec-activate__node-label">{stripHtml(stage.phase)}</span>
                </button>
              );
            })}
          </div>

          <div className="exec-activate__detail" role="tabpanel">
            <span className="exec-activate__detail-watermark" aria-hidden="true">
              {stripHtml(active.phase)}
            </span>
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active.step}
                custom={direction}
                initial={reduced ? false : { opacity: 0, x: direction * 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduced ? undefined : { opacity: 0, x: direction * -22 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="exec-activate__spotlight"
              >
                <span className="exec-activate__giant-num" data-numeric="true" aria-hidden="true">
                  {String(active.step).padStart(2, '0')}
                </span>
                <div className="exec-activate__spotlight-copy">
                  <span className="exec-activate__phase-tag">
                    Phase {String(active.step).padStart(2, '0')} of {String(stages.length).padStart(2, '0')}
                  </span>
                  <h4 className="exec-activate__phase-title">{stripHtml(active.phase)}</h4>
                  <p>{stripHtml(active.description)}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function VoicesCarousel({
  items,
}: {
  items: { id: string; quote: string; client: string; role: string }[];
}) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  const count = items.length;

  useEffect(() => {
    if (reduced || paused || count <= 1) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % count);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [reduced, paused, count]);

  if (!count) return null;
  const active = items[index % count];

  const prev = () => {
    setDirection(-1);
    setIndex((i) => (i - 1 + count) % count);
  };
  const next = () => {
    setDirection(1);
    setIndex((i) => (i + 1) % count);
  };
  const goTo = (i: number) => {
    setDirection(i >= index ? 1 : -1);
    setIndex(i);
  };

  return (
    <div
      className="exec-voices__box"
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') prev();
        if (e.key === 'ArrowRight') next();
      }}
      tabIndex={0}
    >
      <div className="exec-voices__top">
        <div className="exec-voices__top-left">
          <p className="exec-eyebrow" id="voices-title" style={{ marginBottom: 0 }}>
            Client voices
          </p>
          <span className="exec-voices__counter" data-numeric="true">
            {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
        </div>

        <div className="exec-carousel__controls">
          <div className="exec-carousel__dots" role="tablist" aria-label="Select testimonial">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                className="exec-carousel__dot"
                aria-selected={i === index}
                aria-label={`Testimonial from ${item.client}`}
                onClick={() => goTo(i)}
              >
                {i === index && (
                  <motion.span
                    layoutId="voices-dot-active"
                    className="exec-carousel__dot-fill"
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    aria-hidden="true"
                  />
                )}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="exec-icon-btn exec-icon-btn--sm"
            onClick={prev}
            aria-label="Previous testimonial"
          >
            <ArrowLeft size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="exec-icon-btn exec-icon-btn--sm"
            onClick={next}
            aria-label="Next testimonial"
          >
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>

      {!reduced && (
        <div className="exec-voices__timer" aria-hidden="true">
          <motion.span
            key={`${active.id}-${paused}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: paused ? 0 : 1 }}
            transition={{ duration: paused ? 0.2 : 6.5, ease: 'linear' }}
          />
        </div>
      )}

        <div className="exec-carousel__body" style={{ position: 'relative', paddingLeft: 20 }}>
          <EditorialQuoteBar tone="light" />
          <AnimatePresence mode="wait" custom={direction}>
          <motion.figure
            key={active.id}
            custom={direction}
            initial={reduced ? false : { opacity: 0, x: direction * 22 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduced ? undefined : { opacity: 0, x: direction * -16 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="exec-carousel__figure"
          >
            <blockquote>“{stripHtml(active.quote)}”</blockquote>
            <figcaption>
              <strong>{stripHtml(active.client)}</strong>
              <span>{stripHtml(active.role)}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function ExperienceFallback({
  initialData,
  heroScene,
}: {
  initialData?: HomepagePayload;
  heroScene?: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const heroBackdropRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const [showStickyCta, setShowStickyCta] = useState(false);

  const testimonials = initialData?.testimonials?.length
    ? initialData.testimonials
    : TESTIMONIALS;
  const featuredQuote = testimonials[0];
  const carouselQuotes = testimonials.slice(1, 6);

  const featuredCases = useMemo(() => {
    const liveCases = initialData?.caseStudies || [];
    const merged = PRIORITY_CASE_SLUGS.map((slug) => {
      const fromLive = liveCases.find((c) => c.slug === slug);
      const fromStatic = caseStudiesData.find((c) => c.slug === slug);
      if (fromLive) {
        const outcomeText = stripHtml(fromLive.outcome || fromStatic?.outcomes?.join(' ') || '');
        const metrics = extractVerifiedMetrics(outcomeText);
        return {
          id: fromLive.id,
          slug: fromLive.slug,
          client: stripHtml(fromLive.client || fromLive.title),
          industry: stripHtml(fromLive.industry || fromLive.category || 'Enterprise'),
          headline: conciseCaseHeadline(stripHtml(fromLive.title), outcomeText),
          metrics,
          challenge: conciseExcerpt(stripHtml(fromStatic?.challenge || fromLive.clientOverview || ''), 130),
          image: fromLive.thumbnailImage || fromLive.mainImage || null,
        };
      }
      if (!fromStatic) return null;
      const outcomeText = stripHtml(fromStatic.outcomes?.join(' ') || '');
      const metrics = extractVerifiedMetrics(outcomeText);
      return {
        id: fromStatic.slug,
        slug: fromStatic.slug,
        client: stripHtml(fromStatic.client),
        industry: stripHtml(fromStatic.industry),
        headline: conciseCaseHeadline(stripHtml(fromStatic.title), outcomeText),
        metrics,
        challenge: conciseExcerpt(stripHtml(fromStatic.challenge || fromStatic.summary), 130),
        image: fromStatic.thumbnailImage || fromStatic.mainImage || null,
      };
    }).filter((item): item is NonNullable<typeof item> => item !== null);

    if (merged.length > 0) return merged;
    return caseStudiesData.slice(0, 3).map((item) => {
      const outcomeText = stripHtml(item.outcomes?.join(' ') || '');
      return {
        id: item.slug,
        slug: item.slug,
        client: stripHtml(item.client),
        industry: stripHtml(item.industry),
        headline: conciseCaseHeadline(stripHtml(item.title), outcomeText),
        metrics: extractVerifiedMetrics(outcomeText),
        challenge: conciseExcerpt(stripHtml(item.challenge || item.summary), 130),
        image: item.thumbnailImage || item.mainImage || null,
      };
    });
  }, [initialData?.caseStudies]);

  const posts = initialData?.blogPosts || [];
  const allClients = [...CLIENTS_ROW_1, ...CLIENTS_ROW_2].filter((c) => Boolean(c.logoSrc));

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // ───────────────────────────────────────────────────────────────
      // 1. HERO — Layered Entrance + 4-Layer Scroll-Scrubbed Exit
      // ───────────────────────────────────────────────────────────────
      gsap.from('.exec-hero__stagger', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.075,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        delay: 0.08,
      });

      if (heroRef.current && heroBackdropRef.current) {
        gsap.to(heroBackdropRef.current, {
          scale: 0.91,
          yPercent: 12,
          opacity: 0.22,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.4,
          },
        });
      }

      if (heroRef.current) {
        const heroGrid = heroRef.current.querySelector('.exec-hero__grid-lines');
        const heroCopy = heroRef.current.querySelector('.exec-hero__copy');
        const heroDock = heroRef.current.querySelector('.exec-hero__dock');

        if (heroGrid) {
          gsap.to(heroGrid, {
            yPercent: 18,
            opacity: 0.15,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.4,
            },
          });
        }

        if (heroCopy) {
          gsap.to(heroCopy, {
            y: -44,
            opacity: 0.16,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: '82% top',
              scrub: 0.35,
            },
          });
        }

        if (heroDock) {
          gsap.to(heroDock, {
            y: -18,
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: '10% top',
              end: '65% top',
              scrub: 0.35,
            },
          });
        }
      }

      // Rising dark-to-light handoff sheet edge flatten
      if (sheetRef.current && heroRef.current) {
        gsap.fromTo(
          sheetRef.current,
          { borderTopLeftRadius: 32, borderTopRightRadius: 32 },
          {
            borderTopLeftRadius: 0,
            borderTopRightRadius: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: '68% top',
              end: 'bottom top',
              scrub: 0.35,
            },
          }
        );
      }

      // ───────────────────────────────────────────────────────────────
      // 2. TRUST — Scroll-Driven Dual-Row Marquee Counter-Drift (GPU)
      // ───────────────────────────────────────────────────────────────
      const trustBand = rootRef.current?.querySelector('#trust');
      const marqueeRows = rootRef.current?.querySelectorAll<HTMLElement>('.exec-marquee__row-parallax');
      if (trustBand && marqueeRows && marqueeRows.length >= 2) {
        gsap.fromTo(
          marqueeRows[0],
          { x: 0 },
          {
            x: -44,
            ease: 'none',
            scrollTrigger: {
              trigger: trustBand,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
        gsap.fromTo(
          marqueeRows[1],
          { x: -44 },
          {
            x: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: trustBand,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      }

      // ───────────────────────────────────────────────────────────────
      // 3. OUTCOMES — Directional Row Choreo + Quote Counter-Parallax
      // ───────────────────────────────────────────────────────────────
      const proofBand = rootRef.current?.querySelector('#proof');
      if (proofBand) {
        const caseRows = proofBand.querySelectorAll<HTMLElement>('.exec-case-row');
        if (caseRows.length) {
          gsap.fromTo(
            caseRows,
            { x: -18, y: 12, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.62,
              stagger: 0.1,
              ease: 'expo.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: proofBand,
                start: 'top 78%',
                once: true,
              },
            }
          );
        }

        mm.add('(min-width: 1024px)', () => {
          const quoteCard = proofBand.querySelector('.exec-featured-quote');
          if (quoteCard) {
            gsap.fromTo(
              quoteCard,
              { y: 26 },
              {
                y: -18,
                ease: 'none',
                scrollTrigger: {
                  trigger: proofBand,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.5,
                },
              }
            );
          }
        });
      }

      // ───────────────────────────────────────────────────────────────
      // 4. STORY — Sequential Milestone Bar & Fact Reveal
      // ───────────────────────────────────────────────────────────────
      const storyBand = rootRef.current?.querySelector('#about');
      if (storyBand) {
        const facts = storyBand.querySelectorAll<HTMLElement>('.exec-story__fact');
        if (facts.length) {
          gsap.fromTo(
            facts,
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.09,
              ease: 'expo.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.exec-story__facts',
                start: 'top 86%',
                once: true,
              },
            }
          );
        }
      }

      // ───────────────────────────────────────────────────────────────
      // 6. AI & IP — Grid Parallax + Card Counter-Parallax & Arrival
      // ───────────────────────────────────────────────────────────────
      const aiBand = rootRef.current?.querySelector('#solutions');
      const aiGrid = rootRef.current?.querySelector('.exec-ai-band__grid-bg');
      if (aiBand) {
        if (aiGrid) {
          gsap.fromTo(
            aiGrid,
            { yPercent: -8, scale: 1.04 },
            {
              yPercent: 8,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: aiBand,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.45,
              },
            }
          );
        }

        const aiCards = aiBand.querySelectorAll<HTMLElement>('.exec-ai-card');
        if (aiCards.length) {
          gsap.fromTo(
            aiCards,
            { clipPath: 'inset(0% 0% 10% 0% round 10px)', opacity: 0 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 10px)',
              opacity: 1,
              duration: 0.72,
              stagger: 0.12,
              ease: 'expo.out',
              clearProps: 'clipPath,opacity',
              scrollTrigger: {
                trigger: '.exec-ai-products',
                start: 'top 84%',
                once: true,
              },
            }
          );

          // Desktop editorial offset scrub between flagship product cards
          mm.add('(min-width: 1024px)', () => {
            if (aiCards[0] && aiCards[1]) {
              gsap.fromTo(
                aiCards[0],
                { y: 12 },
                {
                  y: -12,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: '.exec-ai-products',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 0.5,
                  },
                }
              );
              gsap.fromTo(
                aiCards[1],
                { y: -8 },
                {
                  y: 16,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: '.exec-ai-products',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 0.5,
                  },
                }
              );
            }
          });
        }
      }

      // ───────────────────────────────────────────────────────────────
      // 7. METHODOLOGY — Sequential Scroll-Scrubbed Pillar Rules
      // ───────────────────────────────────────────────────────────────
      const diffGrid = rootRef.current?.querySelector('.exec-diff-grid');
      if (diffGrid) {
        const rules = diffGrid.querySelectorAll<HTMLElement>('.exec-diff-card__rule');
        if (rules.length) {
          gsap.set(rules, { scaleX: 0 });
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: diffGrid,
              start: 'top 84%',
              end: 'bottom 58%',
              scrub: 0.45,
            },
          });
          rules.forEach((rule, idx) => {
            tl.to(
              rule,
              {
                scaleX: 1,
                duration: 0.32,
                ease: 'none',
              },
              idx * 0.22
            );
          });
        }
      }

      // ───────────────────────────────────────────────────────────────
      // 9. CLIENT VOICES — Focus Stage Scale & Lift Settle
      // ───────────────────────────────────────────────────────────────
      const voicesBox = rootRef.current?.querySelector('.exec-voices__box');
      if (voicesBox) {
        gsap.fromTo(
          voicesBox,
          { scale: 0.965, y: 24, opacity: 0.55 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: voicesBox,
              start: 'top 92%',
              end: 'top 56%',
              scrub: 0.45,
            },
          }
        );
      }

      // ───────────────────────────────────────────────────────────────
      // 11. INSIGHTS — Desktop Staggered Depth Across 3-Column Strip
      // ───────────────────────────────────────────────────────────────
      mm.add('(min-width: 1024px)', () => {
        const insightsGrid = rootRef.current?.querySelector('.exec-insights-grid');
        if (!insightsGrid) return;
        const cards = insightsGrid.querySelectorAll<HTMLElement>('.exec-insight-item');
        if (cards.length >= 3) {
          gsap.fromTo(
            cards[0],
            { y: 18 },
            {
              y: -10,
              ease: 'none',
              scrollTrigger: {
                trigger: insightsGrid,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
              },
            }
          );
          gsap.fromTo(
            cards[1],
            { y: -6 },
            {
              y: 12,
              ease: 'none',
              scrollTrigger: {
                trigger: insightsGrid,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
              },
            }
          );
          gsap.fromTo(
            cards[2],
            { y: 22 },
            {
              y: -14,
              ease: 'none',
              scrollTrigger: {
                trigger: insightsGrid,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
              },
            }
          );
        }
      });

      // ───────────────────────────────────────────────────────────────
      // 12. CLOSING BOOKEND — Backdrop Drift, Watermark & CTA Rise
      // ───────────────────────────────────────────────────────────────
      const closeBand = rootRef.current?.querySelector('#consultation');
      const watermark = rootRef.current?.querySelector('.exec-close__watermark');
      const closeGridBg = rootRef.current?.querySelector('.exec-close__grid-bg');
      const closeRight = rootRef.current?.querySelector('.exec-close__right');

      if (closeBand) {
        if (watermark) {
          gsap.fromTo(
            watermark,
            { rotation: -12, scale: 0.92, y: 28 },
            {
              rotation: 10,
              scale: 1.04,
              y: -24,
              ease: 'none',
              scrollTrigger: {
                trigger: closeBand,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
              },
            }
          );
        }

        if (closeGridBg) {
          gsap.fromTo(
            closeGridBg,
            { yPercent: -8 },
            {
              yPercent: 8,
              ease: 'none',
              scrollTrigger: {
                trigger: closeBand,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
              },
            }
          );
        }

        if (closeRight) {
          gsap.fromTo(
            closeRight,
            { y: 22, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.68,
              ease: 'expo.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: closeBand,
                start: 'top 78%',
                once: true,
              },
            }
          );
        }
      }

      // Generic section header & block reveals (fallback for simple elements)
      gsap.utils.toArray<HTMLElement>('.exec-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      // Staggered group reveals for remaining grids (metrics, packages, insights, diff cards)
      gsap.utils.toArray<HTMLElement>('.exec-stagger-group').forEach((group) => {
        if (group.classList.contains('exec-outcomes-bento') || group.classList.contains('exec-ai-products') || group.classList.contains('exec-story__facts')) {
          return;
        }
        const items = group.querySelectorAll<HTMLElement>('.exec-stagger-item');
        if (!items.length) return;
        gsap.fromTo(
          items,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.54,
            stagger: 0.06,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, rootRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowStickyCta(window.scrollY > window.innerHeight * 0.65);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div id="imprint-experience" ref={rootRef} className="exec-home">
      <ScrollProgressBar />
      <SectionScrollNav chapters={HOME_CHAPTERS} />
      <ExecutiveLoader />

      {/* 1. COMPACT DARK HERO — Full gist visible above the fold */}
      <section id="hero" ref={heroRef} className="exec-hero" aria-labelledby="home-title">
        <div ref={heroBackdropRef} className="exec-hero__backdrop" aria-hidden="true">
          {heroScene}
        </div>
        <div className="exec-hero__grid-lines" aria-hidden="true" />
        <div className="exec-hero__vignette" aria-hidden="true" />

        <div className="exec-shell exec-hero__inner">
          <div className="exec-hero__copy">
            <p className="exec-eyebrow exec-eyebrow--dark exec-hero__stagger">
              SAP Gold &amp; Oracle Enterprise Partner · Est. 2014
            </p>
            <MaskedHeading
              as="h1"
              id="home-title"
              mode="mount"
              delay={0.08}
              className="exec-hero__title"
              lines={[
                'Engineering the',
                <>
                  future of{' '}
                  <DrawnUnderline mode="mount" tone="dark" delay={0.55}>
                    <em>enterprise.</em>
                  </DrawnUnderline>
                </>,
              ]}
            />
            <p className="exec-hero__desc exec-hero__stagger">
              We partner with multinational leaders to modernise SAP, Oracle, cloud, and AI
              foundations—turning complex operations into measurable outcomes.
            </p>
            <div className="exec-hero__actions exec-hero__stagger">
              <Link href="/contact-us?mode=consultation" className="exec-btn exec-btn--primary-dark">
                Start a Conversation <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/services" className="exec-btn exec-btn--secondary-dark">
                Explore solutions <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="exec-hero__dock exec-hero__stagger">
            <div className="exec-hero__partners" aria-label="Verified enterprise accreditations">
              {ACCREDITATIONS.filter((item) => item.id !== 'sap-maturity-award').map((item) => (
                <a
                  key={item.id}
                  href={item.destinationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="exec-hero__partner"
                >
                  <Image
                    src={item.badgeSrc}
                    alt={item.badgeAlt}
                    width={item.badgeWidth}
                    height={item.badgeHeight}
                  />
                  <span>{item.title}</span>
                </a>
              ))}
            </div>

            <a href="#trust" className="exec-hero__scroll">
              <span>Explore</span>
              <ArrowDown size={13} className="exec-hero__scroll-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. DARK-TO-LIGHT HANDOFF SHEET */}
      <div id="handoff-sheet" ref={sheetRef} className="exec-sheet">
        <div className="exec-sheet__handle" aria-hidden="true" />

        {/* COMPACT PROOF STRIP: Metrics + Logos in one glance */}
        <section id="trust" className="exec-proof" aria-label="Scale and enterprise clients">
          <div className="exec-shell">
            <ScrollRule tone="light" label="01 · Scale &amp; reach" />
            <div className="exec-proof__metrics exec-stagger-group">
              {siteConfig.verifiedStats.map((stat) => (
                <div key={stat.label} className="exec-stagger-item">
                  <AnimatedStat
                    value={stat.value}
                    suffix={stat.suffix}
                    label={stat.label}
                    detail={stat.detail}
                    progress={stat.progress}
                  />
                </div>
              ))}
            </div>

            <div className="exec-clients-marquee-wrap">
              <div className="exec-clients-marquee-head">
                <p className="exec-eyebrow" style={{ marginBottom: 0 }}>
                  Selected clients
                </p>
                <Link href="/about-us" className="exec-text-link exec-text-link--compact">
                  About INK IT <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>

              <div className="exec-marquee" aria-label="Enterprise client logos">
                <div className="exec-marquee__row-parallax">
                  <div className="exec-marquee__track exec-marquee__track--fwd">
                    {[...allClients.slice(0, Math.ceil(allClients.length / 2)), ...allClients.slice(0, Math.ceil(allClients.length / 2))].map((client, idx) => (
                      <div key={`r1-${client.id}-${idx}`} className="exec-marquee__item" title={client.name}>
                        <Image
                          src={client.logoSrc || ''}
                          alt={client.name}
                          width={120}
                          height={44}
                        />
                        <span className="exec-marquee__name">{client.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="exec-marquee__row-parallax">
                  <div className="exec-marquee__track exec-marquee__track--rev">
                    {[...allClients.slice(Math.ceil(allClients.length / 2)), ...allClients.slice(Math.ceil(allClients.length / 2))].map((client, idx) => (
                      <div key={`r2-${client.id}-${idx}`} className="exec-marquee__item" title={client.name}>
                        <Image
                          src={client.logoSrc || ''}
                          alt={client.name}
                          width={120}
                          height={44}
                        />
                        <span className="exec-marquee__name">{client.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. OUTCOMES — Single-viewport 2-column Bento (3 compact stories + quote) */}
        <section id="proof" className="exec-section" aria-labelledby="outcomes-title">
          <div className="exec-shell">
            <ScrollRule tone="light" label="02 · Client outcomes" />
            <div className="exec-head">
              <div className="exec-head__left">
                <FocusText id="outcomes-title" className="exec-h2">
                  Real challenges. Proven outcomes.
                </FocusText>
              </div>
              <div className="exec-head__right">
                <p className="exec-lead">
                  How multinational organisations rely on INK IT to simplify critical operations.
                </p>
                <Link href="/case-study" className="exec-btn exec-btn--secondary-light exec-btn--sm">
                  All case studies <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="exec-outcomes-bento exec-stagger-group">
              <div className="exec-case-list">
                {featuredCases.map((study, idx) => (
                  <Link
                    key={study.id}
                    href={`/case-study/${study.slug}`}
                    className="exec-card exec-case-row exec-stagger-item"
                    onMouseMove={handleSpotlightMove}
                  >
                    <ClipParallaxMedia className="exec-case-row__media" parallaxAmount={8}>
                      {study.image ? (
                        <ContentImage
                          src={study.image}
                          alt={`${study.client} case study`}
                          sizes="(max-width: 767px) 100vw, 180px"
                        />
                      ) : (
                        <div className="exec-media-fallback">
                          <Image
                            src="/brand/ink-fingerprint-mark.svg"
                            alt=""
                            width={40}
                            height={40}
                          />
                        </div>
                      )}
                      <span className="exec-case-row__idx" data-numeric="true">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </ClipParallaxMedia>

                    <div className="exec-case-row__body">
                      <div className="exec-case-row__meta">
                        <span className="exec-case-row__client">{study.client}</span>
                        <span className="exec-meta-dot" aria-hidden="true" />
                        <span>{study.industry}</span>
                      </div>
                      <h3>{study.headline}</h3>
                      {study.metrics && study.metrics.length > 0 && (
                        <div className="exec-case-row__metrics">
                          {study.metrics.map((m, mi) => (
                            <span key={mi} className="exec-case-row__metric" data-numeric="true">
                              <strong>{m.value}</strong>
                              <span>{m.label}</span>
                            </span>
                          ))}
                        </div>
                      )}
                      {study.challenge && <p>{study.challenge}</p>}
                    </div>

                    <ArrowUpRight size={16} className="exec-case-row__arrow" aria-hidden="true" />
                  </Link>
                ))}
              </div>

              {featuredQuote && (
                <figure className="exec-featured-quote exec-stagger-item">
                  <EditorialQuoteBar tone="dark" />
                  <div>
                    <blockquote>
                      <ScrollHighlightText
                        tone="dark"
                        text={`“${stripHtml(featuredQuote.quote)}”`}
                        keywords={['strategic', 'partner', 'outcomes', 'delivery', 'support', 'seamless', 'team']}
                        offset={['start 90%', 'end 58%']}
                      />
                    </blockquote>
                  </div>
                  <figcaption>
                    <strong>{stripHtml(featuredQuote.client)}</strong>
                    <span>{stripHtml(featuredQuote.role)}</span>
                  </figcaption>
                </figure>
              )}
            </div>
          </div>
        </section>

        {/* 4. COMPANY STORY — Compact horizontal manifesto */}
        <section id="about" className="exec-section exec-story" aria-labelledby="story-title">
          <div className="exec-shell">
            <ScrollRule tone="light" label="03 · Our story" />
            <div className="exec-story__grid">
              <div>
                <MaskedHeading
                  id="story-title"
                  className="exec-h2"
                  lines={['Built for the complexity', 'of real business.']}
                />
                <StrikethroughSwap
                  legacy="Fragmented legacy silos"
                  modern="Unified clean core"
                />
                <Link href="/our-story" className="exec-text-link exec-text-link--compact" style={{ marginTop: 14 }}>
                  Discover our story <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>

              <div>
                <ScrollHighlightText
                  className="exec-story__statement"
                  tone="light"
                  keywords={['Melbourne', '2014', 'SAP', 'Oracle', 'resilient', 'clean-core', 'transformation']}
                  text="Founded in Melbourne in 2014, INK IT Solutions specialises in cloud and enterprise applications with deep expertise in SAP and Oracle. Our consultants embed alongside business and IT leaders to deliver resilient, clean-core transformation."
                />
                <div className="exec-story__facts exec-stagger-group">
                  <div className="exec-story__fact exec-stagger-item">
                    <strong data-numeric="true">2014</strong>
                    <span>Founded in Melbourne</span>
                  </div>
                  <div className="exec-story__fact exec-stagger-item">
                    <strong>ISO 27001</strong>
                    <span>Certified security</span>
                  </div>
                  <div className="exec-story__fact exec-stagger-item">
                    <strong>SAP Gold</strong>
                    <span>&amp; Oracle partner</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. CONNECTED ENTERPRISE — Scroll-pinned editorial split showcase */}
        <section id="what-we-do" className="exec-section" aria-labelledby="ecosystem-title">
          <div className="exec-shell">
            <ScrollRule tone="light" label="04 · Capabilities" />
          </div>
          <CapabilityMatrix services={initialData?.services || []} />
        </section>

        {/* 6. AI & FLAGSHIP PRODUCTS — Compact dark innovation band */}
        <section id="solutions" className="exec-section exec-ai-band" aria-labelledby="ai-title">
          <div className="exec-ai-band__grid-bg" aria-hidden="true" />
          <div className="exec-shell" style={{ position: 'relative', zIndex: 2 }}>
            <ScrollRule tone="dark" label="05 · AI &amp; IP" />
            <div className="exec-head">
              <div className="exec-head__left">
                <MaskedHeading
                  id="ai-title"
                  className="exec-h2 exec-h2--dark"
                  lines={[
                    'Make AI part of',
                    <>
                      the{' '}
                      <DrawnUnderline mode="scroll" tone="dark">
                        way you work.
                      </DrawnUnderline>
                    </>,
                  ]}
                />
              </div>
              <div className="exec-head__right">
                <p className="exec-lead exec-lead--dark">
                  Purpose-built SAP BTP extensions and packaged accelerators for everyday workflows.
                </p>
                <Link href="/services/sap-joule-service" className="exec-text-link exec-text-link--dark exec-text-link--compact">
                  Explore SAP Joule AI <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="exec-ai-products exec-stagger-group">
              {productsData.map((product, idx) => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  className="exec-ai-card exec-stagger-item"
                  onMouseMove={handleSpotlightMove}
                >
                  <div className="exec-ai-card__top">
                    <div className="exec-ai-card__meta">
                      <span className="exec-ai-card__badge">{product.badge}</span>
                      <span className="exec-ai-card__idx" data-numeric="true">
                        IP {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="exec-ai-card__title-row">
                      <h3>{product.name}</h3>
                      <ArrowUpRight size={18} className="exec-ai-card__arrow" aria-hidden="true" />
                    </div>
                    <p className="exec-ai-card__tagline">{stripHtml(product.tagline)}</p>
                    <p className="exec-ai-card__summary">{stripHtml(product.summary)}</p>
                  </div>

                  {product.heroMetrics?.length ? (
                    <div className="exec-ai-card__metrics">
                      {product.heroMetrics.slice(0, 3).map((metric) => (
                        <div key={metric.label} className="exec-ai-card__metric">
                          <strong data-numeric="true">{metric.value}</strong>
                          <span>{metric.label}</span>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </Link>
              ))}
            </div>

            <div className="exec-ai-packages exec-stagger-group">
              {PACKAGED_SOLUTIONS.slice(0, 4).map((pkg) => (
                <Link
                  key={pkg.slug}
                  href={`/services/${pkg.relatedServiceSlug}`}
                  className="exec-ai-pkg exec-stagger-item"
                >
                  <div>
                    <span className="exec-ai-pkg__time" data-numeric="true">
                      {pkg.timeline}
                    </span>
                    <span className="exec-ai-pkg__name">{stripHtml(pkg.name)}</span>
                  </div>
                  <ArrowUpRight size={14} className="exec-ai-pkg__icon" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 7. HOW WE DELIVER — Compact 4-pillar strip + 7-stage stepper */}
        <section id="methodology" className="exec-section" aria-labelledby="delivery-title">
          <div className="exec-shell">
            <ScrollRule tone="light" label="06 · Delivery" />
            <div className="exec-head">
              <div className="exec-head__left">
                <FocusText id="delivery-title" className="exec-h2">
                  From strategy to sustained value.
                </FocusText>
              </div>
              <div className="exec-head__right">
                <p className="exec-lead">
                  Global delivery continuity and SAP Activate discipline built to de-risk change.
                </p>
                <Link href="/services" className="exec-text-link exec-text-link--compact">
                  Explore services <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="exec-diff-grid exec-stagger-group">
              {siteConfig.whyChooseUs.map((item, idx) => (
                <div key={item.title} className="exec-diff-card exec-stagger-item">
                  <span className="exec-diff-card__num" data-numeric="true">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="exec-diff-card__rule" aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{stripHtml(item.detail)}</p>
                </div>
              ))}
            </div>

            {initialData?.sapActivateStages?.length ? (
              <div className="exec-reveal">
                <ActivateStepper stages={initialData.sapActivateStages} />
              </div>
            ) : null}
          </div>
        </section>

        {/* 8. INDUSTRIES */}
        <section id="industries" className="exec-section exec-compact-band">
          <div className="exec-shell">
            <ScrollRule tone="light" label="07 · Industries" />
            <IndustriesExplorer />
          </div>
        </section>

        {/* 9. CLIENT VOICES — Compact horizontal carousel */}
        <section id="voices" className="exec-section exec-voices" aria-labelledby="voices-title">
          <div className="exec-shell">
            <ScrollRule tone="light" label="08 · Client voices" />
            <VoicesCarousel items={carouselQuotes} />
          </div>
        </section>

        {/* 10. GLOBAL PRESENCE */}
        <section id="global-presence" className="exec-section exec-compact-band" aria-labelledby="global-title">
          <div className="exec-shell">
            <ScrollRule tone="light" label="09 · Global reach" />
            <div className="exec-head">
              <div className="exec-head__left">
                <MaskedHeading
                  id="global-title"
                  className="exec-h2"
                  lines={['Local understanding.', 'Global expertise.']}
                />
              </div>
              <div className="exec-head__right">
                <p className="exec-lead">
                  Melbourne HQ with delivery hubs across ANZ, India, Malaysia, Singapore, MEA, and US.
                </p>
                <Link href="/gcc" className="exec-text-link exec-text-link--compact">
                  Global delivery <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <GlobalOfficesMap />
          </div>
        </section>

        {/* 11. INSIGHTS — Compact 3-column editorial strip */}
        {posts.length > 0 && (
          <section
            id="insights"
            className="exec-section exec-insights-band"
            aria-labelledby="insights-title"
          >
            <div className="exec-shell">
              <ScrollRule tone="light" label="10 · Insights" />
              <div className="exec-head">
                <div className="exec-head__left">
                  <FocusText id="insights-title" className="exec-h2">
                    Ideas shaping enterprise technology.
                  </FocusText>
                </div>
                <div className="exec-head__right">
                  <Link href="/blog" className="exec-btn exec-btn--secondary-light exec-btn--sm">
                    View all insights <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="exec-insights-grid exec-stagger-group">
                {posts.slice(0, 3).map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="exec-insight-item exec-stagger-item"
                  >
                    {post.thumbnailImage && (
                      <ClipParallaxMedia className="exec-insight-item__media" parallaxAmount={10}>
                        <ContentImage
                          src={post.thumbnailImage}
                          alt={stripHtml(post.title)}
                          sizes="(max-width: 767px) 100vw, 33vw"
                        />
                      </ClipParallaxMedia>
                    )}
                    <div className="exec-insight-item__body">
                      <span className="exec-insight-item__cat">
                        {stripHtml(post.categoryName || 'Insights')}
                      </span>
                      <h3>{stripHtml(post.title)}</h3>
                      <span className="exec-text-link exec-text-link--compact exec-insight-item__link">
                        Read article <ArrowUpRight size={14} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 12. FINAL DARK BOOKEND CTA */}
        <section id="consultation" className="exec-section exec-close" aria-labelledby="close-title">
          <div className="exec-close__grid-bg" aria-hidden="true" />
          <div className="exec-close__watermark" aria-hidden="true">
            <Image src="/brand/ink-fingerprint-mark.svg" alt="" width={280} height={280} />
          </div>
          <div className="exec-shell" style={{ position: 'relative', zIndex: 2 }}>
            <ScrollRule tone="dark" label="11 · Next step" />
            <div className="exec-close__grid">
              <div>
                <KineticHeadline id="close-title" className="exec-close__title">
                  Let’s build{' '}
                  <DrawnUnderline mode="scroll" tone="dark">
                    what comes next.
                  </DrawnUnderline>
                </KineticHeadline>
              </div>
              <div className="exec-close__right">
                <p className="exec-lead exec-lead--dark">
                  Speak with our Melbourne partners and global architects about your roadmap,
                  SAP clean-core strategy, or operational priorities.
                </p>
                <div className="exec-close__actions">
                  <Link
                    href="/contact-us?mode=consultation"
                    className="exec-btn exec-btn--primary-dark"
                  >
                    Start a Conversation <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                  <Link href="/services" className="exec-btn exec-btn--secondary-dark">
                    Browse capabilities
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Mobile Sticky CTA */}
      <AnimatePresence>
        {showStickyCta && (
          <motion.div
            className="exec-sticky-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link href="/contact-us?mode=consultation" className="exec-btn exec-btn--primary-light">
              Start a Conversation <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
