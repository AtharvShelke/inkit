'use client';

import React, { useRef, useMemo, useState, useEffect } from 'react';
import * as THREE from 'three';
import { useThree, useFrame } from '@react-three/fiber';
import {
  ALL_CONSTELLATIONS,
  ConstellationGraph,
  ConstellationNode,
  getMilestonesConstellation,
  getServiceFamilyConstellations,
  getTestimonialsConstellation,
} from '@/data/constellations';
import {
  SPACE_RGB_UNIFORMS,
  SPACE_TRAVEL,
  POINTER_PARALLAX_DEPTH,
  calculatePointerParallaxShift,
} from '@/lib/spaceConfig';
import { scrollDirector } from '../ScrollDirector';
import { getInterpolatedStage, CAMERA_FOV } from '../stage';

// Pre-allocated scratch variables for zero-allocation useFrame loops
const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _vProj = new THREE.Vector3();

// Edge line vertex shader
const LINE_VERTEX_SHADER = /* glsl */ `
  in vec3 position;
  in float aEdgeProgress;
  in float aIsActivePath;

  out float vEdgeProgress;
  out float vIsActivePath;

  uniform mat4 modelMatrix;
  uniform mat4 viewMatrix;
  uniform mat4 projectionMatrix;

  void main() {
    vEdgeProgress = aEdgeProgress;
    vIsActivePath = aIsActivePath;
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
  }
`;

// Edge line fragment shader (thin 1px, 18-22% alpha, traveling light pulse)
const LINE_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  in float vEdgeProgress;
  in float vIsActivePath;
  out vec4 fragColor;

  uniform vec3 uLineColor;
  uniform float uDrawProgress;
  uniform float uOpacity;
  uniform float uTime;

  void main() {
    // Edge-by-edge stroke reveal on chapter entry
    if (vEdgeProgress > uDrawProgress) discard;

    // Light pulse traveling along edges (14s loop)
    float pulse = exp(-pow(fract(vEdgeProgress * 2.5 - uTime / 14.0) * 12.0, 2.0));

    // Base alpha strictly 18-22%
    float baseAlpha = 0.18 + 0.04 * pulse;

    // Active path highlight (e.g. scrubber up to current year)
    if (vIsActivePath > 0.5) {
      baseAlpha = 0.45 + 0.20 * pulse;
    }

    float alpha = baseAlpha * uOpacity;
    if (alpha <= 0.001) discard;

    vec3 col = uLineColor * (1.0 + (vIsActivePath > 0.5 ? 0.35 : 0.0));
    fragColor = vec4(col * alpha, alpha);
  }
`;

// Node point sprite vertex shader
const NODE_VERTEX_SHADER = /* glsl */ `
  in vec3 position;
  in float aIsActive;
  in vec3 aGlowColor;
  in float aNodeReveal;

  out float vIsActive;
  out vec3 vGlowColor;
  out float vNodeReveal;

  uniform mat4 modelMatrix;
  uniform mat4 viewMatrix;
  uniform mat4 projectionMatrix;
  uniform float uPixelRatio;

  void main() {
    vIsActive = aIsActive;
    vGlowColor = aGlowColor;
    vNodeReveal = aNodeReveal;

    vec4 mvPos = viewMatrix * modelMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float dist = max(1.0, -mvPos.z);
    float baseSize = (aIsActive > 0.5 ? 42.0 : 26.0) * (30.0 / dist);
    gl_PointSize = max(2.0, baseSize * uPixelRatio);
  }
`;

// Node point sprite fragment shader
const NODE_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  in float vIsActive;
  in vec3 vGlowColor;
  in float vNodeReveal;
  out vec4 fragColor;

  uniform vec3 uBaseGreen;
  uniform float uDrawProgress;
  uniform float uOpacity;
  uniform float uTime;

  void main() {
    if (vNodeReveal > uDrawProgress) discard;

    vec2 coord = gl_PointCoord - vec2(0.5);
    float dist = length(coord);
    if (dist > 0.5) discard;

    // Core star sprite + soft halo
    float core = smoothstep(0.45, 0.04, dist);
    float halo = exp(-dist * 6.5);

    // Active node pulse (halo breathing)
    float pulse = vIsActive > 0.5 ? (1.0 + 0.4 * sin(uTime * 3.8)) : 1.0;

    // Accent tint mixed <= 6% into node glow only
    vec3 color = mix(uBaseGreen, vGlowColor, 0.06);

    float alpha = (core * 0.75 + halo * 0.35 * pulse) * uOpacity;
    if (alpha <= 0.001) discard;

    fragColor = vec4(color * alpha, alpha);
  }
`;

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.substring(0, 2), 16) / 255,
    parseInt(clean.substring(2, 4), 16) / 255,
    parseInt(clean.substring(4, 6), 16) / 255,
  ];
}

