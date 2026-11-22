'use client';

/**
 * Idle Life Manager — v5.4
 * Monitors user inactivity and triggers subtle ambient events:
 * - After 8s idle: triggers one extra slow comet (15-18s crossing duration)
 * - After 20s idle: triggers a gentle pulse of nebula light (+8%, 3s duration)
 * Each event fires at most once per session.
 */

class IdleLifeManager {
  private lastActivityTime: number = typeof window !== 'undefined' ? Date.now() : 0;
  private cometTriggered: boolean = false;
  private pulseTriggered: boolean = false;
  private pulseStartTime: number = 0;
  private listenersAttached: boolean = false;

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        this.cometTriggered = sessionStorage.getItem('ink_idle_comet_fired') === '1';
        this.pulseTriggered = sessionStorage.getItem('ink_idle_pulse_fired') === '1';
      } catch {}
      this.attachListeners();
    }
  }

  public attachListeners() {
    if (this.listenersAttached || typeof window === 'undefined') return;
    this.listenersAttached = true;

    const onActivity = () => {
      this.lastActivityTime = Date.now();
    };

    window.addEventListener('mousemove', onActivity, { passive: true });
    window.addEventListener('pointermove', onActivity, { passive: true });
    window.addEventListener('scroll', onActivity, { passive: true });
    window.addEventListener('wheel', onActivity, { passive: true });
    window.addEventListener('keydown', onActivity, { passive: true });
    window.addEventListener('touchstart', onActivity, { passive: true });
    window.addEventListener('click', onActivity, { passive: true });
  }

  public recordActivity() {
    this.lastActivityTime = Date.now();
  }

  public update(nowMs: number = Date.now()): {
    idleSec: number;
    triggerSlowComet: boolean;
    pulseIntensity: number;
    cometTriggered: boolean;
    pulseTriggered: boolean;
  } {
    const idleSec = Math.max(0, (nowMs - this.lastActivityTime) / 1000);
    let triggerSlowComet = false;
    let pulseIntensity = 0.0;

    // 1. After 8s idle: one extra slow comet (once per session)
    if (idleSec >= 8.0 && !this.cometTriggered) {
      this.cometTriggered = true;
      triggerSlowComet = true;
      try {
        sessionStorage.setItem('ink_idle_comet_fired', '1');
      } catch {}
    }

    // 2. After 20s idle: gentle pulse of nebula light (+8%, 3s) (once per session)
    if (idleSec >= 20.0 && !this.pulseTriggered) {
      this.pulseTriggered = true;
      this.pulseStartTime = nowMs;
      try {
        sessionStorage.setItem('ink_idle_pulse_fired', '1');
      } catch {}
    }

    // Calculate active pulse intensity: +8% peak at midpoint of 3.0s window
    if (this.pulseStartTime > 0) {
      const pulseElapsed = (nowMs - this.pulseStartTime) / 1000;
      if (pulseElapsed <= 3.0) {
        pulseIntensity = 0.08 * Math.sin((pulseElapsed / 3.0) * Math.PI);
      } else {
        this.pulseStartTime = 0;
      }
    }

    return {
      idleSec,
      triggerSlowComet,
      pulseIntensity,
      cometTriggered: this.cometTriggered,
      pulseTriggered: this.pulseTriggered,
    };
  }

  public forceTriggerComet() {
    this.cometTriggered = true;
  }

  public forceTriggerPulse(nowMs: number = Date.now()) {
    this.pulseTriggered = true;
    this.pulseStartTime = nowMs;
  }

  public resetSession() {
    this.cometTriggered = false;
    this.pulseTriggered = false;
    this.pulseStartTime = 0;
    this.lastActivityTime = Date.now();
    try {
      sessionStorage.removeItem('ink_idle_comet_fired');
      sessionStorage.removeItem('ink_idle_pulse_fired');
    } catch {}
  }
}

export const idleLifeManager = new IdleLifeManager();
