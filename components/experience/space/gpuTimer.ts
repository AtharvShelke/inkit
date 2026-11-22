/**
 * WebGL2 GPU Timer Helper (EXT_disjoint_timer_query_webgl2)
 * Accurately measures GPU execution time per pass without blocking CPU execution.
 * Gracefully falls back to high-resolution CPU timestamp EMA when extension is unavailable.
 */

export interface GpuTimerState {
  hasExt: boolean;
  times: Record<string, number>;
}

interface ActivePass {
  name: string;
  query: WebGLQuery | null;
  cpuStart: number;
}

interface PendingQuery {
  name: string;
  query: WebGLQuery;
  frameCreated: number;
}

interface EXTDisjointTimerQueryWebGL2 {
  TIME_ELAPSED_EXT: number;
  GPU_DISJOINT_EXT: number;
  QUERY_RESULT_AVAILABLE_EXT: number;
  QUERY_RESULT_EXT: number;
}

class GpuTimerManager {
  private gl: WebGL2RenderingContext | null = null;
  private ext: EXTDisjointTimerQueryWebGL2 | null = null;
  private hasCheckedExt = false;
  private activePasses = new Map<string, ActivePass>();
  private pendingQueries: PendingQuery[] = [];
  private times: Record<string, number> = {};
  private currentFrame = 0;

  public init(gl: WebGL2RenderingContext | WebGLRenderingContext) {
    if (this.gl === gl && this.hasCheckedExt) return;
    this.hasCheckedExt = true;

    // Timer query is standard in WebGL2 with EXT_disjoint_timer_query_webgl2
    if ('createQuery' in gl) {
      this.gl = gl as WebGL2RenderingContext;
      this.ext = this.gl.getExtension('EXT_disjoint_timer_query_webgl2') ||
                 this.gl.getExtension('EXT_disjoint_timer_query');
    }
  }

  public hasExtension(): boolean {
    return !!this.ext;
  }

  public begin(name: string, gl?: WebGL2RenderingContext) {
    if (gl && !this.gl) this.init(gl);

    const cpuStart = performance.now();
    let query: WebGLQuery | null = null;

    if (this.gl && this.ext) {
      try {
        query = this.gl.createQuery();
        if (query) {
          this.gl.beginQuery(this.ext.TIME_ELAPSED_EXT, query);
        }
      } catch {
        query = null;
      }
    }

    this.activePasses.set(name, { name, query, cpuStart });
  }

  public end(name: string) {
    const active = this.activePasses.get(name);
    if (!active) return;
    this.activePasses.delete(name);

    const cpuElapsed = performance.now() - active.cpuStart;

    if (this.gl && this.ext && active.query) {
      try {
        this.gl.endQuery(this.ext.TIME_ELAPSED_EXT);
        this.pendingQueries.push({
          name,
          query: active.query,
          frameCreated: this.currentFrame,
        });
      } catch {
        this.recordTime(name, cpuElapsed);
      }
    } else {
      this.recordTime(name, cpuElapsed);
    }
  }

  public update(gl?: WebGL2RenderingContext) {
    this.currentFrame++;
    if (gl && !this.gl) this.init(gl);
    if (!this.gl || !this.ext) return;

    let isDisjoint = false;
    try {
      isDisjoint = this.gl.getParameter(this.ext.GPU_DISJOINT_EXT);
    } catch {
      isDisjoint = false;
    }

    const remaining: PendingQuery[] = [];

    for (const item of this.pendingQueries) {
      if (isDisjoint) {
        // Disjoint event: query results are invalid
        try { this.gl.deleteQuery(item.query); } catch {}
        continue;
      }

      try {
        const available = this.gl.getQueryParameter(item.query, this.gl.QUERY_RESULT_AVAILABLE);
        if (available) {
          const timeElapsedNs = this.gl.getQueryParameter(item.query, this.gl.QUERY_RESULT);
          const timeElapsedMs = timeElapsedNs / 1_000_000;
          this.recordTime(item.name, timeElapsedMs);
          this.gl.deleteQuery(item.query);
        } else if (this.currentFrame - item.frameCreated < 10) {
          // Keep waiting up to 10 frames
          remaining.push(item);
        } else {
          // Expired query
          this.gl.deleteQuery(item.query);
        }
      } catch {
        try { this.gl.deleteQuery(item.query); } catch {}
      }
    }

    this.pendingQueries = remaining;
  }

  private recordTime(name: string, timeMs: number) {
    const prev = this.times[name];
    if (prev === undefined) {
      this.times[name] = parseFloat(timeMs.toFixed(3));
    } else {
      // Exponential moving average (alpha = 0.2)
      this.times[name] = parseFloat((prev * 0.8 + timeMs * 0.2).toFixed(3));
    }
  }

  public getTimeMs(name: string): number {
    return this.times[name] ?? 0;
  }

  public getAllTimes(): Record<string, number> {
    return { ...this.times };
  }

  public reset() {
    if (this.gl) {
      for (const item of this.pendingQueries) {
        try { this.gl.deleteQuery(item.query); } catch {}
      }
    }
    this.pendingQueries = [];
    this.activePasses.clear();
    this.times = {};
  }
}

export const gpuTimer = new GpuTimerManager();
