'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { scrollDirector } from './ScrollDirector';
import { experienceLifecycle } from './ExperienceLifecycle';
import { ExperienceFallback } from './ExperienceFallback';
import type { HomepagePayload } from '@/lib/cms-types';

const ExperienceCanvas = dynamic(() => import('./ExperienceCanvas').then((module) => module.ExperienceCanvas), { ssr: false });

const SatelliteProxies = dynamic(() => import('./Satellites').then((module) => module.SatelliteDomProxies), { ssr: false });

function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);
  const [supported, setSupported] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
    const check = () => {
      if (!query.matches) {
        setSupported(false);
        return;
      }
      try {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('webgl2');
        setSupported(Boolean(context));
        context?.getExtension('WEBGL_lose_context')?.loseContext();
      } catch {
        setSupported(false);
      }
    };
    check();
    query.addEventListener('change', check);
    return () => query.removeEventListener('change', check);
  }, []);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!supported || !visible) return;
    experienceLifecycle.skipToInteractive();
    scrollDirector.init();
    return () => scrollDirector.destroy();
  }, [supported, visible]);

  return (
    <div ref={ref} className="exec-hero__webgl enterprise-webgl">
      {supported && <ExperienceCanvas active={visible} />}
      {supported && visible && <SatelliteProxies onSelect={(id) => window.dispatchEvent(new CustomEvent('inkit-select-capability', { detail: id }))} />}
    </div>
  );
}

export function ExperienceRoot({ initialData }: { initialData?: HomepagePayload }) {
  return <ExperienceFallback initialData={initialData} heroScene={<HeroScene />} />;
}
