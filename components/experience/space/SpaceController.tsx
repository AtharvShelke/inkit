'use client';

import { useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { noise3DGenerator } from './noise3d';
import { gpuTimer } from './gpuTimer';
import { qualityManager } from './quality';
import { idleLifeManager } from './idleLife';
import { verifyTimingMatch } from './timingVerification';
import { SPACE_TRAVEL, SpaceQABridge, isForcedColors } from '@/lib/spaceConfig';
import { scrollDirector } from '../ScrollDirector';

export function SpaceController() {
  const { gl } = useThree();

  useEffect(() => {
    if (gl) {
      try {
        noise3DGenerator.generate(gl);
      } catch (err) {
        console.error('[SpaceController] Failed to generate 3D noise:', err);
      }
    }
  }, [gl]);

  useFrame(() => {
    const glCtx = gl.getContext() as WebGL2RenderingContext;
    gpuTimer.update(glCtx);

    if (typeof window !== 'undefined') {
      const imprintWin = window as unknown as {
        __imprint?: {
          space?: SpaceQABridge;
          [key: string]: unknown;
        };
      };

      if (!imprintWin.__imprint) {
        imprintWin.__imprint = {};
      }

      const { currentScroll, activeChapter, footerProgress } = scrollDirector.state;
      const spaceZ = parseFloat((SPACE_TRAVEL * currentScroll).toFixed(3));
      const zoneName = (footerProgress || 0) >= 0.5 ? 'Footer' : `Ch${activeChapter + 1}`;

      const existingCometCount = imprintWin.__imprint.space?.cometCount ?? 0;
      const existingSpawnComet = imprintWin.__imprint.space?.spawnComet;
      const existingSpawnSlowComet = imprintWin.__imprint.space?.spawnSlowComet;
      const existingTriggerIdleComet = imprintWin.__imprint.space?.triggerIdleComet;
      const idle = idleLifeManager.update();

      imprintWin.__imprint.space = {
        tier: qualityManager.getActiveTier(),
        forcedTier: qualityManager.getForcedTier(),
        zone: zoneName,
        spaceZ,
        nebulaMs: gpuTimer.getTimeMs('nebula') || 0,
        cometCount: existingCometCount,
        constellation: 'none',
        noiseGenerationMs: noise3DGenerator.getGenerationTimeMs(),
        gpuTimers: gpuTimer.getAllTimes(),
        spawnComet: existingSpawnComet || (() => {
          if (imprintWin.__imprint?.space) {
            imprintWin.__imprint.space.cometCount++;
          }
        }),
        spawnSlowComet: existingSpawnSlowComet || (() => {
          if (imprintWin.__imprint?.space?.spawnComet) {
            imprintWin.__imprint.space.spawnComet(true, true);
          }
        }),
        triggerIdleComet: existingTriggerIdleComet || (() => {
          idleLifeManager.forceTriggerComet();
          if (imprintWin.__imprint?.space?.spawnComet) {
            imprintWin.__imprint.space.spawnComet(true, true);
          }
        }),
        triggerIdlePulse: () => {
          idleLifeManager.forceTriggerPulse();
        },
        idleState: {
          idleSec: idle.idleSec,
          cometTriggered: idle.cometTriggered,
          pulseTriggered: idle.pulseTriggered,
          pulseIntensity: idle.pulseIntensity,
        },
        forcedColors: isForcedColors(),
        verifyTimingMatch,
      };
    }
  });

  return null;
}
