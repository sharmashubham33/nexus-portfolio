import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../store/scroll";

/** A glowing dual-ring cursor that swells over interactive elements. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let rx = 0;
    let ry = 0;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let raf = 0;

    const move = (e: PointerEvent): void => {
      mx = e.clientX;
      my = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${mx - 3.5}px, ${my - 3.5}px)`;
      const t = e.target as HTMLElement | null;
      const hot = !!t?.closest("a, button, .interactive, [data-hot]");
      ring.current?.classList.toggle("hot", hot);
    };

    const loop = (): void => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate(${rx - 17}px, ${ry - 17}px)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </>
  );
}