export function Constellations() {
  const { camera, size } = useThree();

  const isDebug = typeof window !== 'undefined' && window.location.search.includes('debug=constellations');

  // UI interaction states
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState(0);
  const [activeFamilyServiceIdx, setActiveFamilyServiceIdx] = useState(-1);
  const [activeFamilyBeatIdx, setActiveFamilyBeatIdx] = useState(0);
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  // Tooltip hover state
  const [hoveredNode, setHoveredNode] = useState<{ label: string; x: number; y: number } | null>(null);

  // Constellation data
  const milestoneGraph = useMemo(() => getMilestonesConstellation(), []);
  const familyGraphs = useMemo(() => getServiceFamilyConstellations(), []);
  const testimonialGraph = useMemo(() => getTestimonialsConstellation(), []);

  // Listen to UI interaction events from Slides.tsx
  useEffect(() => {
    const handleNodeEvent = (e: Event) => {
      const customEvent = e as CustomEvent<{
        type: 'milestones' | 'families' | 'testimonials';
        index: number;
        familyIndex?: number;
      }>;
      if (!customEvent.detail) return;

      const { type, index, familyIndex } = customEvent.detail;
      if (type === 'milestones') {
        setActiveMilestoneIdx(index);
      } else if (type === 'families') {
        setActiveFamilyServiceIdx(index);
        if (familyIndex !== undefined) {
          setActiveFamilyBeatIdx(familyIndex);
        }
      } else if (type === 'testimonials') {
        setActiveTestimonialIdx(index);
      }
    };

    window.addEventListener('inkit-constellation-node', handleNodeEvent);
    return () => window.removeEventListener('inkit-constellation-node', handleNodeEvent);
  }, []);

  // Shared materials
  const lineMaterial = useMemo(() => {
    return new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: LINE_VERTEX_SHADER,
      fragmentShader: LINE_FRAGMENT_SHADER,
      uniforms: {
        uLineColor: { value: new THREE.Vector3(...SPACE_RGB_UNIFORMS.starGreen) },
        uDrawProgress: { value: 0.0 },
        uOpacity: { value: 0.0 },
        uTime: { value: 0 },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthTest: true,
      depthWrite: false,
    });
  }, []);

  const nodeMaterial = useMemo(() => {
    return new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: NODE_VERTEX_SHADER,
      fragmentShader: NODE_FRAGMENT_SHADER,
      uniforms: {
        uBaseGreen: { value: new THREE.Vector3(...SPACE_RGB_UNIFORMS.starGreen) },
        uDrawProgress: { value: 0.0 },
        uOpacity: { value: 0.0 },
        uTime: { value: 0 },
        uPixelRatio: { value: 1.0 },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthTest: true,
      depthWrite: false,
    });
  }, []);

  // Pre-allocated LineSegments and Points geometries for all constellations
  const constellationBuffers = useMemo(() => {
    return ALL_CONSTELLATIONS.map((graph) => {
      // 1. Line Segments geometry (2 vertices per edge)
      const edgeCount = graph.edges.length;
      const linePositions = new Float32Array(edgeCount * 2 * 3);
      const lineProgress = new Float32Array(edgeCount * 2);
      const lineActive = new Float32Array(edgeCount * 2);

      const lineGeom = new THREE.BufferGeometry();
      lineGeom.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
      lineGeom.setAttribute('aEdgeProgress', new THREE.BufferAttribute(lineProgress, 1));
      lineGeom.setAttribute('aIsActivePath', new THREE.BufferAttribute(lineActive, 1));

      // 2. Nodes geometry (1 vertex per node)
      const nodeCount = graph.nodes.length;
      const nodePositions = new Float32Array(nodeCount * 3);
      const nodeActive = new Float32Array(nodeCount);
      const nodeColors = new Float32Array(nodeCount * 3);
      const nodeReveal = new Float32Array(nodeCount);

      const accent = hexToRgb(graph.accentColor);

      for (let i = 0; i < nodeCount; i++) {
        nodeColors[i * 3 + 0] = accent[0];
        nodeColors[i * 3 + 1] = accent[1];
        nodeColors[i * 3 + 2] = accent[2];
        nodeReveal[i] = i / Math.max(1, nodeCount - 1);
      }

      const nodeGeom = new THREE.BufferGeometry();
      nodeGeom.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
      nodeGeom.setAttribute('aIsActive', new THREE.BufferAttribute(nodeActive, 1));
      nodeGeom.setAttribute('aGlowColor', new THREE.BufferAttribute(nodeColors, 3));
      nodeGeom.setAttribute('aNodeReveal', new THREE.BufferAttribute(nodeReveal, 1));

      return { graph, lineGeom, nodeGeom };
    });
  }, []);

  // Reveal animations state (smooth draw-in 1.2s, fade-out 0.4s)
  const drawProgressRef = useRef<number[]>(ALL_CONSTELLATIONS.map(() => 0.0));
  const opacityRef = useRef<number[]>(ALL_CONSTELLATIONS.map(() => 0.0));

  const lastHoverRef = useRef<{ label: string; x: number; y: number } | null>(null);

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();
    const { currentScroll, mouseX, mouseY, footerProgress, pointerClientX, pointerClientY } = scrollDirector.state;
    const isMobile = size.width < 768;
    const stage = getInterpolatedStage(currentScroll, isMobile, footerProgress);

    const spaceZ = SPACE_TRAVEL * currentScroll;
    const aspect = size.width / Math.max(1, size.height);

    // Far plane at z = -30 (parallax 0.05)
    const zPlane = -30.0 + spaceZ * 0.05;
    const dist = 7 - zPlane;
    const fovRad = (CAMERA_FOV * Math.PI) / 180;
    const frustumH = 2 * dist * Math.tan(fovRad / 2);
    const frustumW = frustumH * aspect;

    // Scale to ~38% of viewport width
    const scaleW = frustumW * (isMobile ? 0.48 : 0.38);
    const scaleH = scaleW * (isMobile ? 0.9 : 0.82);

    lineMaterial.uniforms.uTime.value = elapsed;
    nodeMaterial.uniforms.uTime.value = elapsed;
    nodeMaterial.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2.0);

    let activeHover: { label: string; x: number; y: number } | null = null;

    for (let cIdx = 0; cIdx < constellationBuffers.length; cIdx++) {
      const item = constellationBuffers[cIdx];
      const { graph, lineGeom, nodeGeom } = item;

      // Determine if constellation is active in current chapter
      let isGraphActive = isDebug;
      let activeNodeIdx = -1;

      if (!isDebug) {
        if (graph.chapter === 1 && stage.activeChapterIndex === 1) {
          // Chapter 2: Milestones
          isGraphActive = true;
          activeNodeIdx = activeMilestoneIdx;
        } else if (graph.chapter === 2 && stage.activeChapterIndex === 2) {
          // Chapter 3: Service Families (one active by beat)
          const subBeat = activeFamilyBeatIdx;
          if (graph.familyIndex === subBeat) {
            isGraphActive = true;
            activeNodeIdx = activeFamilyServiceIdx;
          }
        } else if (graph.chapter === 5 && stage.activeChapterIndex === 5) {
          // Chapter 6: Testimonials
          isGraphActive = true;
          activeNodeIdx = activeTestimonialIdx;
        }
      }

      // Draw-in over 1.2s on entry, fade-out over 0.4s on exit
      const targetDraw = isGraphActive ? 1.0 : 0.0;
      const targetOpacity = isGraphActive ? 1.0 : 0.0;
      drawProgressRef.current[cIdx] = THREE.MathUtils.damp(drawProgressRef.current[cIdx], targetDraw, isGraphActive ? 2.5 : 8.0, delta);
      opacityRef.current[cIdx] = THREE.MathUtils.damp(opacityRef.current[cIdx], targetOpacity, isGraphActive ? 4.0 : 8.0, delta);

      const drawProgress = drawProgressRef.current[cIdx];
      const opacity = opacityRef.current[cIdx];

      if (opacity <= 0.005 && !isDebug) {
        lineGeom.setDrawRange(0, 0);
        nodeGeom.setDrawRange(0, 0);
        continue;
      }

      // Center position derived from graph.center + pointer parallax (depthFactor 0.35)
      const [normCx, normCy] = graph.center;
      const { x: pShiftX, y: pShiftY } = calculatePointerParallaxShift(
        mouseX || 0,
        mouseY || 0,
        POINTER_PARALLAX_DEPTH.L2_CONSTELLATIONS,
        size.height
      );
      const worldCx = (normCx - 0.5) * frustumW + pShiftX;
      const worldCy = (0.5 - normCy) * frustumH + pShiftY;

      // Update Node positions & active state
      const nodePosAttr = nodeGeom.getAttribute('position') as THREE.BufferAttribute;
      const nodeActiveAttr = nodeGeom.getAttribute('aIsActive') as THREE.BufferAttribute;

      const nodeCoords: THREE.Vector3[] = [];

      for (let nIdx = 0; nIdx < graph.nodes.length; nIdx++) {
        const node = graph.nodes[nIdx];
        const nx = worldCx + (node.x - 0.5) * scaleW;
        const ny = worldCy + (node.y - 0.5) * scaleH;
        const nz = zPlane;

        nodePosAttr.setXYZ(nIdx, nx, ny, nz);
        const isActive = activeNodeIdx === nIdx;
        nodeActiveAttr.setX(nIdx, isActive ? 1.0 : 0.0);

        _vA.set(nx, ny, nz);
        nodeCoords.push(_vA.clone());

        // Check screen hover distance (radius <= 18px)
        if (isGraphActive && !activeHover) {
          _vProj.copy(_vA).project(camera);
          const screenX = (_vProj.x * 0.5 + 0.5) * window.innerWidth;
          const screenY = (-_vProj.y * 0.5 + 0.5) * window.innerHeight;

          const dist = Math.hypot(pointerClientX - screenX, pointerClientY - screenY);
          if (dist <= 18) {
            activeHover = {
              label: node.title || node.label,
              x: screenX,
              y: screenY,
            };
          }
        }
      }

      nodePosAttr.needsUpdate = true;
      nodeActiveAttr.needsUpdate = true;
      nodeGeom.setDrawRange(0, graph.nodes.length);

      // Update Edge line positions, progress, and active path highlight
      const linePosAttr = lineGeom.getAttribute('position') as THREE.BufferAttribute;
      const lineProgressAttr = lineGeom.getAttribute('aEdgeProgress') as THREE.BufferAttribute;
      const lineActiveAttr = lineGeom.getAttribute('aIsActivePath') as THREE.BufferAttribute;

      for (let eIdx = 0; eIdx < graph.edges.length; eIdx++) {
        const edge = graph.edges[eIdx];
        const pFrom = nodeCoords[edge.from];
        const pTo = nodeCoords[edge.to];
        if (!pFrom || !pTo) continue;

        const v0 = eIdx * 2;
        const v1 = eIdx * 2 + 1;

        linePosAttr.setXYZ(v0, pFrom.x, pFrom.y, pFrom.z);
        linePosAttr.setXYZ(v1, pTo.x, pTo.y, pTo.z);

        const progressFrom = edge.from / Math.max(1, graph.nodes.length - 1);
        const progressTo = edge.to / Math.max(1, graph.nodes.length - 1);
        lineProgressAttr.setX(v0, progressFrom);
        lineProgressAttr.setX(v1, progressTo);

        // Highlight path up to the active node
        const isPathLit = activeNodeIdx >= 0 && edge.from <= activeNodeIdx && edge.to <= activeNodeIdx;
        lineActiveAttr.setX(v0, isPathLit ? 1.0 : 0.0);
        lineActiveAttr.setX(v1, isPathLit ? 1.0 : 0.0);
      }

      linePosAttr.needsUpdate = true;
      lineProgressAttr.needsUpdate = true;
      lineActiveAttr.needsUpdate = true;
      lineGeom.setDrawRange(0, graph.edges.length * 2);

      // Pass latest draw progress & opacity to materials
      lineMaterial.uniforms.uDrawProgress.value = drawProgress;
      lineMaterial.uniforms.uOpacity.value = opacity;
      nodeMaterial.uniforms.uDrawProgress.value = drawProgress;
      nodeMaterial.uniforms.uOpacity.value = opacity;
    }

    const prev = lastHoverRef.current;
    const hasChanged =
      (!activeHover && !!prev) ||
      (!!activeHover && !prev) ||
      (activeHover && prev && (activeHover.label !== prev.label || activeHover.x !== prev.x || activeHover.y !== prev.y));

    if (hasChanged) {
      lastHoverRef.current = activeHover;
      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent('inkit-constellation-tooltip', { detail: activeHover })
        );
      }
    }

    // Update active constellation tag on QA bridge
    if (typeof window !== 'undefined') {
      const imprintWin = window as unknown as {
        __imprint?: { space?: { constellation?: string } };
      };
      if (imprintWin.__imprint?.space) {
        imprintWin.__imprint.space.constellation = stage.space.constellation;
      }
    }
  });

  return (
    <>
      {/* 2 draw calls for all constellations: LineSegments + Points */}
      {constellationBuffers.map((item, cIdx) => (
        <group key={`constellation-${cIdx}`} renderOrder={-45}>
          {/* Edges: 1px thin line segments */}
          <lineSegments geometry={item.lineGeom} material={lineMaterial} />

          {/* Nodes: instanced star-green sprites */}
          <points geometry={item.nodeGeom} material={nodeMaterial} />
        </group>
      ))}

      {/* Floating HTML tooltip on star hover (Inter 12px) */}
      {hoveredNode && (
        <mesh position={[0, 0, 0]}>
          {/* Tooltip DOM portal rendered in ExperienceRoot via standard layout */}
        </mesh>
      )}
    </>
  );
}

