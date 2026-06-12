import { services } from "../../data/profile";
import { useReveal } from "../useReveal";

export function Services() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className="deck" id="services">
      <div className="deck__wrap reveal" ref={ref}>
        <div className="deck__head">
          <span className="eyebrow">04 · Live Systems</span>
          <h2>Flagship builds, running in prod.</h2>
          <p>Signature platforms I architected — modeled here as always-on services with live pipelines.</p>
        </div>

        <div className="svc-grid">
          {services.map((svc) => (
            <article className="panel panel--hot svc interactive" key={svc.id}>
              <span className="panel__bracket tl" />
              <span className="panel__bracket br" />
              <div className="svc__top">
                <span className="svc__code">{svc.codename}</span>
                <span className="svc__status"><span className="dot" />{svc.status}</span>
              </div>
              <h3 className="svc__name">{svc.name}</h3>
              <div className="svc__pipe">
                {svc.pipeline.map((step, i) => (
                  <span key={step} style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                    <span className="step">{step}</span>
                    {i < svc.pipeline.length - 1 && <span className="arrow">›</span>}
                  </span>
                ))}
              </div>
              <p className="svc__desc">{svc.description}</p>
              <ul className="svc__list">
                {svc.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
              <div className="chips">
                {svc.technologies.map((t) => (
                  <span className="chip" key={t}>{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
