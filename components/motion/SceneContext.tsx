'use client';

import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

export type SceneTheme = 'light' | 'forest' | 'dark' | 'cream';

export interface SceneMeta {
  id: string;
  index: number;
  theme: SceneTheme;
  title?: string;
}

interface SceneContextValue {
  activeSceneIndex: number;
  activeTheme: SceneTheme;
  activeSceneId: string;
  scenes: SceneMeta[];
  registerScene: (meta: Omit<SceneMeta, 'index'>) => number;
  unregisterScene: (id: string) => void;
  setActiveScene: (index: number, theme: SceneTheme, id: string) => void;
}

const SceneContext = createContext<SceneContextValue | null>(null);

export function SceneProvider({ children }: { children: React.ReactNode }) {
  const [scenes, setScenes] = useState<SceneMeta[]>([]);
  const [activeSceneIndex, setActiveSceneIndex] = useState<number>(0);
  const [activeTheme, setActiveTheme] = useState<SceneTheme>('light');
  const [activeSceneId, setActiveSceneId] = useState<string>('hero');

  const registerScene = useCallback((meta: Omit<SceneMeta, 'index'>): number => {
    let assignedIndex = 0;
    setScenes((prev) => {
      const existing = prev.find((s) => s.id === meta.id);
      if (existing) {
        assignedIndex = existing.index;
        return prev;
      }
      assignedIndex = prev.length;
      return [...prev, { ...meta, index: assignedIndex }];
    });
    return assignedIndex;
  }, []);

  const unregisterScene = useCallback((id: string) => {
    setScenes((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const setActiveScene = useCallback((index: number, theme: SceneTheme, id: string) => {
    setActiveSceneIndex(index);
    setActiveTheme(theme);
    setActiveSceneId(id);
  }, []);

  const value = useMemo(
    () => ({
      activeSceneIndex,
      activeTheme,
      activeSceneId,
      scenes,
      registerScene,
      unregisterScene,
      setActiveScene,
    }),
    [activeSceneIndex, activeTheme, activeSceneId, scenes, registerScene, unregisterScene, setActiveScene]
  );

  return <SceneContext.Provider value={value}>{children}</SceneContext.Provider>;
}

export function useScene() {
  const ctx = useContext(SceneContext);
  if (!ctx) {
    // Provide a resilient fallback if rendered outside SceneProvider
    return {
      activeSceneIndex: 0,
      activeTheme: 'light' as SceneTheme,
      activeSceneId: '',
      scenes: [],
      registerScene: () => 0,
      unregisterScene: () => {},
      setActiveScene: () => {},
    };
  }
  return ctx;
}
