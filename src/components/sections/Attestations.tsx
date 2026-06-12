import { useMemo, useState } from "react";
import { attestations } from "../../data/profile";
import { useReveal } from "../useReveal";

export function Attestations() {
  const ref = useReveal<HTMLDivElement>();
  const [filter, setFilter] = useState<string>("ALL");

  const issuers = useMemo(() => {
    const set = new Set(attestations.map((a) => a.issuer));
    return ["ALL", ...Array.from(set)];
  }, []);

  const visible = filter === "ALL" ? attestations : attestations.filter((a) => a.issuer === filter);

  return (
    <section className="deck" id="attestations">
      <div className="deck__wrap reveal" ref={ref}>
        <div className="deck__head">
          <span className="eyebrow">05 · Attestations</span>
          <h2>31 credentials, in orbit.</h2>
          <p>Azure, AWS, Google, IBM, Meta &amp; more — drifting overhead as a verified credential belt.</p>
        </div>

        <div className="cert__filter">
          {issuers.map((iss) => (
            <button
              key={iss}
              className={filter === iss ? "active" : ""}
              onClick={() => setFilter(iss)}
            >
              {iss}{iss !== "ALL" ? "" : ` · ${attestations.length}`}
            </button>
          ))}
        </div>

        <div className="cert-grid">
          {visible.map((cert) => (
            <a
              className="panel panel--hot cert interactive"
              key={cert.title}
              href={cert.link}
              target="_blank"
              rel="noreferrer"
            >
              <span className="panel__bracket tl" />
              <span className="panel__bracket br" />
              <span className="cert__badge">{cert.badge}</span>
              <span className={`cert__issuer ${cert.issuer.toLowerCase()}`}>{cert.issuer}</span>
              <span className="cert__title">{cert.title}</span>
              <span className="cert__date">{cert.date} ↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
