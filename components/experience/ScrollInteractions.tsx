'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

export interface ChapterItem {
  id: string;
  label: string;
  theme?: 'dark' | 'light';
}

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

      // If near the very bottom, lock to the last chapter
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        current = chapters[chapters.length - 1]?.id || current;
      }

      setActiveId(current);

      // Sync data-active attribute on sections for subtle CSS scroll-highlighting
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

function HighlightWord({
  word,
  progress,
  start,
  end,
}: {
  word: string;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
  start: number;
  end: number;
}) {
  const opacity = useTransform(progress, [start, end], [0.28, 1]);
  return (
    <motion.span className="exec-hl-word" style={{ opacity }}>
      {word}{' '}
    </motion.span>
  );
}

export function ScrollHighlightText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 88%', 'end 58%'],
  });

  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text]);

  if (reduced) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = Math.min(1, start + 1.8 / words.length);
        return (
          <HighlightWord
            key={`${word}-${index}`}
            word={word}
            progress={scrollYProgress}
            start={start}
            end={end}
          />
        );
      })}
    </p>
  );
}
