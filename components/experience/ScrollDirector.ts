export interface ScrollStep {
  index: number;
  id: string;
  chapterIndex: number;
  targetScroll: number;
  subType?: 'milestone' | 'family' | 'packaged' | 'pillar' | 'proofTab';
  subIndex?: number;
  subValue?: string | number;
  title: string;
}

export const SCROLL_STEPS: ScrollStep[] = [
  // Chapter 0: Hero
  { index: 0, id: 'hero', chapterIndex: 0, targetScroll: 0.000, title: 'Let’s do it Together' },

  // Chapter 1: Welcome & Accreditations (Milestones)
  { index: 1, id: 'welcome-2014', chapterIndex: 1, targetScroll: 0.130, subType: 'milestone', subIndex: 0, title: 'Welcome · Founding (2014)' },
  { index: 2, id: 'welcome-2018', chapterIndex: 1, targetScroll: 0.160, subType: 'milestone', subIndex: 3, title: 'Welcome · CX Expansion (2018)' },
  { index: 3, id: 'welcome-2021', chapterIndex: 1, targetScroll: 0.190, subType: 'milestone', subIndex: 6, title: 'Welcome · SAP Gold Partner (2021)' },
  { index: 4, id: 'welcome-2026', chapterIndex: 1, targetScroll: 0.220, subType: 'milestone', subIndex: 11, title: 'Welcome · Global Growth (2026)' },

  // Chapter 2: What We Do (4 Capability Families)
  { index: 5, id: 'what-cx', chapterIndex: 2, targetScroll: 0.272, subType: 'family', subIndex: 0, title: 'Customer Experience' },
  { index: 6, id: 'what-erp', chapterIndex: 2, targetScroll: 0.342, subType: 'family', subIndex: 1, title: 'Core ERP & Cloud' },
  { index: 7, id: 'what-hxm', chapterIndex: 2, targetScroll: 0.412, subType: 'family', subIndex: 2, title: 'People & Workforce' },
  { index: 8, id: 'what-procurement', chapterIndex: 2, targetScroll: 0.482, subType: 'family', subIndex: 3, title: 'Procurement & Supply Chain' },

  // Chapter 3: Premium Packaged Solutions (4 Flagship Cards)
  { index: 9, id: 'pkg-hr-imprint', chapterIndex: 3, targetScroll: 0.530, subType: 'packaged', subIndex: 0, title: 'HR Imprint' },
  { index: 10, id: 'pkg-peoplesoft', chapterIndex: 3, targetScroll: 0.554, subType: 'packaged', subIndex: 1, title: 'PeopleSoft Test Framework' },
  { index: 11, id: 'pkg-chatink', chapterIndex: 3, targetScroll: 0.578, subType: 'packaged', subIndex: 2, title: 'ChatINK AI' },
  { index: 12, id: 'pkg-sapblox', chapterIndex: 3, targetScroll: 0.602, subType: 'packaged', subIndex: 3, title: 'SAPblox' },

  // Chapter 4: Why Choose Us (4 Architectural Value Pillars)
  { index: 13, id: 'why-ops', chapterIndex: 4, targetScroll: 0.625, subType: 'pillar', subIndex: 0, title: 'Around the Clock Support' },
  { index: 14, id: 'why-speed', chapterIndex: 4, targetScroll: 0.647, subType: 'pillar', subIndex: 1, title: 'Accelerated Time to Value' },
  { index: 15, id: 'why-roi', chapterIndex: 4, targetScroll: 0.669, subType: 'pillar', subIndex: 2, title: 'ROI Driven Strategy' },
  { index: 16, id: 'why-focus', chapterIndex: 4, targetScroll: 0.691, subType: 'pillar', subIndex: 3, title: 'Customer Driven Focus' },

  // Chapter 5: Enterprise Proof (3 Proof Showcase Views)
  { index: 17, id: 'proof-testimonials', chapterIndex: 5, targetScroll: 0.722, subType: 'proofTab', subIndex: 0, subValue: 'testimonials', title: 'Client Testimonials' },
  { index: 18, id: 'proof-cases', chapterIndex: 5, targetScroll: 0.758, subType: 'proofTab', subIndex: 1, subValue: 'cases', title: 'Case Studies' },
  { index: 19, id: 'proof-insights', chapterIndex: 5, targetScroll: 0.794, subType: 'proofTab', subIndex: 2, subValue: 'insights', title: 'Insights & Press' },

  // Chapter 6: Clients (Logo Wall)
  { index: 20, id: 'clients-wall', chapterIndex: 6, targetScroll: 0.864, title: 'Our Clients' },

  // Chapter 7: Consultation CTA
  { index: 21, id: 'consultation-cta', chapterIndex: 7, targetScroll: 0.956, title: 'Personalised Consultations' },

  // Chapter 8: Global Enterprise Footer
  { index: 22, id: 'enterprise-footer', chapterIndex: 8, targetScroll: 1.080, title: 'Footer & Corporate Directory' },
];

