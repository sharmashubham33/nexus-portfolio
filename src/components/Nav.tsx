import { useEffect, useState } from "react";
import { navSections, profile } from "../data/profile";
import { prefersReducedMotion, scrollState, subscribeSection } from "../store/scroll";

function useActiveSection(): number {
  const [section, setSection] = useState(scrollState.section);
  useEffect(() => subscribeSection(setSection), []);
  return section;
}

const scrollTo = (id: string): void => {
  document.getElementById(id)?.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
};

export function Nav() {
  const active = useActiveSection();
  const region = profile.location.split(",")[1]?.trim() ?? "ON";

  return (
    <>
      <header className="topbar">
        <button className="wordmark" onClick={() => scrollTo("hero")} aria-label="Back to top">
          <span className="pip" />
          {profile.callsign}
        </button>
        <div className="status">
          <span className="dot" />
          SYSTEMS NOMINAL · {region}
        </div>
      </header>

      <nav className="sidenav" aria-label="Section navigation">
        {navSections.map((s, i) => (
          <button
            key={s.id}
            className={active === i ? "active" : ""}
            onClick={() => scrollTo(s.id)}
            aria-current={active === i ? "true" : undefined}
          >
            <span className="label">
              {s.index} · {s.label}
            </span>
            <span className="tick" />
          </button>
        ))}
      </nav>
    </>
  );
}
