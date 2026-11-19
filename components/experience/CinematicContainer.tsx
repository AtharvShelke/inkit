'use client';

import React from 'react';
import { Header } from './Header';
import { Slides } from './Slides';

export function CinematicContainer() {
  return (
    <div
      className="cinematic-container fixed inset-0 flex flex-col justify-between pointer-events-none z-10 px-5 sm:px-10 lg:px-[60px] pb-6 sm:pb-10 overflow-hidden"
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        pointerEvents: 'none',
        zIndex: 10,
      }}
    >
      <Header />
      <Slides />
    </div>
  );
}