export interface ScrollState {
  targetScroll: number;
  currentScroll: number;
  scrollVelocity: number;
  targetMouseX: number;
  targetMouseY: number;
  mouseX: number;
  mouseY: number;
  pointerClientX: number;
  pointerClientY: number;
  outerCursorX: number;
  outerCursorY: number;
  cursorLabel: string;
  cursorHovered: boolean;
  activeChapter: number;
  satellitesNudged: boolean;
  footerProgress: number;
  activeStep: number;
  totalSteps: number;
  currentStepData: ScrollStep;
}

/**
 * Chapter screen allocations (§4.1)
 * Single authoritative source of truth for the 8-chapter architecture (Partners merged into Slide 2).
 * Total chapter screens: 11.4. Page height: (11.4 + 1) * 100vh = 1240vh.
 */
export const CHAPTER_SCREENS = [
  1.3, // 1: Hero
  1.4, // 2: Welcome & Accreditations
  3.2, // 3: What we do (4 sub-beats × 0.8)
  1.1, // 4: Premium packaged solutions
  1.0, // 5: Why choose us
  1.3, // 6: Proof (stats + testimonials)
  1.1, // 7: Clients (logo wall)
  1.0, // 8: Consultation CTA
];

export const TOTAL_CHAPTER_SCREENS = CHAPTER_SCREENS.reduce((a, b) => a + b, 0); // 11.4
export const TOTAL_PAGE_SCREENS = TOTAL_CHAPTER_SCREENS + 1; // 12.4

export const CHAPTER_TITLES = [
  'Let’s do it Together',
  'INK IT SOLUTIONS',
  'Discover What We Do',
  'PREMIUM PACKAGED SOLUTIONS',
  'Why Choose Us?',
  'The Inside Scoop',
  'Our clients',
  'Experience Premium and Personalised Consultations',
];

export const CHAPTER_RAIL_NAMES = [
  'Start',
  'Welcome',
  'What we do',
  'Packaged solutions',
  'Why choose us',
  'Proof',
  'Clients',
  'Contact',
];

/**
 * Derived starts for the 8 chapters across [0, 1]:
 * Starts ≈ 0 · .106 · .205 · .467 · .557 · .639 · .746 · .836 · .918
 */
export const CHAPTER_STARTS: number[] = (() => {
  const starts: number[] = [];
  let cum = 0;
  for (let i = 0; i < CHAPTER_SCREENS.length; i++) {
    starts.push(cum / TOTAL_CHAPTER_SCREENS);
    cum += CHAPTER_SCREENS[i];
  }
  return starts;
})();

export const CHAPTER_TARGET_SCROLLS: number[] = CHAPTER_STARTS.map((start, i) => {
  if (i === 0) return 0.0;
  const nextStart = i < CHAPTER_STARTS.length - 1 ? CHAPTER_STARTS[i + 1] : 1.0;
  return (start + nextStart) / 2;
});

export const HYSTERESIS = 0.008;

/**
 * Computes active chapter index with ±0.008 hysteresis across 9 chapters.
 * A chapter that is active stays active until scroll crosses its boundary by 0.008.
 * The hero (Ch1, index 0) is active ONLY when scroll < start_Ch2 - hysteresis.
 */
