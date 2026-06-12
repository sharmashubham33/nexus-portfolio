/* ============================================================
   Module-level scroll + pointer store.
   Read inside useFrame WITHOUT triggering React re-renders.
   A tiny subscription channel powers the nav highlight only.
   ============================================================ */

export const prefersReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export interface ScrollState {
  /** raw page scroll 0..1 (target) */
  progress: number;
  /** camera-smoothed scroll 0..1 (written by CameraRig) */
  smooth: number;
  /** per-frame change in smooth progress (drives core energy) */
  velocity: number;
  /** normalized pointer -1..1 */
  mouseX: number;
  mouseY: number;
  /** active section index */
  section: number;
  sectionCount: number;
}

export const scrollState: ScrollState = {
  progress: 0,
  smooth: 0,
  velocity: 0,
  mouseX: 0,
  mouseY: 0,
  section: 0,
  sectionCount: 7,
};

type Listener = (section: number) => void;
const listeners = new Set<Listener>();

export function setSection(next: number): void {
  if (next !== scrollState.section) {
    scrollState.section = next;
    listeners.forEach((l) => l(next));
  }
}

export function subscribeSection(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

let initialized = false;

/** Attach global scroll + pointer listeners exactly once. */
export function initInputTracking(): () => void {
  if (initialized) return () => {};
  initialized = true;

  const onScroll = (): void => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrollState.progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  };

  const onPointer = (e: PointerEvent): void => {
    scrollState.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    scrollState.mouseY = (e.clientY / window.innerHeight) * 2 - 1;
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  window.addEventListener("pointermove", onPointer, { passive: true });
  onScroll();

  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    window.removeEventListener("pointermove", onPointer);
    initialized = false;
  };
}
