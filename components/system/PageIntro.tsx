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
  eyebrow?: string;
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
    <header className="enterprise-page-intro relative z-10 border-b border-slate-200 pb-12 sm:pb-16 space-y-5">
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav
          aria-label="Breadcrumb"
          className={`flex flex-wrap items-center gap-2 text-xs text-slate-500 ${
            isCentered ? 'justify-center' : ''
          }`}
        >
          {breadcrumbs.map((bc, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
              {bc.href ? (
                <Link href={bc.href} className="hover:text-slate-900 transition-colors">
                  {bc.label}
                </Link>
              ) : (
                <span className="text-[#00857b] font-medium truncate max-w-xs">{bc.label}</span>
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
              ? 'max-w-4xl space-y-5'
              : 'max-w-4xl space-y-5'
        }
      >
        <div className={aside ? 'lg:col-span-7 xl:col-span-8 space-y-3' : 'space-y-3'}>
          {eyebrow && (
            <Eyebrow
              variant="light"
              icon={eyebrowIcon}
              className={isCentered ? 'justify-center' : ''}
            >
              {eyebrow}
            </Eyebrow>
          )}

          <MaskLines
            as="h1"
            className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold text-slate-900 tracking-tight leading-[1.15]"
          >
            {title}
          </MaskLines>

          <p
            className={`text-base sm:text-lg text-slate-600 leading-relaxed font-normal ${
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
