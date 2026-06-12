import { cluster } from "../../data/profile";
import { useReveal } from "../useReveal";

export function Cluster() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className="deck" id="cluster">
      <div className="deck__wrap reveal" ref={ref}>
        <div className="deck__head">
          <span className="eyebrow">03 · Skill Constellation</span>
          <h2>A neural net of everything I run.</h2>
          <p>Each glowing node is a domain wired into the core. Grab the constellation in open space and spin it.</p>
        </div>

        <div className="cluster__hint interactive">✦ drag the cosmos to rotate the constellation · hover a node for details</div>

        <div className="ns-grid">
          {cluster.map((ns) => (
            <div className="panel panel--hot ns interactive" key={ns.name}>
              <span className="panel__bracket tl" />
              <span className="panel__bracket br" />
              <div className="ns__head">
                <span className="ns__name">{ns.label}</span>
                <span className="ns__tag">{ns.name}</span>
              </div>
              <div className="chips">
                {ns.pods.map((pod) => (
                  <span className="chip chip--ghost" key={pod}>{pod}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
