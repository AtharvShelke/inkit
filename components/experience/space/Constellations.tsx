'use client';

import React, { useRef, useMemo, useState, useEffect } from 'react';
import * as THREE from 'three';
import { useThree, useFrame } from '@react-three/fiber';
import {
  ALL_CONSTELLATIONS,
  ConstellationGraph,
} from '@/data/constellations';
import {
  POINTER_PARALLAX_DEPTH,
  calculatePointerParallaxShift,
} from '@/lib/spaceConfig';
import { scrollDirector } from '../ScrollDirector';
import { getInterpolatedStage, CAMERA_FOV } from '../stage';

// Pre-allocated scratch variables for zero-allocation useFrame loops
const _vA = new THREE.Vector3();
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

// Subtle Starlight Filament Line Fragment Shader (Ethereal 10-14% alpha, fine starlight threads)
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
    // Smooth anti-aliased edge connection reveal
    float drawDelta = uDrawProgress - vEdgeProgress;
    if (drawDelta < -0.003) discard;
    float edgeReveal = smoothstep(-0.003, 0.006, drawDelta);

    // Subtle traveling starlight pulse along connected edges (14s loop)
    float pulse = exp(-pow(fract(vEdgeProgress * 2.5 - uTime / 14.0) * 12.0, 2.0));

    // Delicate starlight spark at the active head where the line is currently connecting
    float tipDist = abs(vEdgeProgress - uDrawProgress);
    float tipSpark = exp(-tipDist * 90.0) * step(0.003, uDrawProgress) * step(uDrawProgress, 0.997);
    float tipTrail = exp(-max(0.0, uDrawProgress - vEdgeProgress) * 26.0) * step(0.003, uDrawProgress);

    // Distant subtle base alpha (5-8%), soft and non-distracting in deep space
    float baseAlpha = (0.05 + 0.02 * pulse) * edgeReveal + tipSpark * 0.16 + tipTrail * 0.05;

    // Active path highlight (e.g. hovered milestone or capability)
    if (vIsActivePath > 0.5) {
      baseAlpha = 0.15 + 0.05 * pulse;
    }

    float alpha = baseAlpha * uOpacity;
    if (alpha <= 0.001) discard;

    // Starlight color with soft white tip spark
    vec3 col = uLineColor * (1.0 + (vIsActivePath > 0.5 ? 0.15 : 0.0)) + vec3(tipSpark * 0.25);
    fragColor = vec4(col * alpha, alpha);
  }
`;

// Node point sprite vertex shader
const NODE_VERTEX_SHADER = /* glsl */ `
  in vec3 position;
  in float aIsActive;
  in vec3 aGlowColor;
  in float aNodeReveal;
  in float aStarSize;
  in float aIsMajorStar;

  out float vIsActive;
  out vec3 vGlowColor;
  out float vNodeReveal;
  out float vStarSize;
  out float vIsMajorStar;

  uniform mat4 modelMatrix;
  uniform mat4 viewMatrix;
  uniform mat4 projectionMatrix;
  uniform float uPixelRatio;

  void main() {
    vIsActive = aIsActive;
    vGlowColor = aGlowColor;
    vNodeReveal = aNodeReveal;
    vStarSize = aStarSize;
    vIsMajorStar = aIsMajorStar;

    vec4 mvPos = viewMatrix * modelMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float dist = max(1.0, -mvPos.z);
    // Delicate distant point size scaled down for deep space background
    float sizeFactor = (aIsActive > 0.5 ? 1.25 : 1.0) * aStarSize;
    float basePx = 6.0 * sizeFactor * (30.0 / dist);
    gl_PointSize = clamp(basePx * uPixelRatio, 0.75 * uPixelRatio, 3.5 * uPixelRatio);
  }
