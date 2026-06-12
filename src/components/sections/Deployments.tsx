import { deployments } from "../../data/profile";
import { useReveal } from "../useReveal";

export function Deployments() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className="deck" id="deployments">
      <div className="deck__wrap reveal" ref={ref}>
        <div className="deck__head">
          <span className="eyebrow">02 · Deploy History</span>
          <h2>The trajectory, by release.</h2>
          <p>Every role a version. Hover the glowing waypoints in space to scrub through the flight path.</p>
        </div>

        <div className="timeline">
          {deployments.map((d) => {
            const live = d.status.includes("LIVE");
            return (
              <article className="panel panel--hot deploy interactive" key={d.version}>
                <span className="panel__bracket tl" />
                <span className="panel__bracket br" />
                <div className="deploy__meta">
                  <div className="deploy__ver">{d.version}</div>
                  <div className={`deploy__status ${live ? "live" : ""}`}>{d.status}</div>
                  <div className="deploy__period">{d.period}</div>
                </div>
                <div>
                  <h3 className="deploy__title">{d.title}</h3>
                  <div className="deploy__org">{d.organization} · {d.location}</div>
                  <p className="deploy__summary">{d.summary}</p>
                  <ul className="deploy__list">
                    {d.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                  <div className="chips">
                    {d.technologies.map((t) => (
                      <span className="chip" key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
