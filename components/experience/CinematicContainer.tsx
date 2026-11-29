'use client';

import React from 'react';
import { Slides } from './Slides';
import { SatelliteDomProxies } from './Satellites';
import { StoriesProgress } from './StoriesProgress';
import { ToastContainer } from './Toast';
import type { HomepagePayload } from '@/lib/cms-types';

export function CinematicContainer({ initialData }: { initialData?: HomepagePayload }) {
  return (
    <div className="cinematic-container fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {/* Header is hosted in root layout for cross-route presence (§Phase 1.4) */}
      <Slides initialData={initialData} />
      <StoriesProgress />
      <SatelliteDomProxies />
      <ToastContainer />
    </div>
  );
}
