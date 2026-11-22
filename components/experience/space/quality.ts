/**
 * Quality Tier Manager — v5.4
 * Auto-detects hardware performance during intro benchmark, monitors runtime frame budget,
 * supports URL override (?space=0..3) and manages tier transitions with hysteresis.
 */

import {
  QualityTier,
  TierSpec,
  QUALITY_TIERS,
  MOBILE_TIER_CONSTRAINTS,
} from '@/lib/spaceConfig';

class QualityManager {
  private currentTier: QualityTier = 3;
  private forcedTier: QualityTier | null = null;
  private listeners: Set<() => void> = new Set();
  private lastStepDownTime = 0;
  private stableTimeStart = 0;
  private p95ViolationCount = 0;
  private isBenchmarkComplete = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.init();
    }
  }

  public init() {
    if (typeof window === 'undefined') return;

    // 1. Check QA URL override: ?space=0..3
    const params = new URLSearchParams(window.location.search);
    const spaceParam = params.get('space');
    if (spaceParam !== null) {
      const parsed = parseInt(spaceParam, 10);
      if ([0, 1, 2, 3].includes(parsed)) {
        this.forcedTier = parsed as QualityTier;
        this.currentTier = parsed as QualityTier;
        this.notify();
        return;
      }
    }

    // 2. Mobile constraint check
    const isMobile = window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
    const maxAllowedTier: QualityTier = isMobile ? MOBILE_TIER_CONSTRAINTS.maxTier : 3;

    // 3. Check sessionStorage cache
    try {
      const cached = sessionStorage.getItem('ink_space_tier');
      if (cached !== null) {
        const parsed = parseInt(cached, 10);
        if ([0, 1, 2, 3].includes(parsed)) {
          this.currentTier = Math.min(parsed, maxAllowedTier) as QualityTier;
          this.notify();
          return;
        }
      }
    } catch {}

    // Default: start at highest allowed tier until intro benchmark confirms or adjusts
    this.currentTier = maxAllowedTier;
    this.notify();
  }

  public getActiveTier(): QualityTier {
    return this.currentTier;
  }

  public getForcedTier(): QualityTier | null {
    return this.forcedTier;
  }

  public getTierSpec(tier: QualityTier = this.currentTier): TierSpec {
    return QUALITY_TIERS[tier];
  }

  public isMobile(): boolean {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
  }

  public setTier(tier: QualityTier) {
    if (this.currentTier === tier) return;
    this.currentTier = tier;
    try {
      sessionStorage.setItem('ink_space_tier', tier.toString());
    } catch {}
    this.notify();
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    for (const listener of this.listeners) {
      listener();
    }
  }

  /**
   * Conclude intro benchmark with measured nebula GPU ms.
   * Runs during the intro counter before chapter glides begin.
   */
  public concludeIntroBenchmark(measuredNebulaMs: number) {
    if (this.forcedTier !== null || this.isBenchmarkComplete) return;
    this.isBenchmarkComplete = true;

    const isMobileDevice = this.isMobile();
    const targetMaxMs = isMobileDevice
      ? MOBILE_TIER_CONSTRAINTS.targetNebulaGpuBudgetMs
      : QUALITY_TIERS[3].targetNebulaGpuBudgetMs;

    let selectedTier: QualityTier = 3;

    if (isMobileDevice) {
      // Mobile is capped at Tier 2
      if (measuredNebulaMs <= targetMaxMs) {
        selectedTier = 2;
      } else if (measuredNebulaMs <= 3.0) {
        selectedTier = 1;
      } else {
        selectedTier = 0;
      }
    } else {
      // Desktop ladder: Tier 3 <= 2.2ms, Tier 2 <= 1.4ms (measured against Tier 2 capacity)
      if (measuredNebulaMs <= 2.2) {
        selectedTier = 3;
      } else if (measuredNebulaMs <= 4.0) {
        selectedTier = 2;
      } else if (measuredNebulaMs <= 7.0) {
        selectedTier = 1;
      } else {
        selectedTier = 0;
      }
    }

    this.setTier(selectedTier);
    this.stableTimeStart = performance.now();
  }

  /**
   * Called by frame loop to report frame metrics.
   * Triggers runtime step-down if p95 > 18ms for 2s (with 3s cooldown).
   */
  public reportFrameMetrics(p95FrameMs: number, isGliding: boolean) {
    if (this.forcedTier !== null) return;
    const now = performance.now();

    if (p95FrameMs > 18.0) {
      this.p95ViolationCount++;
      this.stableTimeStart = now;

      // ~120 frames at 60fps = 2 seconds of sustained budget violation
      if (this.p95ViolationCount >= 120 && now - this.lastStepDownTime > 3000) {
        this.stepDown('p95 frame time > 18ms for 2s');
        this.p95ViolationCount = 0;
        this.lastStepDownTime = now;
      }
    } else {
      this.p95ViolationCount = Math.max(0, this.p95ViolationCount - 1);

      // Step up only after 20s stable and never during a chapter glide
      if (
        !isGliding &&
        now - this.stableTimeStart > 20000 &&
        now - this.lastStepDownTime > 20000
      ) {
        this.stepUp();
        this.stableTimeStart = now;
      }
    }
  }

  public stepDown(reason?: string) {
    if (this.forcedTier !== null) return;
    if (this.currentTier > 0) {
      const nextTier = (this.currentTier - 1) as QualityTier;
      console.warn(`[QualityManager] Stepping down to Tier ${nextTier}${reason ? ` (${reason})` : ''}`);
      this.setTier(nextTier);
    }
  }

  public stepUp() {
    if (this.forcedTier !== null) return;
    const maxTier: QualityTier = this.isMobile() ? MOBILE_TIER_CONSTRAINTS.maxTier : 3;
    if (this.currentTier < maxTier) {
      const nextTier = (this.currentTier + 1) as QualityTier;
      console.log(`[QualityManager] Stepping up to Tier ${nextTier} after 20s stable performance`);
      this.setTier(nextTier);
    }
  }
}

export const qualityManager = new QualityManager();
