'use client';

import React, { useEffect, useRef, useState } from 'react';
import { noise3DGenerator, NOISE_3D_SIZE } from './noise3d';
import { qualityManager } from './quality';
import { gpuTimer } from './gpuTimer';

const DEBUG_SLICES = [8, 24, 40, 56];

export function Noise3DDebug() {
  const [ready, setReady] = useState(false);
  const [selectedChannel, setSelectedChannel] = useState<'all' | 'r' | 'g' | 'b' | 'a'>('all');
  const canvasRefs = useRef<Map<number, HTMLCanvasElement>>(new Map());

  useEffect(() => {
    // Poll until noise is generated
    const checkInterval = setInterval(() => {
      if (noise3DGenerator.isReady()) {
        setReady(true);
        clearInterval(checkInterval);
      }
    }, 100);

    return () => clearInterval(checkInterval);
  }, []);

  useEffect(() => {
    if (!ready) return;

    for (const z of DEBUG_SLICES) {
      const canvas = canvasRefs.current.get(z);
      if (!canvas) continue;

      const pixels = noise3DGenerator.getSlicePixels(z);
      if (!pixels) continue;

      const ctx = canvas.getContext('2d');
      if (!ctx) continue;

      const imgData = ctx.createImageData(NOISE_3D_SIZE, NOISE_3D_SIZE);
      const data = imgData.data;

      for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        const a = pixels[i + 3];

        if (selectedChannel === 'all') {
          data[i] = r;
          data[i + 1] = g;
          data[i + 2] = b;
          data[i + 3] = 255;
        } else if (selectedChannel === 'r') {
          data[i] = r;
          data[i + 1] = r;
          data[i + 2] = r;
          data[i + 3] = 255;
        } else if (selectedChannel === 'g') {
          data[i] = g;
          data[i + 1] = g;
          data[i + 2] = g;
          data[i + 3] = 255;
        } else if (selectedChannel === 'b') {
          data[i] = b;
          data[i + 1] = b;
          data[i + 2] = b;
          data[i + 3] = 255;
        } else if (selectedChannel === 'a') {
          data[i] = a;
          data[i + 1] = a;
          data[i + 2] = a;
          data[i + 3] = 255;
        }
      }

      ctx.putImageData(imgData, 0, 0);
    }
  }, [ready, selectedChannel]);

  const genMs = noise3DGenerator.getGenerationTimeMs();
  const tier = qualityManager.getActiveTier();
  const forcedTier = qualityManager.getForcedTier();
  const gpuMs = gpuTimer.getTimeMs('noise3d_generation');

  return (
    <div
      data-testid="noise3d-debug"
      data-noise-ms={genMs}
      data-slices-count={DEBUG_SLICES.length}
      className="fixed inset-x-6 top-16 z-50 p-6 bg-black/90 backdrop-blur-md border border-[#22A9A2]/40 rounded-xl max-w-5xl mx-auto shadow-2xl text-slate-200 font-sans"
    >
      <div className="flex items-center justify-between border-b border-[#22A9A2]/30 pb-4 mb-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-full bg-[#22A9A2] animate-pulse" />
            Noise3D GPU Volume Inspector (64³ RGBA8)
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Tileable Perlin-Worley cloud body (R), Worley FBM erosion (G), low-freq warp (B), lane mask (A)
          </p>
        </div>

        <div className="flex gap-4 items-center">
          <div className="text-right">
            <div className="text-xs text-slate-400">Generation Time</div>
            <div className="text-sm font-mono text-[#65DCD0] font-semibold">{genMs.toFixed(2)} ms</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-400">Active Tier</div>
            <div className="text-sm font-mono text-white font-semibold">
              Tier {tier} {forcedTier !== null ? `(forced)` : `(auto)`}
            </div>
          </div>
        </div>
      </div>

      {/* Channel Selector */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xs text-slate-400 mr-2">Channel view:</span>
        {(['all', 'r', 'g', 'b', 'a'] as const).map((ch) => (
          <button
            key={ch}
            onClick={() => setSelectedChannel(ch)}
            className={`px-3 py-1 text-xs rounded border transition-colors ${
              selectedChannel === ch
                ? 'bg-[#22A9A2] text-black font-semibold border-[#22A9A2]'
                : 'bg-black/40 text-slate-300 border-white/10 hover:border-[#22A9A2]/50'
            }`}
          >
            {ch === 'all'
              ? 'RGBA Composite'
              : ch === 'r'
              ? 'R (Perlin-Worley Body)'
              : ch === 'g'
              ? 'G (Worley FBM Erosion)'
              : ch === 'b'
              ? 'B (Domain Warp)'
              : 'A (Lane Mask)'}
          </button>
        ))}
      </div>

      {/* Slices Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {DEBUG_SLICES.map((z) => (
          <div key={z} className="flex flex-col items-center bg-[#050B17]/80 p-3 rounded-lg border border-white/5">
            <canvas
              ref={(el) => {
                if (el) canvasRefs.current.set(z, el);
                else canvasRefs.current.delete(z);
              }}
              width={NOISE_3D_SIZE}
              height={NOISE_3D_SIZE}
              className="w-36 h-36 rounded border border-[#22A9A2]/30 shadow-inner"
              style={{ imageRendering: 'pixelated' }}
            />
            <div className="mt-2 text-center">
              <div className="text-xs font-mono font-medium text-white">Slice z = {z} / 64</div>
              <div className="text-[11px] font-mono text-slate-400">depth: {(z / 64).toFixed(3)}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-white/10 flex justify-between text-xs text-slate-500 font-mono">
        <div>Resolution: 64 × 64 × 64 • WebGL3DRenderTarget • Linear / Repeat</div>
        <div>EXT_disjoint_timer_query: {gpuMs > 0 ? `${gpuMs.toFixed(2)} ms` : 'Fallback EMA'}</div>
      </div>
    </div>
  );
}