export function computeActiveChapter(scroll: number, previousChapter: number): number {
  const starts = CHAPTER_STARTS;
  const N = starts.length; // 9

  if (previousChapter < 0 || previousChapter >= N) {
    let best = 0;
    for (let i = N - 1; i >= 0; i--) {
      if (scroll >= starts[i]) {
        best = i;
        break;
      }
    }
    return best;
  }

  let target = previousChapter;

  // Forward transition: scroll forward past next boundary + hysteresis
  for (let k = previousChapter + 1; k < N; k++) {
    if (scroll >= starts[k] + HYSTERESIS) {
      target = k;
    }
  }

  // Backward transition: scroll backward below current boundary - hysteresis
  while (target > 0 && scroll < starts[target] - HYSTERESIS) {
    target--;
  }

  // Strict invariant: Ch1 is NEVER active for scroll > starts[1] + 0.04
  if (target === 0 && scroll >= starts[1] + 0.04) {
    target = 1;
  }

  // Strict invariant: Hero active ONLY when scroll < starts[1] - HYSTERESIS
  if (target === 0 && scroll >= starts[1] - HYSTERESIS) {
    target = 1;
  }

  return target;
}

/**
 * Critically damped spring (smoothDamp)
 * Based on Game Programming Gems 4 / Unity SmoothDamp
 */
export function smoothDamp(
  current: number,
  target: number,
  velocityRef: { current: number },
  smoothTime: number,
  maxSpeed: number = Infinity,
  deltaTime: number
): number {
  smoothTime = Math.max(0.0001, smoothTime);
  const omega = 2 / smoothTime;
  const x = omega * deltaTime;
  const exp = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  let change = current - target;
  const originalTo = target;

  const maxChange = maxSpeed * smoothTime;
  change = Math.max(-maxChange, Math.min(maxChange, change));
  const fromTarget = current - change;

  const temp = (velocityRef.current + omega * change) * deltaTime;
  velocityRef.current = (velocityRef.current - omega * temp) * exp;
  let output = fromTarget + (change + temp) * exp;

  if (originalTo - current > 0.0 === output > originalTo) {
    output = originalTo;
    velocityRef.current = (output - originalTo) / (deltaTime || 0.001);
  }

  return output;
}

export type ScrollSubscriber = (state: ScrollState) => void;

class ScrollDirectorClass {
  public state: ScrollState = {
    targetScroll: 0,
    currentScroll: 0,
    scrollVelocity: 0,
    targetMouseX: 0,
    targetMouseY: 0,
    mouseX: 0,
    mouseY: 0,
    pointerClientX: typeof window !== 'undefined' ? window.innerWidth / 2 : 0,
    pointerClientY: typeof window !== 'undefined' ? window.innerHeight / 2 : 0,
    outerCursorX: typeof window !== 'undefined' ? window.innerWidth / 2 : 0,
    outerCursorY: typeof window !== 'undefined' ? window.innerHeight / 2 : 0,
    cursorLabel: '',
    cursorHovered: false,
    activeChapter: 0,
    satellitesNudged: false,
    footerProgress: 0,
    activeStep: 0,
    totalSteps: SCROLL_STEPS.length,
    currentStepData: SCROLL_STEPS[0],
  };

  public currentStepIndex = 0;
  public totalSteps = SCROLL_STEPS.length;

  private targetFooterProgress = 0;

  private subscribers: Set<ScrollSubscriber> = new Set();
  private rafId: number | null = null;
  private isRunning = false;
  private hasReducedMotion = false;
  private isFrozen = false;
  private scrollVelocityRef = { current: 0 };
  private programmaticAnim: {
    startScroll: number;
    targetScroll: number;
    startTime: number;
    duration: number;
  } | null = null;

  // Gesture detection & input throttling state
  private isInputLocked = false;
  private wheelLockTimer: NodeJS.Timeout | null = null;
  private wheelQuietTimer: NodeJS.Timeout | null = null;
  private accumulatedWheelDelta = 0;
  private lastWheelEventTime = 0;
  private lastStepTransitionTime = 0;

  private boundScrollHandler: (() => void) | null = null;
  private boundWheelHandler: ((e: WheelEvent) => void) | null = null;
  private boundTouchStart: ((e: TouchEvent) => void) | null = null;
  private boundTouchMove: ((e: TouchEvent) => void) | null = null;
  private boundTouchEnd: ((e: TouchEvent) => void) | null = null;
  private boundMouseMove: ((e: MouseEvent) => void) | null = null;
  private boundResize: (() => void) | null = null;

