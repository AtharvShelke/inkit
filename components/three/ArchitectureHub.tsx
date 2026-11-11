'use client';

import React, { useRef, useMemo, useEffect, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { View, PerspectiveCamera } from '@react-three/drei';
import { FingerprintPlanet } from './FingerprintCore';
import {
  ARCH_STEPS,
  ARCH_DIAGRAM_NODES,
  ARCH_DIAGRAM_CONNECTIONS,
  ArchitectureDiagramNode,
} from '../ArchitectureStepsData';
import { architectureProgress } from './progressRefs';
import { canRender3D, setViewVisible, isViewVisible } from './sceneVisibility';

interface ArchitectureHubProps {
  onHoverNode?: (nodeId: string | null) => void;
  activeStepIdx?: number;
}

// 4 Layouts for the 16 nodes in 3D: [x, y, z]
type NodeLayouts = Record<string, [number, number, number][]>;

const LAYOUTS_3D: NodeLayouts = {
  // Step 0: Clean Core ERP
  s4hana: [
    [0, 1.8, 0.4],
    [0, 1.4, 0.1],
    [-0.4, 1.2, 0.0],
    [0.4, 1.2, 0.0],
  ],
  'hana-db': [
    [-1.6, -0.8, 0.4],
    [-1.4, -0.6, 0.1],
    [-1.2, -0.6, 0.0],
    [-1.0, -0.8, 0.0],
  ],
  'cloud-alm': [
    [1.6, -0.8, 0.4],
    [1.4, -0.6, 0.1],
    [1.2, -0.6, 0.0],
    [1.0, -0.8, 0.0],
  ],
  signavio: [
    [0, -1.8, 0.35],
    [0, -1.5, 0.1],
    [0, -1.4, 0.0],
    [0, -1.4, 0.0],
  ],

  // Step 1: BTP & Event Mesh
  'event-mesh': [
    [-0.8, 2.7, -0.2],
    [0, 2.3, 0.5],
    [0, 2.2, 0.1],
    [0, 2.1, 0.0],
  ],
  'btp-kyma': [
    [-2.4, 1.4, -0.2],
    [-2.1, 1.2, 0.5],
    [-1.8, 1.4, 0.1],
    [-1.6, 1.2, 0.0],
  ],
  'integration-suite': [
    [2.4, 1.4, -0.2],
    [2.1, 1.2, 0.5],
    [1.8, 1.4, 0.1],
    [1.6, 1.2, 0.0],
  ],
  'connectivity-proxy': [
    [0, 3.8, -0.3],
    [0, 3.4, 0.4],
    [0, 3.2, 0.1],
    [0, 3.1, 0.0],
  ],

  // Step 2: Joule AI
  'joule-copilot': [
    [2.7, 0.7, -0.2],
    [2.3, 1.0, 0.1],
    [2.0, 1.5, 0.5],
    [2.2, 1.0, 0.1],
  ],
  'ai-hub': [
    [3.6, 1.2, -0.3],
    [3.2, 0.8, 0.0],
    [2.9, 0.4, 0.5],
    [2.8, 0.2, 0.0],
  ],
  'semantic-data': [
    [2.1, -1.8, -0.2],
    [2.0, -1.4, 0.0],
    [1.8, -1.2, 0.5],
    [1.6, -1.4, 0.1],
  ],
  'agent-mesh': [
    [3.2, -2.1, -0.3],
    [2.8, -1.8, 0.0],
    [2.6, -1.9, 0.5],
    [2.5, -1.8, 0.0],
  ],

  // Step 3: CX & ChatINK
  chatink: [
    [-2.7, -0.7, -0.2],
    [-2.4, -0.4, 0.0],
    [-2.2, 1.0, 0.1],
    [-2.0, 1.5, 0.5],
  ],
  emarsys: [
    [-3.6, -1.2, -0.3],
    [-3.2, -0.8, 0.0],
    [-3.0, 0.0, 0.1],
    [-2.9, 0.4, 0.5],
  ],
  'customer-data': [
    [-2.1, -1.8, -0.2],
    [-2.0, -1.4, 0.0],
    [-1.9, -1.2, 0.1],
    [-1.8, -1.2, 0.5],
  ],
  sapblox: [
    [-3.2, -2.1, -0.3],
    [-2.8, -1.8, 0.0],
    [-2.7, -1.8, 0.1],
    [-2.6, -1.9, 0.5],
  ],
};

function getNodeColor(type: ArchitectureDiagramNode['type']): string {
  switch (type) {
    case 'core':
      return '#22A9A2'; // Mint Teal
    case 'integration':
      return '#38BDF8'; // Sky Cyan
    case 'ai':
      return '#A78BFA'; // Violet
    case 'cx':
      return '#F59E0B'; // Amber
    default:
      return '#22A9A2';
  }
}

// Single interactive node inside 3D scene (zero React re-render per frame)
function HubNodeMesh({
  node,
  positionsRef,
  opacityRef,
  scaleRef,
  onHover,
}: {
  node: ArchitectureDiagramNode;
  positionsRef: React.RefObject<Record<string, [number, number, number]>>;
  opacityRef: React.RefObject<Record<string, number>>;
  scaleRef: React.RefObject<Record<string, number>>;
  onHover: (id: string | null) => void;
}) {
  const meshRef = useRef<THREE.Group>(null);
  const glowMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const sphereMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const ringMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const isHoveredRef = useRef(false);
  const color = useMemo(() => new THREE.Color(getNodeColor(node.type)), [node.type]);

  useEffect(() => {
    return () => {
      if (isHoveredRef.current) {
        document.body.style.cursor = 'auto';
      }
    };
  }, []);

  useFrame(() => {
    if (!isViewVisible('architecture') || !meshRef.current) return;
    const pos = positionsRef.current?.[node.id] || [0, 0, 0];
    meshRef.current.position.set(pos[0], pos[1], pos[2]);

    const baseScale = scaleRef.current?.[node.id] || 1;
    const targetScale = isHoveredRef.current ? baseScale * 1.25 : baseScale;
    meshRef.current.scale.setScalar(targetScale);

    const opacity = opacityRef.current?.[node.id] ?? 0.3;
    if (sphereMatRef.current) {
      sphereMatRef.current.opacity = opacity;
      sphereMatRef.current.emissiveIntensity = isHoveredRef.current ? 2.2 : (opacity > 0.8 ? 1.6 : 0.25);
    }
    if (glowMatRef.current) {
      glowMatRef.current.opacity = isHoveredRef.current ? 0.6 : opacity * 0.3;
    }
    if (ringMatRef.current) {
      ringMatRef.current.opacity = isHoveredRef.current ? 1.0 : opacity * 0.9;
    }
  });

  return (
    <group
      ref={meshRef}
      onPointerOver={(e) => {
        e.stopPropagation();
        isHoveredRef.current = true;
        document.body.style.cursor = 'pointer';
        onHover(node.id);
      }}
      onPointerOut={() => {
        isHoveredRef.current = false;
        document.body.style.cursor = 'auto';
        onHover(null);
      }}
    >

      {/* Outer Glow Disc */}
      <mesh>
        <circleGeometry args={[node.r * 0.007 + 0.12, 24]} />
        <meshBasicMaterial
          ref={glowMatRef}
          color={color}
          transparent
          opacity={0.3}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Main Node Sphere */}
      <mesh>
        <sphereGeometry args={[node.r * 0.0055, 16, 16]} />
        <meshStandardMaterial
          ref={sphereMatRef}
          color={color}
          emissive={color}
          emissiveIntensity={0.8}
          roughness={0.2}
          metalness={0.7}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Outer Border Ring */}
      <mesh>
        <ringGeometry args={[node.r * 0.006, node.r * 0.0065, 32]} />
        <meshBasicMaterial
          ref={ringMatRef}
          color={color}
          transparent
          opacity={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

// Concentric Orbit Boundary Rings (Rings 1, 2, 3)
function HubConcentricRings() {
  const rings = [1.8, 2.8, 3.8];
  return (
    <group>
      {rings.map((r, i) => (
        <mesh key={i} rotation={[-Math.PI * 0.05, 0, 0]}>
          <ringGeometry args={[r - 0.008, r + 0.008, 64]} />
          <meshBasicMaterial
            color="#22A9A2"
            transparent
            opacity={0.12 - i * 0.03}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

// Dynamic Connection Lines & Traveling Light Pulses (zero React state in useFrame)
function HubConnections({
  positionsRef,
  activeStepRef,
}: {
  positionsRef: React.RefObject<Record<string, [number, number, number]>>;
  activeStepRef: React.RefObject<number>;
}) {
  const lineGroupRef = useRef<THREE.Group>(null);
  const pulseGroupRef = useRef<THREE.Group>(null);

  const lines = useMemo(() => {
    return ARCH_DIAGRAM_CONNECTIONS.map((conn) => {
      const geom = new THREE.BufferGeometry();
      geom.setAttribute(
        'position',
        new THREE.BufferAttribute(new Float32Array(6), 3)
      );
      const toNode = ARCH_DIAGRAM_NODES.find((n) => n.id === conn.to);
      const color = new THREE.Color(toNode ? getNodeColor(toNode.type) : '#22A9A2');
      const mat = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: 0.15,
        depthWrite: false,
      });
      const line = new THREE.Line(geom, mat);
      return { conn, line, geom, mat, color };
    });
  }, []);

  const pulses = useMemo(() => {
    return ARCH_DIAGRAM_CONNECTIONS.map((conn) => {
      const toNode = ARCH_DIAGRAM_NODES.find((n) => n.id === conn.to);
      const color = new THREE.Color(toNode ? getNodeColor(toNode.type) : '#22A9A2');
      return {
        conn,
        color,
      };
    });
  }, []);

  const pulseMeshRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    if (!isViewVisible('architecture')) return;
    const elapsed = state.clock.elapsedTime;
    const activeStep = activeStepRef.current ?? 0;
    const posMap = positionsRef.current;
    if (!posMap) return;

    lines.forEach(({ conn, geom, mat }, idx) => {
      const fromPos = posMap[conn.from] || [0, 0, 0];
      const toPos = posMap[conn.to] || [0, 0, 0];

      const posAttr = geom.getAttribute('position') as THREE.BufferAttribute;
      posAttr.setXYZ(0, fromPos[0], fromPos[1], fromPos[2]);
      posAttr.setXYZ(1, toPos[0], toPos[1], toPos[2]);
      posAttr.needsUpdate = true;

      const isActive = activeStep >= conn.step;
      mat.opacity = isActive ? 0.65 : 0.12;

      // Update pulse position along active line
      const pulseMesh = pulseMeshRefs.current[idx];
      if (pulseMesh) {
        if (isActive) {
          pulseMesh.visible = true;
          const t = (elapsed * 0.5 + idx * 0.12) % 1.0;
          pulseMesh.position.set(
            THREE.MathUtils.lerp(fromPos[0], toPos[0], t),
            THREE.MathUtils.lerp(fromPos[1], toPos[1], t),
            THREE.MathUtils.lerp(fromPos[2], toPos[2], t)
          );
        } else {
          pulseMesh.visible = false;
        }
      }
    });
  });

  return (
    <>
      <group ref={lineGroupRef}>
        {lines.map(({ conn, line }) => (
          <primitive key={conn.id} object={line} />
        ))}
      </group>
      <group ref={pulseGroupRef}>
        {pulses.map((p, idx) => (
          <mesh
            key={p.conn.id}
            ref={(el) => {
              pulseMeshRefs.current[idx] = el;
            }}
            visible={false}
          >
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshBasicMaterial color={p.color} transparent opacity={0.9} />
          </mesh>
        ))}
      </group>
    </>
  );
}

// Main 3D Architecture Scene (Module-level progress refs, ZERO React re-render per frame)
function ArchitectureScene({
  onHoverNode,
}: {
  onHoverNode?: (nodeId: string | null) => void;
}) {
  const sceneRef = useRef<THREE.Group>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });

  const activeStepRef = useRef<number>(0);
  const nodePositionsRef = useRef<Record<string, [number, number, number]>>({
    s4hana: [0, 1.8, 0.4],
    'hana-db': [-1.6, -0.8, 0.4],
    'cloud-alm': [1.6, -0.8, 0.4],
    signavio: [0, -1.8, 0.35],
    'event-mesh': [-0.8, 2.7, -0.2],
    'btp-kyma': [-2.4, 1.4, -0.2],
    'integration-suite': [2.4, 1.4, -0.2],
    'connectivity-proxy': [0, 3.8, -0.3],
    'joule-copilot': [2.7, 0.7, -0.2],
    'ai-hub': [3.6, 1.2, -0.3],
    'semantic-data': [2.1, -1.8, -0.2],
    'agent-mesh': [3.2, -2.1, -0.3],
    chatink: [-2.7, -0.7, -0.2],
    emarsys: [-3.6, -1.2, -0.3],
    'customer-data': [-2.1, -1.8, -0.2],
    sapblox: [-3.2, -2.1, -0.3],
  });

  const nodeOpacityMap = useRef<Record<string, number>>({});
  const nodeScaleMap = useRef<Record<string, number>>({});

  // Pointer tilt tracking
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handlePointerMove = (e: PointerEvent) => {
      pointerTarget.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  useFrame(() => {
    if (!isViewVisible('architecture')) return;
    const p = architectureProgress.current;
    const currentStepIdx = Math.min(3, Math.floor(p * 4));
    activeStepRef.current = currentStepIdx;

    // Pointer-linked subtle 3D tilt (<= 5 deg)
    if (sceneRef.current) {
      sceneRef.current.rotation.x = THREE.MathUtils.lerp(
        sceneRef.current.rotation.x,
        pointerTarget.current.y * 0.08,
        0.05
      );
      sceneRef.current.rotation.y = THREE.MathUtils.lerp(
        sceneRef.current.rotation.y,
        pointerTarget.current.x * 0.08,
        0.05
      );
    }

    // Scroll progress layout interpolation (4 layouts across 4 steps)
    const stepFloat = p * 3;
    const fromStep = Math.min(2, Math.floor(stepFloat));
    const toStep = fromStep + 1;
    const rawAlpha = stepFloat - fromStep;
    const alpha = THREE.MathUtils.smoothstep(rawAlpha, 0, 1);

    const currentStepInfo = ARCH_STEPS[currentStepIdx] || ARCH_STEPS[0];
    const highlightedIds = currentStepInfo.highlightNodeIds;

    ARCH_DIAGRAM_NODES.forEach((node) => {
      const layouts = LAYOUTS_3D[node.id];
      if (!layouts) return;

      const pFrom = layouts[fromStep];
      const pTo = layouts[toStep];

      const x = THREE.MathUtils.lerp(pFrom[0], pTo[0], alpha);
      const y = THREE.MathUtils.lerp(pFrom[1], pTo[1], alpha);
      const z = THREE.MathUtils.lerp(pFrom[2], pTo[2], alpha);
      nodePositionsRef.current[node.id] = [x, y, z];

      // Active step's nodes brighten, others dim to 0.3
      const isHighlighted = highlightedIds.includes(node.id);
      const targetOpacity = isHighlighted ? 1.0 : 0.3;
      const targetScale = isHighlighted ? 1.15 : 0.85;

      nodeOpacityMap.current[node.id] = THREE.MathUtils.lerp(
        nodeOpacityMap.current[node.id] ?? targetOpacity,
        targetOpacity,
        0.1
      );
      nodeScaleMap.current[node.id] = THREE.MathUtils.lerp(
        nodeScaleMap.current[node.id] ?? targetScale,
        targetScale,
        0.1
      );
    });
  });

  return (
    <>
      {/* Lighting */}
      <directionalLight position={[-4, 5, 5]} intensity={1.5} color="#ffffff" />
      <ambientLight intensity={0.45} color="#eef7f6" />
      <pointLight position={[0, 0, 3]} intensity={1.2} color="#22A9A2" />

      {/* Main Tilt Group */}
      <group ref={sceneRef}>
        {/* Center Fingerprint Planet Core */}
        <group scale={[0.40, 0.40, 0.40]} position={[0, 0, -0.1]}>
          <FingerprintPlanet progress={0} useHeroProgress={false} />
        </group>

        {/* 3 Concentric Orbit Rings */}
        <HubConcentricRings />

        {/* Dynamic Connection Lines & Traveling Pulses */}
        <HubConnections positionsRef={nodePositionsRef} activeStepRef={activeStepRef} />

        {/* 16 Service Nodes */}
        {ARCH_DIAGRAM_NODES.map((node) => (
          <HubNodeMesh
            key={node.id}
            node={node}
            positionsRef={nodePositionsRef}
            opacityRef={nodeOpacityMap}
            scaleRef={nodeScaleMap}
            onHover={onHoverNode || (() => {})}
          />
        ))}
      </group>
    </>
  );
}

export default function ArchitectureHub({ onHoverNode }: ArchitectureHubProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    let idleId: number | undefined;
    let timerId: NodeJS.Timeout | undefined;

    const scheduleMount = () => {
      if ('requestIdleCallback' in window) {
        idleId = window.requestIdleCallback(() => setMounted(true));
      } else {
        timerId = setTimeout(() => setMounted(true), 150);
      }
    };

    if (document.readyState === 'complete' || document.readyState === 'interactive') {
      scheduleMount();
    } else {
      window.addEventListener('load', scheduleMount, { once: true });
    }

    const safetyTimer = setTimeout(() => setMounted(true), 350);

    return () => {
      if (idleId && typeof window !== 'undefined' && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timerId) clearTimeout(timerId);
      clearTimeout(safetyTimer);
    };
  }, []);

  // IntersectionObserver to signal visibility
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setViewVisible('architecture', entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      setViewVisible('architecture', false);
    };
  }, [mounted]);

  const shouldRender3D = mounted && canRender3D();

  return (
    <div
      ref={containerRef}
      className="w-full h-full relative pointer-events-auto flex items-center justify-center overflow-hidden"
    >
      {shouldRender3D && (
        <View track={containerRef as unknown as React.RefObject<HTMLElement>} className="w-full h-full relative pointer-events-auto">
          <PerspectiveCamera makeDefault position={[0, 0, 7.5]} fov={45} />
          <ArchitectureScene onHoverNode={onHoverNode} />
        </View>
      )}
    </div>
  );
}
