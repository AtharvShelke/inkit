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
  size?: SplitTitleSize;
  as?: 'h1' | 'h2' | 'h3';
  style?: React.CSSProperties;
}

const SIZE_STYLES: Record<SplitTitleSize, React.CSSProperties> = {
  'display-xl': {
    fontSize: 'clamp(2.5rem, min(5.5vw, 11cqh), 5.5rem)',
    lineHeight: '1.06',
    letterSpacing: '-0.03em',
    fontFamily: 'var(--font-display), -apple-system, BlinkMacSystemFont, "SF Pro Display", "Plus Jakarta Sans", sans-serif',
    fontWeight: '800',
    fontOpticalSizing: 'auto',
    textWrap: 'balance',
    overflowWrap: 'normal',
    wordBreak: 'keep-all',
  },
  hero: {
    fontSize: 'clamp(2.5rem, min(5.5vw, 11cqh), 5.5rem)',
    lineHeight: '1.06',
    letterSpacing: '-0.03em',
    fontFamily: 'var(--font-display), -apple-system, BlinkMacSystemFont, "SF Pro Display", "Plus Jakarta Sans", sans-serif',
    fontWeight: '800',
    fontOpticalSizing: 'auto',
    textWrap: 'balance',
    overflowWrap: 'normal',
    wordBreak: 'keep-all',
  },
  'display-l': {
    fontSize: 'clamp(2.15rem, min(4.2vw, 9cqh), 4.25rem)',
    lineHeight: '1.08',
    letterSpacing: '-0.025em',
    fontFamily: 'var(--font-display), -apple-system, BlinkMacSystemFont, "SF Pro Display", "Plus Jakarta Sans", sans-serif',
    fontWeight: '800',
    fontOpticalSizing: 'auto',
    textWrap: 'balance',
    overflowWrap: 'normal',
    wordBreak: 'keep-all',
  },
  display: {
    fontSize: 'clamp(2.15rem, min(4.2vw, 9cqh), 4.25rem)',
    lineHeight: '1.08',
    letterSpacing: '-0.025em',
    fontFamily: 'var(--font-display), -apple-system, BlinkMacSystemFont, "SF Pro Display", "Plus Jakarta Sans", sans-serif',
    fontWeight: '800',
    fontOpticalSizing: 'auto',
    textWrap: 'balance',
    overflowWrap: 'normal',
    wordBreak: 'keep-all',
  },
  'display-m': {
    fontSize: 'clamp(1.85rem, min(3.5vw, 7.5cqh), 3.25rem)',
    lineHeight: '1.10',
    letterSpacing: '-0.02em',
    fontFamily: 'var(--font-display), -apple-system, BlinkMacSystemFont, "SF Pro Display", "Plus Jakarta Sans", sans-serif',
    fontWeight: '800',
    fontOpticalSizing: 'auto',
    textWrap: 'balance',
    overflowWrap: 'normal',
    wordBreak: 'keep-all',
  },
  h2: {
    fontSize: 'clamp(2.15rem, min(4.2vw, 9cqh), 4.25rem)',
    lineHeight: '1.08',
    letterSpacing: '-0.025em',
    fontFamily: 'var(--font-display), -apple-system, BlinkMacSystemFont, "SF Pro Display", "Plus Jakarta Sans", sans-serif',
    fontWeight: '800',
    fontOpticalSizing: 'auto',
    textWrap: 'balance',
    overflowWrap: 'normal',
    wordBreak: 'keep-all',
  },
  compact: {
    fontSize: 'clamp(1.6rem, min(2.8vw, 6.5cqh), 2.35rem)',
    lineHeight: '1.14',
    letterSpacing: '-0.015em',
    fontFamily: 'var(--font-display), -apple-system, BlinkMacSystemFont, "SF Pro Display", "Plus Jakarta Sans", sans-serif',
    fontWeight: '800',
    fontOpticalSizing: 'auto',
    textWrap: 'balance',
    overflowWrap: 'normal',
    wordBreak: 'keep-all',
  },
  h3: {
    fontSize: 'clamp(1.3rem, min(2.2vw, 5.2cqh), 1.85rem)',
    lineHeight: '1.20',
    letterSpacing: '-0.01em',
    fontFamily: 'var(--font-display), -apple-system, BlinkMacSystemFont, "SF Pro Display", "Plus Jakarta Sans", sans-serif',
    fontWeight: '700',
    fontOpticalSizing: 'auto',
    textWrap: 'balance',
    overflowWrap: 'normal',
    wordBreak: 'keep-all',
  },
};

interface WordItem {
  word: string;
  colorClass?: string;
}

export function SplitTitle({
  text,
  mobileText,
  className = '',
  tealPrefix,
  whiteSuffix,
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
        colorClass: 'text-[#21C9BE]',
      });
    });

    sWords.forEach((w) => {
      wordItems.push({
        word: w,
        colorClass: 'text-[#F4F7FA]',
      });
    });
  } else {
    const rawWords = chosenText.split(/\s+/).filter(Boolean);
    wordItems = rawWords.map((w) => ({
      word: w,
    }));
  }

  return (
    <Component
      className={`slide-title select-none font-display text-balance ${className}`}
      aria-label={fullTitle}
      style={{ ...styles, ...style }}
    >
      <span className="line block">
        {wordItems.map((item, wIdx) => {
          const wordDelay = Math.min(0.20, wIdx * 0.032).toFixed(3);
          const exitDelay = Math.min(0.08, wIdx * 0.012).toFixed(3);

          return (
            <React.Fragment key={`w-${wIdx}`}>
              <span className="word-mask">
                <span
                  className={`word ${item.colorClass || ''}`}
                  style={
                    {
                      '--word-delay': `${wordDelay}s`,
                      '--exit-delay': `${exitDelay}s`,
                    } as React.CSSProperties
                  }
                >
                  {item.word}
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
