import { profile } from "../../data/profile";
import { useReveal } from "../useReveal";

export function Uplink() {
  const ref = useReveal<HTMLDivElement>();
  const year = new Date().getFullYear();

  return (
    <section className="deck" id="uplink">
      <div className="deck__wrap reveal" ref={ref}>
        <div className="uplink">
          <span className="eyebrow" style={{ justifyContent: "center" }}>06 · Open Uplink</span>
          <h2>Let&apos;s build what AI runs on.</h2>
          <p>
            Open to staff / senior infrastructure, SRE, and AI-platform roles. The pager is quiet,
            the coffee is hot, and the channel is open.
          </p>

          <div className="uplink__links">
            <a className="btn btn--primary" href={`mailto:${profile.email}`}>✉ {profile.email}</a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">in · LINKEDIN</a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">⌥ GITHUB</a>
            <a className="btn" href={profile.resumeUrl} target="_blank" rel="noreferrer">⬇ RÉSUMÉ.pdf</a>
          </div>

          <div className="uplink__grid">
            <div className="panel uplink__cell interactive">
              <div className="k">DIRECT LINE</div>
              <div className="v">{profile.phone}</div>
            </div>
            <div className="panel uplink__cell interactive">
              <div className="k">LOCATION</div>
              <div className="v">{profile.location}</div>
            </div>
            <div className="panel uplink__cell interactive">
              <div className="k">WEBSITE</div>
              <div className="v">{profile.website.replace("https://", "")}</div>
            </div>
          </div>

          <div className="footer">
            © {year} {profile.name} · SHUBHAM // NEXUS · built with React · Three.js · R3F · drei · postprocessing
          </div>
        </div>
      </div>
    </section>
  );
}
