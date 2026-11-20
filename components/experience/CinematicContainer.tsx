'use client';

import React from 'react';
import { Slides } from './Slides';
import { SatelliteDomProxies } from './Satellites';
import { StoriesProgress } from './StoriesProgress';
import { ToastContainer } from './Toast';

export function CinematicContainer() {
  return (
    <div className="cinematic-container fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {/* Header is hosted in root layout for cross-route presence (§Phase 1.4) */}
      <Slides />
      <StoriesProgress />
      <SatelliteDomProxies />
      <ToastContainer />
    </div>
  );
}
