'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import { canRender3D, setViewVisible } from '@/components/three/sceneVisibility';
import { ProductHeroCutout } from './ProductHeroCutout';

const ProductStage3D = dynamic(() => import('./ProductStage3D'), {
  ssr: false,
});

const emptySubscribe = () => () => {};

interface ProductHeroStageProps {
  productId: string;
  productName: string;
}

/**
 * Product hero stage that renders 3D lit slabs + dust on SceneCanvas when WebGL
 * and motion are available, and falls back cleanly to the static lit-slab SVG
 * with sharp HTML interface labels.
 */
export function ProductHeroStage({ productId, productName }: ProductHeroStageProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const enable3D = useSyncExternalStore(
    emptySubscribe,
    () => canRender3D(),
    () => false
  );

  useEffect(() => {
    const el = trackRef.current;
    if (!el || !enable3D) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setViewVisible('hero', entry.isIntersecting);
        });
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      setViewVisible('hero', false);
    };
  }, [enable3D]);

  const isSapBlox = productId === 'sapblox';

  if (!enable3D) {
    return <ProductHeroCutout productId={productId} productName={productName} />;
  }

  return (
    <div
      ref={trackRef}
      className="hero-cutout relative mx-auto w-full max-w-[560px] h-[300px] sm:h-[340px] select-none"
      aria-label={`${productName} 3D architectural stage`}
    >
      {/* Scoped View mounted into SceneCanvas */}
      <ProductStage3D productId={productId} />

      {/* Crisp HTML interface labels rendered above the 3D slabs (never inside WebGL) */}
      <div className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-between py-11 text-center">
        <div>
          <p className="font-display text-sm font-semibold text-[#F4F7FA]">
            {isSapBlox
              ? 'SAP S/4HANA and SAP ECC 6.0'
              : 'SAP SuccessFactors RCM and Onboarding'}
          </p>
        </div>

        <div className="space-y-0.5">
          <p className="font-display text-base font-bold text-[#F4F7FA]">
            {isSapBlox ? 'SAPBlox BTP Connector' : 'ChatInk Orchestration Engine'}
          </p>
          <p className="font-mono text-xs text-[#8797AA]">
            {isSapBlox
              ? 'SHA-256 Hashing and HSM Signing'
              : 'SAP BTP Cloud Foundry and Kyma'}
          </p>
        </div>

        <div>
          <p className="font-mono text-xs text-[#65DCD0]">
            {isSapBlox
              ? 'Hyperledger   Ethereum   Corda'
              : 'Two-Way Candidate SMS across 180+ Countries'}
          </p>
        </div>
      </div>
    </div>
  );
}
