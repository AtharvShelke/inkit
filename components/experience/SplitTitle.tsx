'use client';

import React from 'react';

export type SplitTitleSize = 'hero' | 'h2' | 'h3' | 'compact' | 'display';

interface SplitTitleProps {
  text: string;
  className?: string;
  tealPrefix?: string;
  whiteSuffix?: string;
  size?: SplitTitleSize;
  as?: 'h1' | 'h2' | 'h3';
}

const SIZE_STYLES: Record<SplitTitleSize, { fontSize: string; lineHeight: string; letterSpacing: string }> = {
  hero: {
    // 40px mobile up to 76px desktop — disciplined, high impact, safe for 3D planet breathing room
    fontSize: 'clamp(2.25rem, 4.8vw, 4.5rem)',
    lineHeight: '1.06',
    letterSpacing: '-0.025em',
  },
  display: {
    // 36px mobile up to 60px desktop
    fontSize: 'clamp(2.0rem, 4.2vw, 3.75rem)',
    lineHeight: '1.08',
    letterSpacing: '-0.02em',
  },
  h2: {
    // 32px mobile up to 50px desktop
    fontSize: 'clamp(1.85rem, 3.6vw, 3.15rem)',
    lineHeight: '1.10',
    letterSpacing: '-0.02em',
  },
  compact: {
    // 28px mobile up to 42px desktop
    fontSize: 'clamp(1.65rem, 3.0vw, 2.5rem)',
    lineHeight: '1.14',
    letterSpacing: '-0.015em',
  },
  h3: {
    // 22px mobile up to 32px desktop
    fontSize: 'clamp(1.35rem, 2.4vw, 2.0rem)',
    lineHeight: '1.20',
    letterSpacing: '-0.01em',
  },
};

export function SplitTitle({
  text,
  className = '',
  tealPrefix,
  whiteSuffix,
  size = 'h2',
  as: Component = 'h2',
}: SplitTitleProps) {
  const styles = SIZE_STYLES[size];

  if (tealPrefix && whiteSuffix) {
    const fullText = `${tealPrefix} ${whiteSuffix}`;
    const wordsPrefix = tealPrefix.split(' ');
    const wordsSuffix = whiteSuffix.split(' ');

    const prefixWordsWithOffsets = wordsPrefix.reduce<{ word: string; start: number }[]>((acc, word) => {
      const prev = acc[acc.length - 1];
      const start = prev ? prev.start + prev.word.length + 1 : 0;
      acc.push({ word, start });
      return acc;
    }, []);

    const prefixTotalLength = tealPrefix.length + 1;

    const suffixWordsWithOffsets = wordsSuffix.reduce<{ word: string; start: number }[]>((acc, word) => {
      const prev = acc[acc.length - 1];
      const start = prev ? prev.start + prev.word.length + 1 : prefixTotalLength;
      acc.push({ word, start });
      return acc;
    }, []);

    return (
      <Component
        className={`slide-title text-[#F4F7FA] font-extrabold tracking-tight select-none text-balance ${className}`}
        aria-label={fullText}
        style={styles}
      >
        <span className="text-[#21C9BE] inline-block mr-2.5">
          {prefixWordsWithOffsets.map(({ word, start }, wIdx) => {
            const chars = word.split('');
            return (
              <span key={`pw-${wIdx}`} className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">
                {chars.map((ch, cIdx) => (
                  <span
                    key={`p-${wIdx}-${cIdx}`}
                    className="char"
                    aria-hidden="true"
                    style={{ transitionDelay: `${(start + cIdx) * 0.028}s` }}
                  >
                    {ch}
                  </span>
                ))}
              </span>
            );
          })}
        </span>
        <span className="text-white inline-block">
          {suffixWordsWithOffsets.map(({ word, start }, wIdx) => {
            const chars = word.split('');
            return (
              <span key={`sw-${wIdx}`} className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">
                {chars.map((ch, cIdx) => (
                  <span
                    key={`s-${wIdx}-${cIdx}`}
                    className="char"
                    aria-hidden="true"
                    style={{ transitionDelay: `${(start + cIdx) * 0.028}s` }}
                  >
                    {ch}
                  </span>
                ))}
              </span>
            );
          })}
        </span>
      </Component>
    );
  }

  const words = text.split(' ');
  const wordsWithOffsets = words.reduce<{ word: string; start: number }[]>((acc, word) => {
    const prev = acc[acc.length - 1];
    const start = prev ? prev.start + prev.word.length + 1 : 0;
    acc.push({ word, start });
    return acc;
  }, []);

  return (
    <Component
      className={`slide-title text-[#F4F7FA] font-extrabold tracking-tight select-none text-balance ${className}`}
      aria-label={text}
      style={styles}
    >
      {wordsWithOffsets.map(({ word, start }, wIdx) => {
        const chars = word.split('');

        return (
          <span key={`w-${wIdx}`} className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">
            {chars.map((ch, cIdx) => (
              <span
                key={`c-${wIdx}-${cIdx}`}
                className="char"
                aria-hidden="true"
                style={{ transitionDelay: `${(start + cIdx) * 0.028}s` }}
              >
                {ch}
              </span>
            ))}
          </span>
        );
      })}
    </Component>
  );
}