  private getMaxScrollCalc(): number {
    const stageEl = document.getElementById('imprint-experience');
    const innerHeight = window.innerHeight;
    return stageEl
      ? Math.max(1, stageEl.offsetHeight - innerHeight)
      : Math.max(1, (document.documentElement.scrollHeight || document.body.scrollHeight) - innerHeight);
  }

  public init() {
    if (typeof window === 'undefined' || this.isRunning) return;

    this.hasReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let cachedMaxScroll = 0;
    const getMaxScroll = () => {
      if (cachedMaxScroll > 100) return cachedMaxScroll;
      cachedMaxScroll = this.getMaxScrollCalc();
      return cachedMaxScroll;
    };

    const handleScroll = () => {
      if (this.isFrozen) return;
      if (this.programmaticAnim) return; // Do not overwrite programmatic trajectory during active animation
      const scrollY = window.scrollY || window.pageYOffset;
      const max = getMaxScroll();
      this.state.targetScroll = Math.max(0, Math.min(1.15, scrollY / max));

      // Compute footer entering view fraction
      const footerEl = document.getElementById('footer') || document.getElementById('enterprise-footer');
      if (footerEl && scrollY > max) {
        const footerH = footerEl.offsetHeight || window.innerHeight;
        this.targetFooterProgress = Math.max(0, Math.min(1, (scrollY - max) / Math.max(1, footerH)));
      } else {
        this.targetFooterProgress = 0;
      }

      // Synchronize currentStepIndex to the closest step when scrolled externally
      let closestIdx = 0;
      let minDiff = Infinity;
      for (let i = 0; i < SCROLL_STEPS.length; i++) {
        const diff = Math.abs(SCROLL_STEPS[i].targetScroll - this.state.targetScroll);
        if (diff < minDiff) {
          minDiff = diff;
          closestIdx = i;
        }
      }
      if (this.currentStepIndex !== closestIdx) {
        this.currentStepIndex = closestIdx;
        this.state.activeStep = closestIdx;
        this.state.currentStepData = SCROLL_STEPS[closestIdx];
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (this.isFrozen) return;

      // Allow natural scroll inside text areas, inputs, modals, or dialogs
      const target = (e.target instanceof Element ? e.target : null) as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'TEXTAREA' ||
          target.tagName === 'INPUT' ||
          target.closest?.('[role="dialog"]') ||
          target.closest?.('.scrollable-internal'))
      ) {
        return;
      }

      // Prevent native free wheel jump on homepage spatial experience
      e.preventDefault();

      const now = performance.now();
      const deltaY = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;

      // If currently locked in a step transition or cooling down
      if (this.isInputLocked) {
        this.lastWheelEventTime = now;
        if (this.wheelQuietTimer) clearTimeout(this.wheelQuietTimer);
        this.wheelQuietTimer = setTimeout(() => {
          this.accumulatedWheelDelta = 0;
          if (performance.now() - this.lastStepTransitionTime >= 500) {
            this.isInputLocked = false;
          }
        }, 120);
        return;
      }

      // Accumulate wheel delta
      this.accumulatedWheelDelta += deltaY;
      this.lastWheelEventTime = now;

      // Inactivity timer to clear accumulation if user pauses
      if (this.wheelQuietTimer) clearTimeout(this.wheelQuietTimer);
      this.wheelQuietTimer = setTimeout(() => {
        this.accumulatedWheelDelta = 0;
      }, 150);

      // Intentional gesture threshold: 24px
      const THRESHOLD = 24;
      if (Math.abs(this.accumulatedWheelDelta) >= THRESHOLD) {
        const isDown = this.accumulatedWheelDelta > 0;
        this.accumulatedWheelDelta = 0;
        this.isInputLocked = true;
        this.lastStepTransitionTime = now;

        if (isDown) {
          this.stepNext();
        } else {
          this.stepPrev();
        }

        // Lock duration: 520ms cooldown with quiet detection to prevent trackpad inertial fling
        if (this.wheelLockTimer) clearTimeout(this.wheelLockTimer);
        this.wheelLockTimer = setTimeout(() => {
          const quietDuration = performance.now() - this.lastWheelEventTime;
          if (quietDuration >= 100) {
            this.isInputLocked = false;
          } else {
            const waitRemaining = Math.max(40, 120 - quietDuration);
            setTimeout(() => {
              this.isInputLocked = false;
            }, waitRemaining);
          }
        }, 520);
      }
    };

