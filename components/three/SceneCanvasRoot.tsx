'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import dynamic from 'next/dynamic';

const SceneCanvas = dynamic(() => import('./SceneCanvas'), {
  ssr: false,
});

export function SceneCanvasRoot() {
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Avoid rendering during SSR/prerender and on routes that do not use the background 3D canvas
  if (!mounted || pathname === '/' || pathname?.startsWith('/admin') || pathname?.startsWith('/docs')) {
    return null;
  }

  return <SceneCanvas />;
}


