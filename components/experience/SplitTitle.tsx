'use client';

import React from 'react';

interface SplitTitleProps {
  text: string;
  className?: string;
  tealPrefix?: string;
  whiteSuffix?: string;
}

export function SplitTitle({ text, className = '', tealPrefix, whiteSuffix }: SplitTitleProps) {
  if (tealPrefix && whiteSuffix) {
    const fullText = `${tealPrefix} ${whiteSuffix}`;
    const charsPrefix = tealPrefix.split('');
    const charsSuffix = whiteSuffix.split('');

    return (
      <h2
        className={`slide-title text-[#F4F7FA] font-extrabold tracking-tight ${className}`}
        aria-label={fullText}
        style={{
          fontSize: 'clamp(2.75rem, 6.5vw, 6.75rem)',
          lineHeight: '1.02',
          letterSpacing: '-0.01em',
        }}
      >
        <span className="text-[#21C9BE] inline-block mr-3">
          {charsPrefix.map((ch, idx) => (
            <span
              key={`pre-${idx}`}
              className="char"
              aria-hidden="true"
              style={{ transitionDelay: `${idx * 0.035}s` }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </span>
        <span className="text-white inline-block">
          {charsSuffix.map((ch, idx) => (
            <span
              key={`suf-${idx}`}
              className="char"
              aria-hidden="true"
              style={{ transitionDelay: `${(charsPrefix.length + idx + 1) * 0.035}s` }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </span>
      </h2>
    );
  }

  const chars = text.split('');

  return (
    <h2
      className={`slide-title text-[#F4F7FA] font-extrabold tracking-tight ${className}`}
      aria-label={text}
      style={{
        fontSize: 'clamp(2.75rem, 6.5vw, 6.75rem)',
        lineHeight: '1.02',
        letterSpacing: '-0.01em',
      }}
    >
      {chars.map((ch, idx) => (
        <span
          key={idx}
          className="char"
          aria-hidden="true"
          style={{ transitionDelay: `${idx * 0.035}s` }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </h2>
  );
}
