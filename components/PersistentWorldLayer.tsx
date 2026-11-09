'use client';

import dynamic from 'next/dynamic';

const GlobalCanvas = dynamic(() => import('./webgl/GlobalCanvas'), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 bg-gradient-to-br from-[#fcfbf9] via-[#f7f6f2] to-[#eef7f6]"
    />
  ),
});

export function PersistentWorldLayer() {
  return <GlobalCanvas />;
}
