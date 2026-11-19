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
}

export const CHAPTER_TARGET_SCROLLS = [
  0.00,  // Chapter 1: Hero
  0.20,  // Chapter 2: Welcome (About)
  0.38,  // Chapter 3: Discover What We Do (Capabilities)
  0.65,  // Chapter 4: Premium Packaged Solutions
  0.755, // Chapter 5: Why Choose Us
  0.845, // Chapter 6: Proof (Stats + Testimonials)
  0.925, // Chapter 7: Partnerships & Accreditations
  0.985, // Chapter 8: Consultation CTA
];

export const CHAPTER_RANGES = [
  { min: -0.10, max: 0.12 }, // Chapter 1
  { min: 0.16,  max: 0.27 }, // Chapter 2
  { min: 0.31,  max: 0.58 }, // Chapter 3
  { min: 0.61,  max: 0.70 }, // Chapter 4
  { min: 0.72,  max: 0.79 }, // Chapter 5
  { min: 0.81,  max: 0.88 }, // Chapter 6
  { min: 0.90,  max: 0.955 }, // Chapter 7: Partnerships & Accreditations
  { min: 0.965, max: 1.05 }, // Chapter 8: Consultation CTA
];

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
  };

  private subscribers: Set<ScrollSubscriber> = new Set();
  private rafId: number | null = null;
  private isRunning = false;
  private hasReducedMotion = false;

  public init() {
    if (typeof window === 'undefined' || this.isRunning) return;

    this.hasReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
      const innerHeight = window.innerHeight;
      const maxScroll = Math.max(1, scrollHeight - innerHeight);
      const scrollY = window.scrollY || window.pageYOffset;
      this.state.targetScroll = Math.max(0, Math.min(1, scrollY / maxScroll));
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
      handleScroll();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    handleScroll();
    this.state.currentScroll = this.state.targetScroll;
    this.state.mouseX = this.state.targetMouseX;
    this.state.mouseY = this.state.targetMouseY;
    this.state.outerCursorX = this.state.pointerClientX;
    this.state.outerCursorY = this.state.pointerClientY;

    this.isRunning = true;

    const tick = () => {
      if (!this.isRunning) return;

      const inertia = this.hasReducedMotion ? 1.0 : 0.025;
      this.state.currentScroll += (this.state.targetScroll - this.state.currentScroll) * inertia;
      this.state.scrollVelocity = Math.abs(this.state.targetScroll - this.state.currentScroll);

      // Mouse smoothing
      this.state.mouseX += (this.state.targetMouseX - this.state.mouseX) * 0.05;
      this.state.mouseY += (this.state.targetMouseY - this.state.mouseY) * 0.05;

      // Outer cursor smoothing
      this.state.outerCursorX += (this.state.pointerClientX - this.state.outerCursorX) * 0.2;
      this.state.outerCursorY += (this.state.pointerClientY - this.state.outerCursorY) * 0.2;

      // Notify subscribers
      this.subscribers.forEach((sub) => {
        try {
          sub(this.state);
        } catch {
          // ignore error in subscriber
        }
      });

      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }

  public subscribe(fn: ScrollSubscriber): () => void {
    this.subscribers.add(fn);
    fn(this.state);
    return () => {
      this.subscribers.delete(fn);
    };
  }

  public scrollToChapter(chapterIndex: number) {
    if (typeof window === 'undefined') return;
    const target = CHAPTER_TARGET_SCROLLS[chapterIndex] ?? 0;
    const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
    const innerHeight = window.innerHeight;
    const maxScroll = Math.max(1, scrollHeight - innerHeight);
    window.scrollTo({
      top: maxScroll * target,
      behavior: 'smooth',
    });
  }

  public scrollToPosition(target: number) {
    if (typeof window === 'undefined') return;
    const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
    const innerHeight = window.innerHeight;
    const maxScroll = Math.max(1, scrollHeight - innerHeight);
    window.scrollTo({
      top: maxScroll * Math.max(0, Math.min(1, target)),
      behavior: 'smooth',
    });
  }

  public setCursor(label: string, hovered: boolean) {
    this.state.cursorLabel = label;
    this.state.cursorHovered = hovered;
  }

  public destroy() {
    this.isRunning = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.subscribers.clear();
  }
}

export const scrollDirector = new ScrollDirectorClass();
