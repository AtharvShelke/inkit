import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Eyebrow } from '@/components/brand/Eyebrow';
import { MaskLines } from '@/components/motion';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageIntroProps {
  breadcrumbs?: BreadcrumbItem[];
  eyebrow: string;
  eyebrowIcon?: React.ReactNode;
  title: string;
  description: string;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  align?: 'left' | 'center';
}

export function PageIntro({
  breadcrumbs,
  eyebrow,
  eyebrowIcon,
  title,
  description,
  actions,
  aside,
  align = 'left',
}: PageIntroProps) {
  const isCentered = align === 'center' && !aside;

  return (
    <header className="relative z-10 border-b border-white/[0.08] pb-7 sm:pb-8 space-y-4">
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav
          aria-label="Breadcrumb"
          className={`flex flex-wrap items-center gap-2 text-xs text-slate-400 ${
            isCentered ? 'justify-center' : ''
          }`}
        >
          {breadcrumbs.map((bc, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />}
              {bc.href ? (
                <Link href={bc.href} className="hover:text-white transition-colors">
                  {bc.label}
                </Link>
              ) : (
                <span className="text-[#54F0E4] font-medium truncate max-w-xs">{bc.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>
      )}

      <div
        className={
          aside
            ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-center'
            : isCentered
              ? 'text-center max-w-3xl mx-auto space-y-3'
              : 'max-w-3xl space-y-3'
        }
      >
        <div className={aside ? 'lg:col-span-7 xl:col-span-8 space-y-3' : 'space-y-3'}>
          <Eyebrow
            variant="dark"
            icon={eyebrowIcon}
            className={isCentered ? 'justify-center' : ''}
          >
            {eyebrow}
          </Eyebrow>

          <MaskLines
            as="h1"
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-[1.15]"
          >
            {title}
          </MaskLines>

          <p
            className={`text-xs sm:text-sm text-slate-300 leading-relaxed font-normal ${
              isCentered ? 'max-w-2xl mx-auto' : 'max-w-2xl'
            }`}
          >
            {description}
          </p>

          {actions && (
            <div
              className={`pt-1.5 flex flex-wrap items-center gap-2.5 ${
                isCentered ? 'justify-center' : ''
              }`}
            >
              {actions}
            </div>
          )}
        </div>

        {aside && <div className="lg:col-span-5 xl:col-span-4">{aside}</div>}
      </div>
    </header>
  );
}
