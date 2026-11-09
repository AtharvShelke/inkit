'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ChevronRight, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MOTION, getReducedMotion } from '@/lib/motion';

interface KineticPageHeaderProps {
  badge?: string;
  title: string;
  subtitle: string;
  breadcrumb?: { label: string; href: string }[];
}

export function KineticPageHeader({
  badge = 'Enterprise Architecture',
  title,
  subtitle,
  breadcrumb,
}: KineticPageHeaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    if (getReducedMotion() || !titleRef.current) return;

    gsap.fromTo(
      titleRef.current,
      { y: 35, opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' },
      {
        y: 0,
        opacity: 1,
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: MOTION.durations.deliberate * 1.4,
        ease: 'power4.out',
      }
    );
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative py-12 sm:py-16 overflow-hidden">
      {/* Breadcrumb strip if provided */}
      {breadcrumb && breadcrumb.length > 0 && (
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500">
            <li>
              <Link href="/" className="hover:text-[#00a397] transition-colors">
                Home
              </Link>
            </li>
            {breadcrumb.map((b, i) => (
              <li key={i} className="flex items-center gap-1.5">
                <ChevronRight className="w-3 h-3 text-slate-400" />
                {i === breadcrumb.length - 1 ? (
                  <span className="text-[#00a397] font-semibold">{b.label}</span>
                ) : (
                  <Link href={b.href} className="hover:text-[#00a397] transition-colors">
                    {b.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}

      {/* Pill Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00a397]/10 border border-[#00a397]/20 text-[#00a397] text-xs font-mono font-semibold mb-4">
        <Sparkles className="w-3.5 h-3.5" />
        <span>{badge}</span>
      </div>

      {/* Kinetic Title */}
      <h1
        ref={titleRef}
        className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#18181b] tracking-tight leading-[1.12] max-w-4xl will-change-transform"
      >
        {title}
      </h1>

      <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
        {subtitle}
      </p>
    </div>
  );
}

