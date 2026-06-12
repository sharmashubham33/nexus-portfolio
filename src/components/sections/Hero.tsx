import { useEffect, useState } from "react";
import { profile } from "../../data/profile";
import { prefersReducedMotion } from "../../store/scroll";

const go = (id: string): void =>
  document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });

export function Hero() {
  const [text, setText] = useState(profile.roles[0]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    let wordIdx = 0;
    let charIdx = profile.roles[0].length;
    let dir: 1 | -1 = -1;
    let timer = 0;

    const tick = (): void => {
      charIdx += dir;
      const word = profile.roles[wordIdx];
      setText(word.slice(0, Math.max(0, charIdx)));
      if (charIdx <= 0) {
        dir = 1;
        wordIdx = (wordIdx + 1) % profile.roles.length;
        timer = window.setTimeout(tick, 130);
      } else if (charIdx >= word.length) {
        dir = -1;
        timer = window.setTimeout(tick, 1700);
      } else {
        timer = window.setTimeout(tick, dir === 1 ? 62 : 30);
      }
    };
    timer = window.setTimeout(tick, 1700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="deck hero" id="hero">
      <div className="deck__wrap hero__wrap">
        <span className="eyebrow">{profile.coordinates} · {profile.location.split(",")[0]}</span>
        <h1>
          SHUBHAM<br />SHARMA
        </h1>
        <div className="hero__role">
          {text}
          <span className="caret" />
        </div>
        <p className="hero__tag">{profile.tagline}</p>
        <div className="hero__cta">
          <button className="btn btn--primary" onClick={() => go("manifest")}>
            ↘ ENTER THE NEXUS
          </button>
          <a className="btn" href={profile.resumeUrl} target="_blank" rel="noreferrer">
            ⬇ RÉSUMÉ.pdf
          </a>
          <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
            ⌥ GITHUB
          </a>
        </div>
      </div>
      <div className="hero__scroll">
        <span>SCROLL TO FLY</span>
        <span className="line" />
      </div>
    </section>
  );
}
