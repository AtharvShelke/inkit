'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Activity, 
  ChevronRight
} from 'lucide-react';
import { Scene, MaskLines } from '@/components/motion';
import { Eyebrow, FingerprintMark } from '@/components/brand';
import { registerGsapPlugins } from '@/lib/motion';
import { setArchitectureProgress } from '@/components/three/progressRefs';
import { canRender3D } from '@/components/three/sceneVisibility';
import { 
  ARCH_STEPS, 
  ARCH_DIAGRAM_NODES, 
  ARCH_DIAGRAM_CONNECTIONS,
  ArchitectureStepInfo,
  ArchitectureDiagramNode
} from './ArchitectureStepsData';

const ArchitectureHub = dynamic(() => import('@/components/three/ArchitectureHub'), {
  ssr: false,
  loading: () => null,
});

registerGsapPlugins();

function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (callback: () => void) => {
      if (typeof window === 'undefined') return () => {};
      const matchMedia = window.matchMedia(query);
      matchMedia.addEventListener('change', callback);
      return () => matchMedia.removeEventListener('change', callback);
    },
    [query]
  );

  const getSnapshot = () => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  };

  const getServerSnapshot = () => false;

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

function subscribeTo3DPreferences(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  reducedMotion.addEventListener('change', callback);
  const connection = (navigator as Navigator & { connection?: EventTarget }).connection;
  connection?.addEventListener('change', callback);
  return () => {
    reducedMotion.removeEventListener('change', callback);
    connection?.removeEventListener('change', callback);
  };
}

