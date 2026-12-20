'use client';

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

export interface ChapterItem {
  id: string;
  label: string;
  theme?: 'dark' | 'light';
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function ScrollProgressBar() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (reduced) return null;

  return (
    <motion.div
      className="exec-scroll-progress"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

export function SectionScrollNav({ chapters }: { chapters: ChapterItem[] }) {
  const reduced = useReducedMotion();
  const [activeId, setActiveId] = useState(chapters[0]?.id || 'hero');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const elements = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const updateActive = () => {
      const marker = window.scrollY + window.innerHeight * 0.36;
      setVisible(window.scrollY > 180);

      let current = chapters[0]?.id || 'hero';
      for (const el of elements) {
        if (el.offsetTop <= marker) {
          current = el.id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        current = chapters[chapters.length - 1]?.id || current;
      }

      setActiveId(current);

      elements.forEach((el) => {
        if (el.id === current) {
          el.setAttribute('data-in-view', 'true');
        } else {
          el.removeAttribute('data-in-view');
        }
      });
    };

    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    updateActive();
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [chapters]);

  const activeChapter = chapters.find((c) => c.id === activeId);
  const isDark = activeChapter?.theme === 'dark';

  const scrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'start' });
  };

  return (
    <nav
      className={`exec-chapter-nav${visible ? ' is-visible' : ''}${isDark ? ' is-dark' : ' is-light'}`}
      aria-label="Homepage sections"
    >
      <ul className="exec-chapter-nav__list">
        {chapters.map((chapter) => {
          const isActive = chapter.id === activeId;
          return (
            <li key={chapter.id}>
              <button
                type="button"
                className={`exec-chapter-nav__btn${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
                aria-label={`Jump to ${chapter.label}`}
                onClick={() => scrollTo(chapter.id)}
              >
                <span className="exec-chapter-nav__label">{chapter.label}</span>
                <span className="exec-chapter-nav__dot" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/* ==========================================================================
   1. Progressive Text Illumination + Contextual Keyword Highlighting
   ========================================================================== */
function HighlightWord({
  word,
  progress,
  start,
  end,
  isKeyword,
  tone,
}: {
  word: string;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
  start: number;
  end: number;
  isKeyword: boolean;
  tone: 'light' | 'dark';
}) {
  const opacity = useTransform(progress, [start, end], [0.24, 1]);
  const highlightScale = useTransform(progress, [start, Math.min(1, end + 0.06)], [0, 1]);

  if (isKeyword) {
    return (
      <span className={`exec-hl-keyword exec-hl-keyword--${tone}`}>
        <motion.span
          className="exec-hl-keyword__bg"
          style={{ scaleX: highlightScale }}
          aria-hidden="true"
        />
        <motion.span className="exec-hl-word exec-hl-word--accent" style={{ opacity }}>
          {word}
        </motion.span>{' '}
      </span>
    );
  }

  return (
    <motion.span className="exec-hl-word" style={{ opacity }}>
      {word}{' '}
    </motion.span>
  );
}

export function ScrollHighlightText({
  text,
  className,
  keywords = [],
  tone = 'light',
  offset = ['start 88%', 'end 55%'],
}: {
  text: string;
  className?: string;
  keywords?: string[];
  tone?: 'light' | 'dark';
  offset?: [string, string];
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: offset as ['start end', 'end start'],
  });

  const normalizedKeywords = useMemo(
    () => new Set(keywords.map((k) => k.toLowerCase().replace(/[^a-z0-9-]/g, ''))),
    [keywords]
  );
  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text]);

  if (reduced) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => {
        const clean = word.toLowerCase().replace(/[^a-z0-9-]/g, '');
        const isKeyword = normalizedKeywords.has(clean);
        const start = index / words.length;
        const end = Math.min(1, start + 1.9 / words.length);
        return (
          <HighlightWord
            key={`${word}-${index}`}
            word={word}
            progress={scrollYProgress}
            start={start}
            end={end}
            isKeyword={isKeyword}
            tone={tone}
          />
        );
      })}
    </p>
  );
}

/* ==========================================================================
   2. Scroll-Drawn & Entrance SVG Underline
   ========================================================================== */
export function DrawnUnderline({
  children,
  mode = 'scroll',
  tone = 'dark',
  className = '',
  delay = 0.45,
}: {
  children: ReactNode;
  mode?: 'mount' | 'scroll';
  tone?: 'dark' | 'light';
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 86%', 'end 52%'],
  });
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <span ref={ref} className={`exec-drawn-underline exec-drawn-underline--${tone} ${className}`}>
      <span className="exec-drawn-underline__text">{children}</span>
      <svg
        className="exec-drawn-underline__svg"
        viewBox="0 0 220 14"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {reduced ? (
          <path
            d="M2 10.5C58 4.2 148 3.2 218 8.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        ) : mode === 'mount' ? (
          <motion.path
            d="M2 10.5C58 4.2 148 3.2 218 8.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.85, delay, ease: EASE_OUT_EXPO }}
          />
        ) : (
          <motion.path
            d="M2 10.5C58 4.2 148 3.2 218 8.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            style={{ pathLength }}
          />
        )}
      </svg>
    </span>
  );
}

/* ==========================================================================
   3. Line-by-Line Masked Display Reveal
   ========================================================================== */
export function MaskedHeading({
  as: Tag = 'h2',
  id,
  lines,
  className = '',
  mode = 'inView',
  delay = 0,
}: {
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
  lines: ReactNode[];
  className?: string;
  mode?: 'mount' | 'inView';
  delay?: number;
}) {
  const reduced = useReducedMotion();

  return (
    <Tag id={id} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="exec-mask-line">
          {reduced ? (
            <span className="exec-mask-line__inner">{line}</span>
          ) : mode === 'mount' ? (
            <motion.span
              className="exec-mask-line__inner"
              initial={{ y: '108%', opacity: 0.01 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{
                duration: 0.72,
                delay: delay + i * 0.09,
                ease: EASE_OUT_EXPO,
              }}
            >
              {line}
            </motion.span>
          ) : (
            <motion.span
              className="exec-mask-line__inner"
              initial={{ y: '108%', opacity: 0.01 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.62,
                delay: delay + i * 0.075,
                ease: EASE_OUT_EXPO,
              }}
            >
              {line}
            </motion.span>
          )}
        </span>
      ))}
    </Tag>
  );
}

/* ==========================================================================
   4. Scroll-Linked Text Sharpening (Blur → Focus)
   ========================================================================== */
export function FocusText({
  children,
  className = '',
  as = 'h2',
  id,
}: {
  children: ReactNode;
  className?: string;
  as?: 'h2' | 'h3' | 'p';
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 92%', 'start 62%'],
  });
  const blurValue = useTransform(scrollYProgress, [0, 1], [5, 0]);
  const filter = useTransform(blurValue, (v) => `blur(${v.toFixed(2)}px)`);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.35, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [14, 0]);

  const Tag = as;

  if (reduced) {
    return (
      <Tag id={id} className={className}>
        {children}
      </Tag>
    );
  }

  return (
    <div ref={ref}>
      <motion.div style={{ filter, opacity, y }}>
        <Tag id={id} className={className}>
          {children}
        </Tag>
      </motion.div>
    </div>
  );
}

/* ==========================================================================
   5. Kinetic Scroll-Linked Headline (Closing Narrative Culmination)
   ========================================================================== */
export function KineticHeadline({
  children,
  className = '',
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 94%', 'start 48%'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });
  const scale = useTransform(smooth, [0, 1], [0.94, 1]);
  const y = useTransform(smooth, [0, 1], [20, 0]);
  const opacity = useTransform(smooth, [0, 0.7], [0.4, 1]);
  const letterSpacing = useTransform(smooth, [0, 1], ['0.005em', '-0.04em']);

  if (reduced) {
    return (
      <h2 id={id} className={className}>
        {children}
      </h2>
    );
  }

  return (
    <div ref={ref}>
      <motion.h2
        id={id}
        className={className}
        style={{ scale, y, opacity, letterSpacing, transformOrigin: 'left center' }}
      >
        {children}
      </motion.h2>
    </div>
  );
}

/* ==========================================================================
   6. Editorial Strikethrough → Replacement
   ========================================================================== */
export function StrikethroughSwap({
  legacy,
  modern,
  className = '',
}: {
  legacy: string;
  modern: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 86%', 'start 52%'],
  });
  const strikeScale = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });
  const modernOpacity = useTransform(scrollYProgress, [0.35, 0.9], [0.25, 1]);
  const modernX = useTransform(scrollYProgress, [0.35, 0.9], [8, 0]);

  return (
    <div ref={ref} className={`exec-strike-swap ${className}`}>
      <span className="exec-strike-swap__legacy">
        {legacy}
        <motion.span
          className="exec-strike-swap__line"
          style={reduced ? { scaleX: 1 } : { scaleX: strikeScale }}
          aria-hidden="true"
        />
      </span>
      <span className="exec-strike-swap__arrow" aria-hidden="true">→</span>
      <motion.span
        className="exec-strike-swap__modern"
        style={reduced ? undefined : { opacity: modernOpacity, x: modernX }}
      >
        {modern}
      </motion.span>
    </div>
  );
}

/* ==========================================================================
   7. Scroll-Drawn Architectural Section Divider
   ========================================================================== */
export function ScrollRule({
  tone = 'light',
  label,
  className = '',
}: {
  tone?: 'light' | 'dark';
  label?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 92%', 'start 58%'],
  });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div ref={ref} className={`exec-scroll-rule exec-scroll-rule--${tone} ${className}`} aria-hidden="true">
      <div className="exec-scroll-rule__track">
        <motion.span
          className="exec-scroll-rule__fill"
          style={reduced ? { scaleX: 1 } : { scaleX }}
        />
      </div>
      {label && <span className="exec-scroll-rule__label" data-numeric="true">{label}</span>}
    </div>
  );
}

/* ==========================================================================
   8. Clip-Path Reveal + Scroll-Linked Image Parallax
   ========================================================================== */
export function ClipParallaxMedia({
  children,
  className = '',
  parallaxAmount = 10,
}: {
  children: ReactNode;
  className?: string;
  parallaxAmount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-parallaxAmount, parallaxAmount]);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={`exec-clip-media ${className}`}
      initial={{ clipPath: 'inset(0% 0% 10% 0% round 6px)', opacity: 0.85 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 6px)', opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
    >
      <motion.div className="exec-clip-media__inner" style={{ y, scale: 1.07 }}>
        {children}
      </motion.div>
    </motion.div>
  );
}

/* ==========================================================================
   9. Animated Vertical Quote Accent Bar
   ========================================================================== */
export function EditorialQuoteBar({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 88%', 'end 55%'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <span
      ref={ref}
      className={`exec-quote-bar exec-quote-bar--${tone}`}
      aria-hidden="true"
    >
      <motion.span
        className="exec-quote-bar__fill"
        style={reduced ? { scaleY: 1 } : { scaleY }}
      />
    </span>
  );
}
