'use client';

import React from 'react';

export type SplitTitleSize =
  | 'display-xl'
  | 'display-l'
  | 'display-m'
  | 'hero'
  | 'display'
  | 'h2'
  | 'compact'
  | 'h3';

interface SplitTitleProps {
  text: string;
  mobileText?: string;
  className?: string;
  tealPrefix?: string;
  whiteSuffix?: string;
  accentWords?: string[];
  size?: SplitTitleSize;
  as?: 'h1' | 'h2' | 'h3';
  style?: React.CSSProperties;
}

const SIZE_STYLES: Record<SplitTitleSize, React.CSSProperties> = {
  'display-xl': {
    fontSize: 'clamp(2.75rem, min(6.4vw, 13cqh), 6.5rem)',
    lineHeight: '1.04',
    letterSpacing: '-0.02em',
    fontFamily: 'var(--font-display), "Plus Jakarta Sans", sans-serif',
    fontWeight: '800',
    fontOpticalSizing: 'auto',
    textWrap: 'balance',
    overflowWrap: 'normal',
    wordBreak: 'keep-all',
  },
  hero: {
    fontSize: 'clamp(2.75rem, min(6.4vw, 13cqh), 6.5rem)',
    lineHeight: '1.04',
    letterSpacing: '-0.02em',
    fontFamily: 'var(--font-display), "Plus Jakarta Sans", sans-serif',
    fontWeight: '800',
    fontOpticalSizing: 'auto',
    textWrap: 'balance',
    overflowWrap: 'normal',
    wordBreak: 'keep-all',
  },
  'display-l': {
    fontSize: 'clamp(2.25rem, min(5.2vw, 10.5cqh), 5rem)',
    lineHeight: '1.04',
    letterSpacing: '-0.02em',
    fontFamily: 'var(--font-display), "Plus Jakarta Sans", sans-serif',
    fontWeight: '800',
    fontOpticalSizing: 'auto',
    textWrap: 'balance',
    overflowWrap: 'normal',
    wordBreak: 'keep-all',
  },
  display: {
    fontSize: 'clamp(2.25rem, min(5.2vw, 10.5cqh), 5rem)',
    lineHeight: '1.04',
    letterSpacing: '-0.02em',
    fontFamily: 'var(--font-display), "Plus Jakarta Sans", sans-serif',
    fontWeight: '800',
    fontOpticalSizing: 'auto',
    textWrap: 'balance',
    overflowWrap: 'normal',
    wordBreak: 'keep-all',
  },
  'display-m': {
    fontSize: 'clamp(2rem, min(3.9vw, 8.5cqh), 3.75rem)',
    lineHeight: '1.04',
    letterSpacing: '-0.015em',
    fontFamily: 'var(--font-display), "Plus Jakarta Sans", sans-serif',
    fontWeight: '800',
    fontOpticalSizing: 'auto',
    textWrap: 'balance',
    overflowWrap: 'normal',
    wordBreak: 'keep-all',
  },
  h2: {
    fontSize: 'clamp(2.25rem, min(5.2vw, 10.5cqh), 5rem)',
    lineHeight: '1.04',
    letterSpacing: '-0.02em',
    fontFamily: 'var(--font-display), "Plus Jakarta Sans", sans-serif',
    fontWeight: '800',
    fontOpticalSizing: 'auto',
    textWrap: 'balance',
    overflowWrap: 'normal',
    wordBreak: 'keep-all',
  },
  compact: {
    fontSize: 'clamp(1.65rem, min(3.0vw, 7cqh), 2.5rem)',
    lineHeight: '1.14',
    letterSpacing: '-0.015em',
    fontFamily: 'var(--font-display), "Plus Jakarta Sans", sans-serif',
    fontWeight: '800',
    fontOpticalSizing: 'auto',
    textWrap: 'balance',
    overflowWrap: 'normal',
    wordBreak: 'keep-all',
  },
  h3: {
    fontSize: 'clamp(1.35rem, min(2.4vw, 5.5cqh), 2.0rem)',
    lineHeight: '1.20',
    letterSpacing: '-0.01em',
    fontFamily: 'var(--font-display), "Plus Jakarta Sans", sans-serif',
    fontWeight: '700',
    fontOpticalSizing: 'auto',
    textWrap: 'balance',
    overflowWrap: 'normal',
    wordBreak: 'keep-all',
  },
};

interface WordItem {
  word: string;
  chars: string[];
  colorClass?: string;
}

export function SplitTitle({
  text,
  mobileText,
  className = '',
  tealPrefix,
  whiteSuffix,
  accentWords,
  size = 'h2',
  as: Component = 'h2',
  style,
}: SplitTitleProps) {
  const styles = SIZE_STYLES[size] || SIZE_STYLES.h2;

  const [isMobile, setIsMobile] = React.useState(false);
  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  const chosenText = isMobile && mobileText ? mobileText : text;

  let fullTitle = chosenText;
  let wordItems: WordItem[] = [];

  if (tealPrefix && whiteSuffix && (!isMobile || !mobileText)) {
    fullTitle = `${tealPrefix} ${whiteSuffix}`;
    const pWords = tealPrefix.split(/\s+/).filter(Boolean);
    const sWords = whiteSuffix.split(/\s+/).filter(Boolean);

    pWords.forEach((w) => {
      wordItems.push({
        word: w,
        chars: Array.from(w),
        colorClass: 'text-[#21C9BE]',
      });
    });

    sWords.forEach((w) => {
      wordItems.push({
        word: w,
        chars: Array.from(w),
        colorClass: 'text-[#F4F7FA]',
      });
    });
  } else {
    const rawWords = chosenText.split(/\s+/).filter(Boolean);
    const accentSet = new Set(accentWords?.map((w) => w.toLowerCase()) || []);
    wordItems = rawWords.map((w) => {
      const normalized = w.replace(/[^\w]/g, '').toLowerCase();
      return {
        word: w,
        chars: Array.from(w),
        colorClass: accentSet.has(normalized) ? 'text-[#65DCD0]' : undefined,
      };
    });
  }

  return (
    <Component
      className={`slide-title select-none font-display text-balance ${className}`}
      aria-label={fullTitle}
      style={{ ...styles, ...style }}
    >
      <span className="line block">
        {wordItems.map((item, wIdx) => {
          const wordDelay = Math.min(0.55, wIdx * 0.065).toFixed(3);
          const exitDelay = Math.min(0.15, wIdx * 0.03).toFixed(3);

          return (
            <React.Fragment key={`w-${wIdx}`}>
              <span className="word-mask">
                <span
                  data-word={item.word}
                  className={`word ${item.colorClass || ''}`}
                  style={
                    {
                      '--word-delay': `${wordDelay}s`,
                      '--exit-delay': `${exitDelay}s`,
                    } as React.CSSProperties
                  }
                >
                  {item.chars.map((ch, cIdx) => {
                    const charDelay = Math.min(0.22, cIdx * 0.014).toFixed(3);

                    return (
                      <span
                        key={`c-${wIdx}-${cIdx}`}
                        className="char"
                        aria-hidden="true"
                        style={
                          {
                            '--char-delay': `${charDelay}s`,
                          } as React.CSSProperties
                        }
                      >
                        {ch}
                      </span>
                    );
                  })}
                </span>
              </span>
              {wIdx < wordItems.length - 1 && ' '}
            </React.Fragment>
          );
        })}
      </span>
    </Component>
  );
}
