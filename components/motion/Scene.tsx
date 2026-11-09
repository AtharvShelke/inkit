'use client';

import React, { useEffect, useRef, useId } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScene, SceneTheme } from './SceneContext';
import { registerGsapPlugins } from '@/lib/motion';

registerGsapPlugins();

export interface SceneProps {
  theme: SceneTheme;
  id?: string;
  index?: number;
  as?: 'section' | 'div' | 'article' | 'main';
  className?: string;
  style?: React.CSSProperties;
  title?: string;
  children: React.ReactNode;
}

export function Scene({
  theme,
  id: propId,
  index: propIndex,
  as: Component = 'section',
  className = '',
  style,
  title,
  children,
}: SceneProps) {
  const generatedId = useId();
  const sceneId = propId || `scene-${generatedId.replace(/:/g, '')}`;
  const sectionRef = useRef<HTMLElement>(null);
  const { scenes, registerScene, unregisterScene, setActiveScene } = useScene();

  const foundIndex = scenes.findIndex((s) => s.id === sceneId);
  const sceneIndex = propIndex ?? (foundIndex >= 0 ? foundIndex : 0);

  useEffect(() => {
    registerScene({ id: sceneId, theme, title });
    return () => {
      unregisterScene(sceneId);
    };
  }, [sceneId, theme, title, registerScene, unregisterScene]);

  // ScrollTrigger tracking active scene in viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 50%',
        end: 'bottom 50%',
        onEnter: () => setActiveScene(sceneIndex, theme, sceneId),
        onEnterBack: () => setActiveScene(sceneIndex, theme, sceneId),
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [sceneIndex, theme, sceneId, setActiveScene]);

  const themeClass = `scene-${theme}`;

  return (
    <Component
      ref={sectionRef as React.RefObject<HTMLDivElement>}
      id={sceneId}
      data-scene={sceneIndex}
      data-theme={theme}
      className={`${themeClass} relative transition-colors duration-500 ${className}`}
      style={style}
    >
      {children}
    </Component>
  );
}