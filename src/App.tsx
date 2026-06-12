import { Component, useEffect, useRef, type ReactNode } from "react";
import { Background3D } from "./three/Background3D";
import { Nav } from "./components/Nav";
import { Loader } from "./components/Loader";
import { Cursor } from "./components/Cursor";
import { Ticker } from "./components/Ticker";
import { Hero } from "./components/sections/Hero";
import { Manifest } from "./components/sections/Manifest";
import { Deployments } from "./components/sections/Deployments";
import { Cluster } from "./components/sections/Cluster";
import { Services } from "./components/sections/Services";
import { Attestations } from "./components/sections/Attestations";
import { Uplink } from "./components/sections/Uplink";
import { navSections } from "./data/profile";
import { initInputTracking, setSection } from "./store/scroll";

/** If WebGL throws at any point, drop the canvas — the HUD stays fully readable. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }
  componentDidCatch(error: unknown): void {
    console.warn("[nexus] 3D scene disabled:", error);
  }
  render(): ReactNode {
    return this.state.failed ? null : this.props.children;
  }
}

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return (
      !!window.WebGLRenderingContext &&
      !!(canvas.getContext("webgl2") || canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function App() {
  const webgl = useRef(detectWebGL());

  useEffect(() => {
    const cleanupInput = initInputTracking();

    // Track which section sits over the viewport's mid-line (robust for tall sections).
    const elements = navSections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = navSections.findIndex((s) => s.id === entry.target.id);
            if (idx >= 0) setSection(idx);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    elements.forEach((el) => observer.observe(el));

    return () => {
      cleanupInput();
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {webgl.current && (
        <div className="scene-layer" aria-hidden="true">
          <SceneBoundary>
            <Background3D />
          </SceneBoundary>
        </div>
      )}
      <div className="veil" aria-hidden="true" />

      <Cursor />
      <Loader />
      <Nav />

      <main className="hud">
        <Hero />
        <Manifest />
        <Deployments />
        <Cluster />
        <Services />
        <Attestations />
        <Uplink />
      </main>

      <Ticker />
    </>
  );
}
