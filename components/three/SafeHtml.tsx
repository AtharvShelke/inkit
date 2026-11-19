'use client';

import React, { useRef, useLayoutEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export interface SafeHtmlProps {
  children: React.ReactNode;
  position?: [number, number, number] | THREE.Vector3;
  center?: boolean;
  pointerEvents?: 'none' | 'auto';
  className?: string;
  style?: React.CSSProperties;
  distanceFactor?: number;
}

// Track pending deferred unmounts and roots per DOM container element to handle React 19 StrictMode remounts safely
const pendingUnmounts = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();
const activeRoots = new WeakMap<HTMLElement, ReactDOM.Root>();

export function SafeHtml({
  children,
  position = [0, 0, 0],
  center = true,
  pointerEvents = 'none',
  className,
  style,
  distanceFactor,
}: SafeHtmlProps) {
  const groupRef = useRef<THREE.Group>(null);
  const elRef = useRef<HTMLDivElement | null>(null);
  const { gl, camera, size } = useThree();

  useLayoutEffect(() => {
    if (typeof document === 'undefined') return;

    let el = elRef.current;
    if (!el) {
      el = document.createElement('div');
      el.style.position = 'absolute';
      el.style.top = '0';
      el.style.left = '0';
      el.style.willChange = 'transform';
      elRef.current = el;
    }

    const parent = gl.domElement.parentElement;
    if (!parent) return;

    if (className) el.className = className;
    if (style) {
      Object.assign(el.style, style);
    }
    el.style.pointerEvents = pointerEvents;

    if (!el.parentElement) {
      parent.appendChild(el);
    }

    // Cancel pending deferred unmount if remounting in StrictMode
    const pending = pendingUnmounts.get(el);
    if (pending) {
      clearTimeout(pending);
      pendingUnmounts.delete(el);
    }

    let root = activeRoots.get(el);
    if (!root) {
      root = ReactDOM.createRoot(el);
      activeRoots.set(el, root);
    }
    root.render(children);

    return () => {
      if (el.parentElement === parent) {
        parent.removeChild(el);
      }
      const existingRoot = activeRoots.get(el);
      if (existingRoot) {
        // Defer unmount out of React 19's CommitContext to eliminate:
        // "Attempted to synchronously unmount a root while React was already rendering"
        const timeout = setTimeout(() => {
          pendingUnmounts.delete(el);
          activeRoots.delete(el);
          existingRoot.unmount();
        }, 0);
        pendingUnmounts.set(el, timeout);
      }
    };
  }, [gl, children, className, style, pointerEvents]);

  // Update position on frame
  useFrame(() => {
    const group = groupRef.current;
    const el = elRef.current;
    if (!group || !el) return;

    const pos = new THREE.Vector3();
    group.getWorldPosition(pos);
    const dist = camera.position.distanceTo(pos);
    pos.project(camera);

    // Behind camera frustum: hide
    if (pos.z > 1) {
      el.style.display = 'none';
      return;
    }

    const x = (pos.x * 0.5 + 0.5) * size.width;
    const y = (-(pos.y * 0.5) + 0.5) * size.height;

    el.style.display = 'block';
    const scale = distanceFactor && dist > 0 ? (distanceFactor / dist) : 1;
    const scaleStr = scale !== 1 ? ` scale(${scale})` : '';

    el.style.transform = center
      ? `translate3d(-50%, -50%, 0) translate3d(${x}px, ${y}px, 0)${scaleStr}`
      : `translate3d(${x}px, ${y}px, 0)${scaleStr}`;
  });

  const posArray: [number, number, number] = Array.isArray(position)
    ? position
    : [position.x, position.y, position.z];

  return <group ref={groupRef} position={posArray} />;
}