    let touchStartY = 0;
    let touchStartX = 0;

    const handleTouchStart = (e: TouchEvent) => {
      if (this.isFrozen || e.touches.length !== 1) return;
      touchStartY = e.touches[0].clientY;
      touchStartX = e.touches[0].clientX;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (this.isFrozen || e.touches.length !== 1) return;
      const target = (e.target instanceof Element ? e.target : null) as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'TEXTAREA' ||
          target.tagName === 'INPUT' ||
          target.closest?.('[role="dialog"]') ||
          target.closest?.('.scrollable-internal'))
      ) {
        return;
      }
      const dy = Math.abs(e.touches[0].clientY - touchStartY);
      const dx = Math.abs(e.touches[0].clientX - touchStartX);
      if (dy > 8 && dy > dx) {
        if (e.cancelable) e.preventDefault();
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (this.isFrozen || this.isInputLocked) return;
      const endY = e.changedTouches[0].clientY;
      const endX = e.changedTouches[0].clientX;
      const dy = endY - touchStartY;
      const dx = endX - touchStartX;

      if (Math.abs(dy) >= 45 && Math.abs(dy) > Math.abs(dx)) {
        this.isInputLocked = true;
        this.lastStepTransitionTime = performance.now();
        if (dy < 0) {
          this.stepNext();
        } else {
          this.stepPrev();
        }
        setTimeout(() => {
          this.isInputLocked = false;
        }, 550);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      this.state.pointerClientX = e.clientX;
      this.state.pointerClientY = e.clientY;
      const halfW = window.innerWidth / 2;
      const halfH = window.innerHeight / 2;
      this.state.targetMouseX = (e.clientX - halfW) / halfW;
      this.state.targetMouseY = (e.clientY - halfH) / halfH;
    };

    const handleResize = () => {
      cachedMaxScroll = 0;
      handleScroll();
    };

    this.boundScrollHandler = handleScroll;
    this.boundWheelHandler = handleWheel;
    this.boundTouchStart = handleTouchStart;
    this.boundTouchMove = handleTouchMove;
    this.boundTouchEnd = handleTouchEnd;
    this.boundMouseMove = handleMouseMove;
    this.boundResize = handleResize;

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    handleScroll();
    this.state.currentScroll = this.state.targetScroll;
    this.state.mouseX = this.state.targetMouseX;
    this.state.mouseY = this.state.targetMouseY;
    this.state.outerCursorX = this.state.pointerClientX;
    this.state.outerCursorY = this.state.pointerClientY;
    this.state.activeChapter = computeActiveChapter(this.state.currentScroll, 0);

    this.isRunning = true;

    // Single authoritative animation loop
    let lastTime = performance.now();

    const tick = (now: number) => {
      if (!this.isRunning) return;

      const dt = (now - lastTime) / 1000;
      lastTime = now;
      const clampedDt = Math.max(0.001, Math.min(0.05, dt));

      // Handle programmatic easeInOutCubic animation (wheel-controlled trajectory)
      if (this.programmaticAnim) {
        const anim = this.programmaticAnim;
        const p = (now - anim.startTime) / anim.duration;
        if (p >= 1) {
          this.state.targetScroll = anim.targetScroll;
          this.programmaticAnim = null;
        } else {
          // easeInOutCubic
          const ease = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
          this.state.targetScroll = anim.startScroll + (anim.targetScroll - anim.startScroll) * ease;
        }
        const max = getMaxScroll();
        window.scrollTo(0, this.state.targetScroll * max);

        // Update footer progress if scroll exceeds stage height
        const footerEl = document.getElementById('footer') || document.getElementById('enterprise-footer');
        if (footerEl && this.state.targetScroll * max > max) {
          const footerH = footerEl.offsetHeight || window.innerHeight;
          this.targetFooterProgress = Math.max(0, Math.min(1, (this.state.targetScroll * max - max) / Math.max(1, footerH)));
        } else {
          this.targetFooterProgress = 0;
        }
      }

      const isScreenshot =
        typeof window !== 'undefined' &&
        ((window as unknown as { __SCREENSHOT?: string }).__SCREENSHOT === '1' ||
          process.env.NEXT_PUBLIC_SCREENSHOT === '1');

      if (!this.hasReducedMotion && !isScreenshot) {
        const prevScroll = this.state.currentScroll;

        // One smoothing stage: smoothDamp with smoothTime = 0.30s
        this.state.currentScroll = smoothDamp(
          this.state.currentScroll,
          this.state.targetScroll,
          this.scrollVelocityRef,
          0.30,
          Infinity,
          clampedDt
        );

        this.state.scrollVelocity = (this.state.currentScroll - prevScroll) / clampedDt;

        // Frame-rate independent mouse tilt damping
        const mouseDamp = 1 - Math.exp(-12 * clampedDt);
        this.state.mouseX += (this.state.targetMouseX - this.state.mouseX) * mouseDamp;
        this.state.mouseY += (this.state.targetMouseY - this.state.mouseY) * mouseDamp;

        // Frame-rate independent cursor tracking damping
        const cursorDamp = 1 - Math.exp(-22 * clampedDt);
        this.state.outerCursorX += (this.state.pointerClientX - this.state.outerCursorX) * cursorDamp;
        this.state.outerCursorY += (this.state.pointerClientY - this.state.outerCursorY) * cursorDamp;

        // Footer transition damping
        const footerDamp = 1 - Math.exp(-12 * clampedDt);
        this.state.footerProgress += (this.targetFooterProgress - this.state.footerProgress) * footerDamp;
      } else {
        this.state.currentScroll = this.state.targetScroll;
        this.state.scrollVelocity = 0;
        this.scrollVelocityRef.current = 0;
        this.state.mouseX = this.state.targetMouseX;
        this.state.mouseY = this.state.targetMouseY;
        this.state.outerCursorX = this.state.pointerClientX;
        this.state.outerCursorY = this.state.pointerClientY;
        this.state.footerProgress = this.targetFooterProgress;
      }

      // Update active chapter with hysteresis
      this.state.activeChapter = computeActiveChapter(this.state.currentScroll, this.state.activeChapter);

      // Expose QA bridge if requested
      if (
        typeof window !== 'undefined' &&
        (process.env.NEXT_PUBLIC_QA === '1' ||
          (window as unknown as { __QA?: string }).__QA === '1' ||
          (window as unknown as { __SCREENSHOT?: string }).__SCREENSHOT === '1')
      ) {
        const imprintWin = window as unknown as {
          __imprint?: {
            scroll: number;
            chapter: number;
            footerProgress?: number;
            state: ScrollState;
            planetScreenCircle?: () => { cx: number; cy: number; r: number };
            satelliteScreenPos?: (i: number) => { x: number; y: number };
            stage?: unknown;
          };
        };
        if (!imprintWin.__imprint) {
          imprintWin.__imprint = {
            scroll: this.state.currentScroll,
            chapter: this.state.activeChapter,
            footerProgress: this.state.footerProgress,
            state: this.state,
          };
        } else {
          imprintWin.__imprint.scroll = this.state.currentScroll;
          imprintWin.__imprint.chapter = this.state.activeChapter;
          imprintWin.__imprint.footerProgress = this.state.footerProgress;
          imprintWin.__imprint.state = this.state;
        }
      }

      // Dispatch to subscribers
      this.subscribers.forEach((sub) => {
        try {
          sub(this.state);
        } catch {
          // ignore subscriber error
        }
      });

      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }

  public freeze() {
    this.isFrozen = true;
  }

  public unfreeze() {
    this.isFrozen = false;
  }

  public subscribe(fn: ScrollSubscriber): () => void {
    this.subscribers.add(fn);
    fn(this.state);
    return () => {
      this.subscribers.delete(fn);
    };
  }

  private notifySubscribers() {
    this.subscribers.forEach((sub) => {
      try {
        sub(this.state);
      } catch {
        // ignore subscriber error
      }
    });
  }

  public goToStep(index: number, immediate: boolean = false) {
    if (typeof window === 'undefined') return;
    const clamped = Math.max(0, Math.min(SCROLL_STEPS.length - 1, index));
    const prevIndex = this.currentStepIndex;
    this.currentStepIndex = clamped;
    const step = SCROLL_STEPS[clamped];

    this.state.activeStep = clamped;
    this.state.currentStepData = step;

    const currentScroll = this.state.currentScroll;
    const target = step.targetScroll;
    const dist = Math.abs(target - currentScroll);

    if (immediate || this.hasReducedMotion) {
      this.programmaticAnim = null;
      this.state.targetScroll = target;
      this.state.currentScroll = target;
      const max = this.getMaxScrollCalc();
      window.scrollTo(0, target * max);
      this.notifySubscribers();
      return;
    }

    // Dynamic duration based on inter-chapter vs intra-chapter movement
    const isInterChapter = prevIndex !== -1 && SCROLL_STEPS[prevIndex].chapterIndex !== step.chapterIndex;
    const duration = isInterChapter
      ? Math.max(600, Math.min(800, dist * 2200 + 450))
      : Math.max(420, Math.min(600, dist * 3000 + 380));

    this.programmaticAnim = {
      startScroll: currentScroll,
      targetScroll: target,
      startTime: performance.now(),
      duration,
    };

    this.notifySubscribers();
  }

  public stepNext() {
    if (this.currentStepIndex < SCROLL_STEPS.length - 1) {
      this.goToStep(this.currentStepIndex + 1);
    }
  }

  public stepPrev() {
    if (this.currentStepIndex > 0) {
      this.goToStep(this.currentStepIndex - 1);
    }
  }

  public goToChapterStep(chapterIndex: number) {
    const stepIdx = SCROLL_STEPS.findIndex((s) => s.chapterIndex === chapterIndex);
    if (stepIdx !== -1) {
      this.goToStep(stepIdx);
    }
  }

  public startProgrammaticScroll(target: number) {
    if (typeof window === 'undefined') return;
    const clamped = Math.max(0, Math.min(1.15, target));
    const current = this.state.targetScroll;
    const dist = Math.abs(clamped - current);
    const duration = Math.max(700, Math.min(1100, dist * 1000));

    // Also sync currentStepIndex to closest step
    let closestIdx = 0;
    let minDiff = Infinity;
    for (let i = 0; i < SCROLL_STEPS.length; i++) {
      const diff = Math.abs(SCROLL_STEPS[i].targetScroll - clamped);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = i;
      }
    }
    this.currentStepIndex = closestIdx;
    this.state.activeStep = closestIdx;
    this.state.currentStepData = SCROLL_STEPS[closestIdx];

    this.programmaticAnim = {
      startScroll: current,
      targetScroll: clamped,
      startTime: performance.now(),
      duration,
    };
    this.notifySubscribers();
  }

  public scrollToChapter(chapterIndex: number) {
    if (typeof window === 'undefined') return;
    this.goToChapterStep(chapterIndex);
  }

  public scrollToPosition(target: number) {
    if (typeof window === 'undefined') return;
    let closestIdx = 0;
    let minDiff = Infinity;
    for (let i = 0; i < SCROLL_STEPS.length; i++) {
      const diff = Math.abs(SCROLL_STEPS[i].targetScroll - target);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = i;
      }
    }
    this.goToStep(closestIdx);
  }

  public setCursor(label: string, hovered: boolean) {
    this.state.cursorLabel = label;
    this.state.cursorHovered = hovered;
  }

  public setSatellitesNudged(nudged: boolean) {
    this.state.satellitesNudged = nudged;
  }

  public destroy() {
    this.isRunning = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.wheelLockTimer) clearTimeout(this.wheelLockTimer);
    if (this.wheelQuietTimer) clearTimeout(this.wheelQuietTimer);

    if (typeof window !== 'undefined') {
      if (this.boundScrollHandler) window.removeEventListener('scroll', this.boundScrollHandler);
      if (this.boundWheelHandler) window.removeEventListener('wheel', this.boundWheelHandler);
      if (this.boundTouchStart) window.removeEventListener('touchstart', this.boundTouchStart);
      if (this.boundTouchMove) window.removeEventListener('touchmove', this.boundTouchMove);
      if (this.boundTouchEnd) window.removeEventListener('touchend', this.boundTouchEnd);
      if (this.boundMouseMove) window.removeEventListener('mousemove', this.boundMouseMove);
      if (this.boundResize) window.removeEventListener('resize', this.boundResize);
    }

    this.subscribers.clear();
  }
}

export const scrollDirector = new ScrollDirectorClass();