export function ArchitectureExplorer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);

  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [pulseTime, setPulseTime] = useState<number>(0);
  const has3D = useSyncExternalStore(subscribeTo3DPreferences, canRender3D, () => false);

  const isReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const isMobile = useMediaQuery('(max-width: 1023px)');

  const currentStep: ArchitectureStepInfo = ARCH_STEPS[activeStepIdx] || ARCH_STEPS[0];

  // Pulse animation loop (SMIL-free) - only needed for SVG fallback when 3D is inactive
  useEffect(() => {
    if (isReducedMotion || has3D) return;
    let animId: number;
    let lastTime = performance.now();

    const loop = (currentTime: number) => {
      const dt = (currentTime - lastTime) / 1000;
      lastTime = currentTime;
      setPulseTime((t) => (t + dt * 0.4) % 1);
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isReducedMotion, has3D]);

  // Desktop Pinning via ScrollTrigger
  useEffect(() => {
    if (isReducedMotion || isMobile) {
      if (stRef.current) {
        stRef.current.kill();
        stRef.current = null;
      }
      return;
    }

    const container = containerRef.current;
    const pinEl = pinRef.current;
    if (!container || !pinEl) return;

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        pin: pinEl,
        pinSpacing: true,
        scrub: 1,
        onUpdate: (self) => {
          const p = self.progress;
          setScrollProgress(p);
          setArchitectureProgress(p);
          const stepIndex = Math.min(3, Math.floor(p * 4));
          setActiveStepIdx(stepIndex);
        },
      });
      stRef.current = st;
    }, container);

    return () => {
      ctx.revert();
      stRef.current = null;
    };
  }, [isReducedMotion, isMobile]);

  // Handle clicking on a step in the left list
  const handleStepClick = useCallback((index: number) => {
    setActiveStepIdx(index);
    if (!isMobile && !isReducedMotion && stRef.current) {
      const st = stRef.current;
      const targetProgress = [0.05, 0.35, 0.65, 0.95][index];
      const targetY = st.start + targetProgress * (st.end - st.start);
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }, [isMobile, isReducedMotion]);

  // Map of nodes for quick lookup
  const nodeMap = useMemo(() => {
    const map = new Map<string, ArchitectureDiagramNode>();
    ARCH_DIAGRAM_NODES.forEach((n) => map.set(n.id, n));
    return map;
  }, []);

  const hoveredNode = hoveredNodeId ? nodeMap.get(hoveredNodeId) : null;

  // Node color helper
  const getNodeColor = (type: ArchitectureDiagramNode['type'], isActive: boolean) => {
    if (!isActive) return '#475569';
    switch (type) {
      case 'core': return '#22A9A2'; // Mint Teal
      case 'integration': return '#38BDF8'; // Sky Cyan
      case 'ai': return '#A78BFA'; // Violet / Plum
      case 'cx': return '#F59E0B'; // Amber
      default: return '#22A9A2';
    }
  };

  return (
    <Scene 
      theme="dark" 
      id="scene-architecture" 
      title="Enterprise Architecture Explorer"
      className="text-white selection:bg-[#22A9A2]/30"
    >
      {/* Outer Scroll Track for Desktop Pinning (4 viewport heights) */}
      <div 
        ref={containerRef} 
        className={isMobile || isReducedMotion ? 'relative py-12 lg:py-16' : 'relative h-[400dvh]'}
      >
        {/* Pinned Desktop Viewport */}
        <div 
          ref={pinRef}
          className={`${
            isMobile || isReducedMotion 
              ? 'relative w-full' 
              : 'w-full h-[100dvh] flex flex-col justify-center overflow-hidden'
          } px-4 sm:px-6 lg:px-12 max-w-[1700px] mx-auto`}
        >
          {/* Main Grid: Left Step List & Right Topology Diagram */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* =========================================================
                LEFT COLUMN: STICKY PROGRESSIVE STEP LIST (Cols 1-5)
                ========================================================= */}
            <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
              
              {/* Header */}
              <div className="space-y-2">
                <Eyebrow variant="dark" icon={<Activity className="w-3.5 h-3.5 text-teal-300" />}>
                  Enterprise architecture topology
                </Eyebrow>
                <MaskLines as="h2" className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-white tracking-tight text-balance">
                  Zero-Debt Cloud Fabric
                </MaskLines>
                <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-[55ch]">
                  Explore how INK IT Solutions decouples core business logic, orchestrates side-by-side microservices on SAP BTP, and deploys contextual Joule AI agents with zero base-code modifications.
                </p>
              </div>

              {/* Step Navigation Rail */}
              <div 
                role="tablist" 
                aria-label="Architecture Steps"
                className="space-y-2.5"
              >
                {ARCH_STEPS.map((step, idx) => {
                  const isActive = activeStepIdx === idx;
                  return (
                    <button
                      key={step.id}
                      id={`arch-tab-${step.id}`}
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="architecture-diagram"
                      onClick={() => handleStepClick(idx)}
                      className={`w-full text-left transition-all duration-300 rounded-2xl p-4 cursor-pointer border ${
                        isActive
                          ? 'bg-white/[0.08] border-[#22A9A2]/40 shadow-lg shadow-[#22A9A2]/10 ring-1 ring-[#22A9A2]/30'
                          : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04] hover:border-white/10 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border transition-colors ${
                            isActive
                              ? 'bg-[#22A9A2]/20 border-[#22A9A2]/40 text-teal-200'
                              : 'bg-white/5 border-white/10 text-slate-200'
                          }`}>
                            STEP {step.number}
                          </span>
                          <h3 className={`text-base sm:text-lg font-display font-bold transition-colors ${
                            isActive ? 'text-white' : 'text-slate-300'
                          }`}>
                            {step.name}
                          </h3>
                        </div>
                        <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${
                          isActive ? 'text-[#22A9A2] rotate-90' : 'text-slate-400'
                        }`} />
                      </div>

                      {/* Active Step Expanded Detail */}
                      {isActive && (
                        <div className="mt-3.5 pt-3.5 border-t border-white/10 space-y-3">
                          <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                            {step.details}
                          </p>

                          {/* Active systems are named directly so the moving topology stays legible. */}
                          <div className="grid grid-cols-2 gap-x-3 gap-y-2 pt-1">
                            {step.highlightNodeIds.map((nodeId) => {
                              const node = nodeMap.get(nodeId);
                              if (!node) return null;
                              return (
                                <div key={node.id} className="min-w-0">
                                  <span className="block truncate text-[12px] font-semibold leading-4 text-teal-200">
                                    {node.label}
                                  </span>
                                  <span className="block truncate text-[12px] leading-4 text-slate-300">
                                    {node.role}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Scrub Progress Meter (Desktop) */}
              {!isMobile && !isReducedMotion && (
                <div className="flex items-center gap-3 pt-1">
                  <span className="text-xs font-sans text-slate-300">
                    Scroll to rewire architecture
                  </span>
                  <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#22A9A2] to-[#38BDF8] transition-all duration-150"
                      style={{ width: `${Math.round(scrollProgress * 100)}%` }}
                    />
                  </div>
                  <span className="font-mono text-xs text-teal-300 font-semibold">
                    {Math.round(scrollProgress * 100)}%
                  </span>
                </div>
              )}
            </div>

            {/* =========================================================
                RIGHT COLUMN: ONE LARGE TOPOLOGY DIAGRAM (Cols 6-12)
                ========================================================= */}
            <div className="lg:col-span-7 relative">
              <div 
                id="architecture-diagram"
                role="tabpanel"
                aria-labelledby={`arch-tab-${currentStep.id}`}
                tabIndex={0}
                className="relative w-full h-[480px] sm:h-[540px] lg:h-[620px] rounded-3xl bg-[#020d0b]/90 border border-white/10 shadow-2xl backdrop-blur-xl overflow-hidden flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#22A9A2]"
              >
                {/* 3D Architecture Hub View or Static Fallback SVG */}
                {has3D ? (
                  <ArchitectureHub
                    onHoverNode={setHoveredNodeId}
                    activeStepIdx={activeStepIdx}
                  />
                ) : (
                  <svg
                    viewBox="0 0 920 620"
                    className="w-full h-full select-none"
                    aria-label="Interactive Enterprise Architecture Topology Diagram"
                  >
                  <defs>
                    {/* Background Grid Pattern */}
                    <pattern id="arch-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(34, 169, 162, 0.05)" strokeWidth="1" />
                      <circle cx="40" cy="40" r="1" fill="rgba(34, 169, 162, 0.15)" />
                    </pattern>

                    {/* Radial Glow Filters */}
                    <radialGradient id="node-core-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#22A9A2" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#22A9A2" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="node-int-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="node-ai-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="node-cx-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Canvas Grid Background */}
                  <rect width="920" height="620" fill="url(#arch-grid)" />

                  {/* Concentric Architecture Boundary Rings */}
                  <circle cx="460" cy="320" r="140" fill="none" stroke="rgba(255,255,255,0.04)" strokeDasharray="4 6" />
                  <circle cx="460" cy="320" r="240" fill="none" stroke="rgba(255,255,255,0.03)" strokeDasharray="6 8" />
                  <circle cx="460" cy="320" r="340" fill="none" stroke="rgba(255,255,255,0.02)" strokeDasharray="8 10" />

                  {/* 1. Connection Lines between Nodes */}
                  <g className="connections-layer">
                    {ARCH_DIAGRAM_CONNECTIONS.map((conn) => {
                      const fromNode = nodeMap.get(conn.from);
                      const toNode = nodeMap.get(conn.to);
                      if (!fromNode || !toNode) return null;

                      const isLineActive = activeStepIdx >= conn.step;
                      const isHoveredRelated = !hoveredNodeId || hoveredNodeId === conn.from || hoveredNodeId === conn.to;
                      const lineColor = getNodeColor(toNode.type, isLineActive);

                      return (
                        <g key={conn.id} className="transition-opacity duration-300">
                          {/* Base Connection Track */}
                          <line
                            x1={fromNode.x}
                            y1={fromNode.y}
                            x2={toNode.x}
                            y2={toNode.y}
                            stroke={isLineActive ? lineColor : 'rgba(255,255,255,0.06)'}
                            strokeWidth={isLineActive ? 2 : 1}
                            strokeDasharray={isLineActive ? undefined : '4 4'}
                            opacity={hoveredNodeId ? (isHoveredRelated ? 0.9 : 0.15) : (isLineActive ? 0.65 : 0.2)}
                            className="transition-all duration-300"
                          />

                          {/* SMIL-Free Traveling Light Pulse */}
                          {isLineActive && !isReducedMotion && isHoveredRelated && (
                            <circle
                              cx={fromNode.x + (toNode.x - fromNode.x) * pulseTime}
                              cy={fromNode.y + (toNode.y - fromNode.y) * pulseTime}
                              r={3}
                              fill={lineColor}
                              opacity={0.85}
                            />
                          )}
                        </g>
                      );
                    })}
                  </g>

                  {/* 2. Interactive Architecture Nodes */}
                  <g className="nodes-layer">
                    {ARCH_DIAGRAM_NODES.map((node) => {
                      const isStepActive = activeStepIdx >= node.step;
                      const isCurrentStepFocus = currentStep.highlightNodeIds.includes(node.id);
                      const isHovered = hoveredNodeId === node.id;
                      const isAnyHovered = hoveredNodeId !== null;
                      const nodeColor = getNodeColor(node.type, isStepActive);

                      // Calculate opacity based on hover state (spec: dim to 0.35)
                      let nodeOpacity = 1;
                      if (isAnyHovered) {
                        nodeOpacity = isHovered ? 1 : 0.35;
                      } else if (!isStepActive) {
                        nodeOpacity = 0.35;
                      }

                      return (
                        <g
                          key={node.id}
                          data-node-id={node.id}
                          transform={`translate(${node.x}, ${node.y}) scale(${
                            isHovered ? 1.12 : isCurrentStepFocus ? 1.04 : 1
                          })`}
                          onMouseEnter={() => setHoveredNodeId(node.id)}
                          onMouseLeave={() => setHoveredNodeId(null)}
                          className="cursor-pointer transition-all duration-300 pointer-events-auto"
                          style={{
                            opacity: nodeOpacity,
                            transition: 'opacity 0.25s ease, transform 0.25s ease',
                          }}
                        >
                          {/* Radial Glow Ring for Active/Focus Nodes */}
                          {isStepActive && (
                            <circle
                              r={node.r + 14}
                              fill={
                                node.type === 'core' ? 'url(#node-core-glow)' :
                                node.type === 'integration' ? 'url(#node-int-glow)' :
                                node.type === 'ai' ? 'url(#node-ai-glow)' :
                                'url(#node-cx-glow)'
                              }
                            />
                          )}

                          {/* Outer Border Ring */}
                          <circle
                            r={node.r}
                            fill="#061816"
                            stroke={isStepActive ? nodeColor : 'rgba(255,255,255,0.1)'}
                            strokeWidth={isHovered ? 3 : isCurrentStepFocus ? 2.5 : 1.5}
                            className="transition-colors duration-300 pointer-events-auto"
                          />

                          {/* Inner Core Pulse Ring */}
                          <circle
                            r={node.r - 8}
                            fill={isStepActive ? 'rgba(255,255,255,0.03)' : 'transparent'}
                            stroke={nodeColor}
                            strokeWidth={1}
                            strokeDasharray={isCurrentStepFocus ? '3 3' : undefined}
                            opacity={isStepActive ? 0.6 : 0.2}
                          />

                          {/* Center Node Icon Dot */}
                          <circle
                            r={5}
                            fill={nodeColor}
                            opacity={isStepActive ? 1 : 0.4}
                          />

                          {/* Node Label Text (Geist Sans 12px+) */}
                          <text
                            y={node.r + 18}
                            textAnchor="middle"
                            fill={isStepActive ? '#ffffff' : '#64748b'}
                            fontSize="13"
                            fontWeight="600"
                            fontFamily="var(--font-sans), system-ui, sans-serif"
                            className="pointer-events-none select-none transition-colors duration-300"
                          >
                            {node.label}
                          </text>

                          {/* Node Role Sub-label */}
                          <text
                            y={node.r + 32}
                            textAnchor="middle"
                            fill={isStepActive ? nodeColor : '#475569'}
                            fontSize="11"
                            fontWeight="500"
                            fontFamily="var(--font-sans), system-ui, sans-serif"
                            className="pointer-events-none select-none transition-colors duration-300"
                          >
                            {node.role}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                </svg>
                )}

                {/* Floating Node Tooltip on Hover */}
                {hoveredNode && (
                  <div 
                    role="tooltip"
                    className="absolute top-5 left-5 right-5 sm:right-auto sm:max-w-md p-4 rounded-2xl bg-[#041411]/95 border border-[#22A9A2]/40 backdrop-blur-md shadow-2xl space-y-2 pointer-events-none transition-all duration-200 z-20"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#22A9A2]/20 text-[#22A9A2] border border-[#22A9A2]/30">
                        {hoveredNode.role}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        NODE::{hoveredNode.id.toUpperCase()}
                      </span>
                    </div>
                    <h4 className="text-base font-bold font-display text-white">
                      {hoveredNode.label}
                    </h4>
                    <p className="text-xs text-slate-300 font-sans leading-relaxed">
                      {hoveredNode.description}
                    </p>
                  </div>
                )}

                {/* Fingerprint Ridge Companion Badge */}
                <div 
                  className="absolute bottom-4 right-4 flex items-center gap-3 px-3.5 py-2 rounded-2xl bg-[#020b09]/90 border border-white/10 shadow-lg pointer-events-none z-10"
                >
                  <div className="w-10 h-10 flex items-center justify-center shrink-0">
                    <FingerprintMark size={36} glow={true} />
                  </div>
                  <div className="text-left hidden sm:block">
                    <div className="text-[12px] font-sans font-semibold text-[#22A9A2] flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] animate-pulse" />
                      Active system map
                    </div>
                    <div className="text-[12px] font-sans text-slate-300">
                      Step {currentStep.number}: {currentStep.name}
                    </div>
                  </div>
                </div>

                {/* Mobile Stepper Bar for Touch Devices */}
                {isMobile && (
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-1.5 p-1 rounded-xl bg-black/60 backdrop-blur-md border border-white/10">
                    {ARCH_STEPS.map((s, sIdx) => (
                      <button
                        key={s.id}
                        onClick={() => setActiveStepIdx(sIdx)}
                        className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold transition-all ${
                          activeStepIdx === sIdx
                            ? 'bg-[#22A9A2] text-white shadow-xs'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {s.number} {s.name.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </Scene>
  );
}
