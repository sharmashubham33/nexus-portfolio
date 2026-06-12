import { logLines } from "../data/profile";

/** Ambient telemetry marquee pinned to the bottom of the viewport. */
export function Ticker() {
  const items = [...logLines, ...logLines];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {items.map((line, i) => (
          <span key={i}>
            <b>›</b> {line}
          </span>
        ))}
      </div>
    </div>
  );
}
