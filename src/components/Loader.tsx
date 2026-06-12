import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../store/scroll";

/** Branded intro overlay that fades after the cosmos warms up. */
export function Loader() {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setPct(100);
      setDone(true);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 1300;
    const tick = (now: number): void => {
      const t = Math.min(1, (now - start) / duration);
      setPct(Math.round(t * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setDone(true), 280);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className={`loader ${done ? "done" : ""}`} aria-hidden={done}>
      <div className="loader__inner">
        <div className="loader__mark">NEXUS</div>
        <div className="loader__sub">ESTABLISHING UPLINK · {pct}%</div>
        <div className="loader__bar">
          <div className="loader__fill" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}
