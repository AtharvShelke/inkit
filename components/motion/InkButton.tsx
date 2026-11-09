'use client';

import React, { useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { GSAP_EASE, getReducedMotion } from '@/lib/motion';

export interface InkButtonProps {
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  magnetic?: boolean;
  magneticStrength?: { x: number; y: number };
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  id?: string;
  'aria-label'?: string;
}

interface Ripple {
  x: number;
  y: number;
  size: number;
  id: number;
}

export function InkButton({
  href,
  type = 'button',
  disabled = false,
  onClick,
  variant = 'primary',
  magnetic = true,
  magneticStrength = { x: 0.2, y: 0.25 },
  className = '',
  style,
  children,
  id,
  'aria-label': ariaLabel,
}: InkButtonProps) {
  const buttonRef = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  // T8: Magnetic Pointer Follow (x*0.2, y*0.25)
  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!magnetic || getReducedMotion() || e.pointerType === 'touch' || !buttonRef.current) return;
      const rect = buttonRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = (e.clientX - centerX) * magneticStrength.x;
      const dy = (e.clientY - centerY) * magneticStrength.y;

      gsap.to(buttonRef.current, {
        x: dx,
        y: dy,
        duration: 0.25,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    },
    [magnetic, magneticStrength]
  );

  const handlePointerLeave = useCallback(() => {
    if (!buttonRef.current || getReducedMotion()) return;
    gsap.to(buttonRef.current, {
      x: 0,
      y: 0,
      duration: 0.65,
      ease: GSAP_EASE.elastic,
      overwrite: 'auto',
    });
  }, []);

  // T8: Radial Ink-Fill Expansion from Click Coordinates
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const size = Math.max(rect.width, rect.height) * 2.6;
      const newRipple: Ripple = { x, y, size, id: Date.now() + Math.random() };

      setRipples((prev) => [...prev, newRipple]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, 650);
    }
    onClick?.(e);
  };

  // Base styling per variant
  const baseClasses =
    'relative inline-flex items-center justify-center select-none overflow-hidden rounded-full font-medium transition-colors duration-200 cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2';

  const variantClasses = {
    primary:
      'bg-[#007f74] hover:bg-[#006b62] text-white shadow-[0_4px_16px_rgba(0,127,116,0.25)] border border-[#007f74]/20',
    secondary:
      'bg-slate-900 hover:bg-slate-800 text-white shadow-md border border-slate-700/50',
    outline:
      'bg-transparent hover:bg-black/[0.04] text-slate-800 border border-black/20 hover:border-[#007f74]',
    ghost:
      'bg-transparent hover:bg-black/[0.05] text-slate-700 hover:text-slate-900',
  }[variant];

  const rippleColor =
    variant === 'primary'
      ? 'bg-[#00524a]'
      : variant === 'outline' || variant === 'ghost'
      ? 'bg-[#007f74]/20'
      : 'bg-white/30';

  const content = (
    <>
      {/* Expanding Radial Ink Ripples */}
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className={`pointer-events-none absolute rounded-full ${rippleColor} animate-ping-once`}
          style={{
            left: r.x - r.size / 2,
            top: r.y - r.size / 2,
            width: r.size,
            height: r.size,
            animation: 'inkRipple 0.65s cubic-bezier(0.16, 1, 0.3, 1) forwards',
          }}
        />
      ))}
      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
    </>
  );

  if (href) {
    return (
      <Link
        ref={buttonRef as React.RefObject<HTMLAnchorElement>}
        id={id}
        href={href}
        onClick={handleClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-label={ariaLabel}
        data-transition="T8-InkButton"
        className={`${baseClasses} ${variantClasses} ${className}`}
        style={style}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={buttonRef as React.RefObject<HTMLButtonElement>}
      id={id}
      type={type}
      disabled={disabled}
      onClick={handleClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label={ariaLabel}
      data-transition="T8-InkButton"
      className={`${baseClasses} ${variantClasses} ${className}`}
      style={style}
    >
      {content}
    </button>
  );
}