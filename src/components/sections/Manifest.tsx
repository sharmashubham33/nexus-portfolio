import { metrics, profile } from "../../data/profile";
import { useReveal } from "../useReveal";

const Brackets = (): React.JSX.Element => (
  <>
    <span className="panel__bracket tl" />
    <span className="panel__bracket tr" />
    <span className="panel__bracket bl" />
    <span className="panel__bracket br" />
  </>
);

export function Manifest() {
  const ref = useReveal<HTMLDivElement>();
  const photo = `${import.meta.env.BASE_URL}profile.jpg`;

  return (
    <section className="deck" id="manifest">
      <div className="deck__wrap reveal" ref={ref}>
        <div className="deck__head">
          <span className="eyebrow">01 · Operator Manifest</span>
          <h2>Reliability is a product. Toil is a bug.</h2>
          <p>Five years keeping production alive across three clouds — now deploying the infrastructure that AI itself runs on.</p>
        </div>

        <div className="manifest__grid">
          <div className="panel panel--hot idcard interactive">
            <Brackets />
            <div className="idcard__top">
              <img className="idcard__photo" src={photo} alt={profile.name} loading="lazy" />
              <div>
                <div className="idcard__name">{profile.name}</div>
                <div className="idcard__call">{profile.callsign}</div>
              </div>
            </div>
            <div className="idcard__rows">
              <div className="idrow"><span>ROLE</span><span>Sr. Engineer · DC Deployment</span></div>
              <div className="idrow"><span>BASE</span><span>{profile.location}</span></div>
              <div className="idrow"><span>COORD</span><span>{profile.coordinates}</span></div>
              <div className="idrow"><span>UPTIME</span><span>5+ yrs in production</span></div>
              <div className="idrow"><span>STATUS</span><span style={{ color: "var(--green)" }}>● ON-CALL READY</span></div>
            </div>
          </div>

          <div className="manifest__body">
            <div className="panel panel--hot manifest__summary interactive">
              <Brackets />
              <p>{profile.summary}</p>
            </div>
            <div className="metrics">
              {metrics.map((m) => (
                <div className="metric" key={m.label}>
                  <div className="metric__val">{m.value}</div>
                  <div className="metric__label">{m.label}</div>
                  <div className="metric__detail">{m.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
