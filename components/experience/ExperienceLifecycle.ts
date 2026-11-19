// Deterministic Experience Lifecycle State Machine
// Lifecycle: INITIALIZING -> ASSETS_READY -> INTRO_PLAYING -> REVEALING -> INTERACTIVE

export type ExperienceState =
  | 'INITIALIZING'
  | 'ASSETS_READY'
  | 'INTRO_PLAYING'
  | 'REVEALING'
  | 'INTERACTIVE';

type LifecycleListener = (state: ExperienceState) => void;

class ExperienceLifecycleManager {
  private currentState: ExperienceState = 'INITIALIZING';
  private listeners: Set<LifecycleListener> = new Set();
  private introStartTime = 0;
  private readonly minIntroDurationMs = 2800; // Enforces minimum 2.8s cinematic intro (§4.1)

  public getState(): ExperienceState {
    return this.currentState;
  }

  public subscribe(fn: LifecycleListener): () => void {
    this.listeners.add(fn);
    fn(this.currentState);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private setState(nextState: ExperienceState) {
    if (this.currentState === nextState) return;
    this.currentState = nextState;
    this.listeners.forEach((fn) => {
      try {
        fn(this.currentState);
      } catch {
        // Safe dispatch
      }
    });
  }

  public notifyAssetsReady() {
    if (this.currentState === 'INITIALIZING') {
      this.setState('ASSETS_READY');
      this.startIntro();
    }
  }

  public startIntro() {
    if (this.currentState === 'ASSETS_READY') {
      this.introStartTime = Date.now();
      this.setState('INTRO_PLAYING');
    }
  }

  public notifyIntroSequenceFinished() {
    const elapsed = Date.now() - this.introStartTime;
    const remaining = Math.max(0, this.minIntroDurationMs - elapsed);

    setTimeout(() => {
      this.setState('REVEALING');
      // Smooth fade to interactive
      setTimeout(() => {
        this.setState('INTERACTIVE');
      }, 500);
    }, remaining);
  }

  public skipToInteractive() {
    this.setState('INTERACTIVE');
  }

  public isInteractive(): boolean {
    return this.currentState === 'INTERACTIVE';
  }
}

export const experienceLifecycle = new ExperienceLifecycleManager();