`;

// Subtle Astrophysical Star Point Fragment Shader
const NODE_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  in float vIsActive;
  in vec3 vGlowColor;
  in float vNodeReveal;
  in float vStarSize;
  in float vIsMajorStar;
  out vec4 fragColor;

  uniform vec3 uBaseGreen;
  uniform float uDrawProgress;
  uniform float uOpacity;
  uniform float uTime;

  void main() {
    vec2 coord = gl_PointCoord - vec2(0.5);
    float dist = length(coord);
    if (dist > 0.5) discard;

    // Connection arrival state
    float drawDelta = uDrawProgress - vNodeReveal;
    float isConnected = smoothstep(-0.02, 0.03, drawDelta);

    // 1. Hot crystalline starlight core (distant pinpoint)
    float core = smoothstep(0.48, 0.08, dist) * 0.45;
    float hotCore = smoothstep(0.12, 0.01, dist) * 0.12;

    // 2. Soft atmospheric stellar halo
    float halo = exp(-dist * 6.5) * isConnected * 0.12;

    // 3. Delicate 4-point optical diffraction spikes for major stars
    float spike = 0.0;
    if (vIsMajorStar > 0.5) {
      vec2 d = abs(coord);
      float crossX = exp(-d.y * 42.0) * exp(-d.x * 4.0);
      float crossY = exp(-d.x * 42.0) * exp(-d.y * 4.0);
      spike = max(crossX, crossY) * 0.12;
    }

    // 4. Subtle breathing pulse for selected / active node
    float pulse = vIsActive > 0.5 ? (1.0 + 0.25 * sin(uTime * 3.0)) : 1.0;

    // 5. Arrival flare
    float arrivalFlare = exp(-abs(drawDelta) * 32.0) * isConnected * 0.08;

    // 6. Distant resting alpha: 6% resting in sky, up to 20% when connected
    float baseAlpha = mix(0.06, 0.20, isConnected);
    float totalAlpha = (core * baseAlpha + hotCore * 0.08 + halo * 0.08 * pulse + spike * 0.10 + arrivalFlare * 0.08) * uOpacity;
    if (totalAlpha <= 0.001) discard;

    // Physical star color blended with crystalline starlight core
    vec3 starColor = vGlowColor * 0.70;
    vec3 whiteCore = vec3(0.80, 0.85, 0.90);
    vec3 finalColor = mix(starColor, whiteCore, hotCore * 0.35);

    // Active node highlight
    if (vIsActive > 0.5) {
      finalColor = mix(finalColor, vec3(0.45, 1.0, 0.92), 0.15);
    }
    finalColor += vec3(arrivalFlare * 0.05);

    fragColor = vec4(finalColor * totalAlpha, totalAlpha);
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

  // UI interaction states from Slides.tsx
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState(0);
  const [activeFamilyServiceIdx, setActiveFamilyServiceIdx] = useState(-1);
  const [activeFamilyBeatIdx, setActiveFamilyBeatIdx] = useState(0);
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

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

  // Pre-allocated LineSegments, Points geometries & dedicated materials for all constellations
  const constellationBuffers = useMemo(() => {
    return ALL_CONSTELLATIONS.map((graph: ConstellationGraph) => {
      // 1. Line Segments geometry (2 vertices per edge)
      const edgeCount = graph.edges.length;
      const linePositions = new Float32Array(edgeCount * 2 * 3);
      const lineProgress = new Float32Array(edgeCount * 2);
      const lineActive = new Float32Array(edgeCount * 2);

      // Sequential edge progress so lines connect star-to-star as scroll advances
      for (let eIdx = 0; eIdx < edgeCount; eIdx++) {
        const p0 = eIdx / Math.max(1, edgeCount);
        const p1 = (eIdx + 1) / Math.max(1, edgeCount);
        lineProgress[eIdx * 2] = p0;
        lineProgress[eIdx * 2 + 1] = p1;
      }

      const lineGeom = new THREE.BufferGeometry();
      lineGeom.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
      lineGeom.setAttribute('aEdgeProgress', new THREE.BufferAttribute(lineProgress, 1));
      lineGeom.setAttribute('aIsActivePath', new THREE.BufferAttribute(lineActive, 1));

      // 2. Nodes geometry (1 vertex per star)
      const nodeCount = graph.nodes.length;
      const nodePositions = new Float32Array(nodeCount * 3);
      const nodeActive = new Float32Array(nodeCount);
      const nodeColors = new Float32Array(nodeCount * 3);
      const nodeReveal = new Float32Array(nodeCount);
      const nodeSize = new Float32Array(nodeCount);
      const nodeMajor = new Float32Array(nodeCount);

      const accent = hexToRgb(graph.accentColor);

      for (let nIdx = 0; nIdx < nodeCount; nIdx++) {
        const node = graph.nodes[nIdx];
        const starRgb = hexToRgb(node.colorHex || graph.accentColor);

        nodeColors[nIdx * 3 + 0] = starRgb[0];
        nodeColors[nIdx * 3 + 1] = starRgb[1];
        nodeColors[nIdx * 3 + 2] = starRgb[2];

        // Size scaling based on visual apparent magnitude: clamp(1.0 + (3.0 - mag) * 0.32, 0.70, 2.00)
        const mag = typeof node.magnitude === 'number' ? node.magnitude : 2.5;
        nodeSize[nIdx] = THREE.MathUtils.clamp(1.0 + (3.0 - mag) * 0.32, 0.70, 2.00);
        nodeMajor[nIdx] = node.isMajor ? 1.0 : 0.0;

        // Find the earliest edge involving this star for connection timing
        let earliestEdge = edgeCount - 1;
        for (let e = 0; e < edgeCount; e++) {
          if (graph.edges[e].from === nIdx || graph.edges[e].to === nIdx) {
            earliestEdge = e;
            break;
          }
        }
        nodeReveal[nIdx] = (earliestEdge + 0.5) / Math.max(1, edgeCount);
      }

      const nodeGeom = new THREE.BufferGeometry();
      nodeGeom.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
      nodeGeom.setAttribute('aIsActive', new THREE.BufferAttribute(nodeActive, 1));
      nodeGeom.setAttribute('aGlowColor', new THREE.BufferAttribute(nodeColors, 3));
      nodeGeom.setAttribute('aNodeReveal', new THREE.BufferAttribute(nodeReveal, 1));
      nodeGeom.setAttribute('aStarSize', new THREE.BufferAttribute(nodeSize, 1));
      nodeGeom.setAttribute('aIsMajorStar', new THREE.BufferAttribute(nodeMajor, 1));

      // Dedicated materials per constellation so uniforms are completely independent
      const lineMaterial = new THREE.RawShaderMaterial({
        glslVersion: THREE.GLSL3,
        vertexShader: LINE_VERTEX_SHADER,
        fragmentShader: LINE_FRAGMENT_SHADER,
        uniforms: {
          uLineColor: { value: new THREE.Vector3(...accent) },
          uDrawProgress: { value: 0.0 },
          uOpacity: { value: 0.0 },
          uTime: { value: 0 },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthTest: true,
        depthWrite: false,
      });

      const nodeMaterial = new THREE.RawShaderMaterial({
        glslVersion: THREE.GLSL3,
        vertexShader: NODE_VERTEX_SHADER,
        fragmentShader: NODE_FRAGMENT_SHADER,
        uniforms: {
          uBaseGreen: { value: new THREE.Vector3(...accent) },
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

      return { graph, lineGeom, nodeGeom, lineMaterial, nodeMaterial };
    });
  }, []);

  // Per-constellation smooth draw progress & opacity refs
  const drawProgressRef = useRef<number[]>(ALL_CONSTELLATIONS.map(() => 0.0));
  const opacityRef = useRef<number[]>(ALL_CONSTELLATIONS.map(() => 0.0));
  const lastHoverRef = useRef<{ label: string; x: number; y: number; color?: string } | null>(null);

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();
    const { currentScroll, mouseX, mouseY, footerProgress, pointerClientX, pointerClientY } = scrollDirector.state;
    const isMobile = size.width < 768;
    const stage = getInterpolatedStage(currentScroll, isMobile, footerProgress);

    const aspect = size.width / Math.max(1, size.height);

    let activeHover: { label: string; x: number; y: number; color?: string } | null = null;

    for (let cIdx = 0; cIdx < constellationBuffers.length; cIdx++) {
      const item = constellationBuffers[cIdx];
      const { graph, lineGeom, nodeGeom, lineMaterial, nodeMaterial } = item;
      const [scrollStart, scrollEnd] = graph.scrollRange;

      // Scroll-driven connection & opacity windows
      const leadIn = 0.04;
      const leadOut = 0.04;

      let targetDraw = 0.0;
      let targetOpacity = 0.0;
      let activeNodeIdx = -1;

      if (isDebug) {
        // Debug mode: full opacity & connected
        targetDraw = 1.0;
        targetOpacity = 1.0;
      } else {
        // Active scroll window: draw lines progressively from 0.0 to 1.0 as the user scrolls
        if (currentScroll >= scrollStart && currentScroll <= scrollEnd) {
          targetDraw = (currentScroll - scrollStart) / Math.max(0.001, scrollEnd - scrollStart);
          targetOpacity = 1.0;
        } else if (currentScroll > scrollEnd && currentScroll <= scrollEnd + leadOut) {
          // Stay fully connected while fading out
          targetDraw = 1.0;
          targetOpacity = 1.0 - (currentScroll - scrollEnd) / leadOut;
        } else if (currentScroll >= scrollStart - leadIn && currentScroll < scrollStart) {
          // Stars fade in first, lines haven't started connecting yet
          targetDraw = 0.0;
          targetOpacity = (currentScroll - (scrollStart - leadIn)) / leadIn;
        } else {
          targetDraw = currentScroll > scrollEnd ? 1.0 : 0.0;
          targetOpacity = 0.0;
        }

        // Active node sync for interactive highlights
        if (graph.id === 'ursamajor' && stage.activeChapterIndex === 1) {
          activeNodeIdx = activeMilestoneIdx;
        } else if (graph.chapter === 2 && stage.activeChapterIndex === 2) {
          if (graph.familyIndex === activeFamilyBeatIdx) {
            activeNodeIdx = activeFamilyServiceIdx;
          }
        } else if (graph.id === 'testimonials' && stage.activeChapterIndex === 5) {
          activeNodeIdx = activeTestimonialIdx;
        }
      }

      // Smooth damp: responsive connection tracking scroll instantly with 0-jitter
      drawProgressRef.current[cIdx] = THREE.MathUtils.damp(
        drawProgressRef.current[cIdx],
        targetDraw,
        14.0,
        delta
      );
      opacityRef.current[cIdx] = THREE.MathUtils.damp(
        opacityRef.current[cIdx],
        targetOpacity,
        10.0,
        delta
      );

      const drawProgress = drawProgressRef.current[cIdx];
      const opacity = opacityRef.current[cIdx];

      // Update uniforms for dedicated materials
      lineMaterial.uniforms.uDrawProgress.value = drawProgress;
      lineMaterial.uniforms.uOpacity.value = opacity;
      lineMaterial.uniforms.uTime.value = elapsed;

      nodeMaterial.uniforms.uDrawProgress.value = drawProgress;
      nodeMaterial.uniforms.uOpacity.value = opacity;
      nodeMaterial.uniforms.uTime.value = elapsed;
      nodeMaterial.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 1.5);

      // Skip geometry buffer uploads when fully transparent outside debug
      if (opacity <= 0.005 && !isDebug) {
        lineGeom.setDrawRange(0, 0);
        nodeGeom.setDrawRange(0, 0);
        continue;
      }

      // Positioned deeply in deep space: behind mid-stars and nebulae at z = -52.0
      const zPlane = -52.0;

      const dist = 7 - zPlane; // ~59 units away
      const fovRad = (CAMERA_FOV * Math.PI) / 180;
      const frustumH = 2 * dist * Math.tan(fovRad / 2);
      const frustumW = frustumH * aspect;

      // Distant scale: ~18% of viewport width multiplied by asterism multiplier
      const scaleMult = graph.scaleMultiplier || 1.0;
      const scaleW = frustumW * (isMobile ? 0.24 : 0.18) * scaleMult;
      const scaleH = scaleW * (isMobile ? 0.90 : 0.84);

      // Center position derived from graph.center + deep-space pointer parallax (depthFactor 0.10)
      const [normCx, normCy] = graph.center;
      const { x: pShiftX, y: pShiftY } = calculatePointerParallaxShift(
        mouseX || 0,
        mouseY || 0,
        POINTER_PARALLAX_DEPTH.L0_GALAXY,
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
      }

      nodePosAttr.needsUpdate = true;
      nodeActiveAttr.needsUpdate = true;
      nodeGeom.setDrawRange(0, graph.nodes.length);

      // Update Edge line positions and active path highlight
      const linePosAttr = lineGeom.getAttribute('position') as THREE.BufferAttribute;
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

        // Highlight edge if it connects to the active star
        const isPathLit = activeNodeIdx >= 0 && (edge.from === activeNodeIdx || edge.to === activeNodeIdx);
        lineActiveAttr.setX(v0, isPathLit ? 1.0 : 0.0);
        lineActiveAttr.setX(v1, isPathLit ? 1.0 : 0.0);
      }

      linePosAttr.needsUpdate = true;
      lineActiveAttr.needsUpdate = true;
      lineGeom.setDrawRange(0, graph.edges.length * 2);
    }

    // QA bridge sync for active constellation
    if (typeof window !== 'undefined') {
      const imprintWin = window as unknown as {
        __imprint?: { space?: { constellation?: string } };
      };
      if (imprintWin.__imprint?.space) {
        const activeConst = ALL_CONSTELLATIONS.find(
          (c) => currentScroll >= c.scrollRange[0] - 0.03 && currentScroll <= c.scrollRange[1] + 0.03
        );
        imprintWin.__imprint.space.constellation = activeConst ? activeConst.id : stage.space.constellation || 'none';
      }
    }
  });

  return (
    <>
      {constellationBuffers.map((item, cIdx) => (
        <group key={`constellation-${cIdx}`} renderOrder={-64}>
          {/* Edges: thin subtle starlight filaments in deep space */}
          <lineSegments geometry={item.lineGeom} material={item.lineMaterial} />

          {/* Nodes: authentic celestial stars with halos & active pulses */}
          <points geometry={item.nodeGeom} material={item.nodeMaterial} />
        </group>
      ))}
    </>
  );
}

// Tooltip DOM Portal removed per design request (no hover descriptions)
export function ConstellationTooltipOverlay() {
  return null;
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
        <span className="font-bold text-[#65DCD0]">Distinct Constellations</span>
        <span className="text-[10px] text-slate-400">Total: {ALL_CONSTELLATIONS.length}</span>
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
            {c.astronomicalName.split(' ')[0]} ({c.nodeCount})
          </button>
        ))}
      </div>

      <div className="mb-2">
        <div className="font-bold text-white text-sm mb-0.5">{currentGraph.astronomicalName}</div>
        <div className="text-[11px] text-[#65DCD0]">{currentGraph.name}</div>
        <div className="text-[10px] text-slate-400 mt-0.5">
          Scroll: [{currentGraph.scrollRange[0].toFixed(2)} – {currentGraph.scrollRange[1].toFixed(2)}] · {currentGraph.nodeCount} stars · {currentGraph.edges.length} edges
        </div>
      </div>

      <div className="space-y-1">
        {currentGraph.nodes.map((node) => (
          <div
            key={node.id}
            className="flex items-center justify-between py-1 px-2 rounded bg-white/5 border border-white/5 hover:border-[#65DCD0]/40 transition-colors"
          >
            <span className="w-2 h-2 rounded-full mr-1 shrink-0" style={{ backgroundColor: node.colorHex }} />
            <span className="text-[#65DCD0] font-bold text-[11px]">[{node.index}]</span>
            <span className="truncate flex-1 mx-2 text-slate-200">{node.title || node.label}</span>
            <span className="text-[10px] text-slate-400 font-mono">mag {node.magnitude.toFixed(1)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