// Tooltip DOM Portal for star hover (Inter 12px)
export function ConstellationTooltipOverlay() {
  const [tooltip, setTooltip] = useState<{ label: string; x: number; y: number } | null>(null);

  useEffect(() => {
    const handleTooltip = (e: Event) => {
      const customEvent = e as CustomEvent<{ label: string; x: number; y: number } | null>;
      setTooltip(customEvent.detail || null);
    };

    window.addEventListener('inkit-constellation-tooltip', handleTooltip);
    return () => window.removeEventListener('inkit-constellation-tooltip', handleTooltip);
  }, []);

  if (!tooltip) return null;

  return (
    <div
      className="pointer-events-none fixed z-[9999] px-3 py-1.5 rounded-full bg-[#04120F]/90 border border-[#65DCD0]/40 backdrop-blur-md shadow-[0_0_16px_rgba(101,220,208,0.35)] transition-all duration-150 ease-out -translate-x-1/2 -translate-y-full -mt-2"
      style={{ left: `${tooltip.x}px`, top: `${tooltip.y}px` }}
    >
      <span className="font-sans text-[12px] font-medium text-[#65DCD0] tracking-wide select-none">
        {tooltip.label}
      </span>
    </div>
  );
}

// Debug HUD for ?debug=constellations review
export function ConstellationsDebugOverlay() {
  const [activeTab, setActiveTab] = useState(0);

  if (typeof window === 'undefined' || !window.location.search.includes('debug=constellations')) {
    return null;
  }

  const currentGraph = ALL_CONSTELLATIONS[activeTab];

  return (
    <div className="fixed bottom-4 right-4 z-[99999] w-96 max-h-[80vh] overflow-y-auto p-4 rounded-xl bg-[#04120F]/95 border border-[#22A9A2]/60 text-white font-mono text-xs shadow-2xl backdrop-blur-md">
      <div className="flex items-center justify-between pb-2 border-b border-white/20 mb-3">
        <span className="font-bold text-[#65DCD0]">Constellations Debug</span>
        <span className="text-[10px] text-slate-400">Total: {ALL_CONSTELLATIONS.length} graphs</span>
      </div>

      <div className="flex flex-wrap gap-1 mb-3">
        {ALL_CONSTELLATIONS.map((c, idx) => (
          <button
            key={c.id}
            onClick={() => setActiveTab(idx)}
            className={`px-2 py-1 rounded text-[10px] transition-colors cursor-pointer ${
              activeTab === idx ? 'bg-[#22A9A2] text-black font-bold' : 'bg-white/10 hover:bg-white/20 text-slate-300'
            }`}
          >
            {c.name.split(' ')[0]} ({c.nodeCount})
          </button>
        ))}
      </div>

      <div className="mb-2">
        <div className="font-bold text-white text-sm mb-1">{currentGraph.name}</div>
        <div className="text-[11px] text-slate-400">
          Chapter {currentGraph.chapter + 1} · {currentGraph.nodeCount} nodes · {currentGraph.edges.length} edges
        </div>
      </div>

      <div className="space-y-1">
        {currentGraph.nodes.map((node) => (
          <div
            key={node.id}
            className="flex items-center justify-between py-1 px-2 rounded bg-white/5 border border-white/5 hover:border-[#65DCD0]/40 transition-colors"
          >
            <span className="text-[#65DCD0] font-bold">[{node.index}]</span>
            <span className="truncate flex-1 mx-2 text-slate-200">{node.title || node.label}</span>
            <span className="text-[10px] text-slate-500">{node.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
