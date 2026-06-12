import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { Color, Fog } from "three";
import { CameraRig } from "./CameraRig";
import { Core } from "./Core";
import { Starfield } from "./Starfield";
import { Constellation } from "./Constellation";
import { Trajectory } from "./Trajectory";
import { CertSwarm } from "./CertSwarm";
import { Effects } from "./Effects";
import { prefersReducedMotion } from "../store/scroll";

/** The living cosmos: one fixed full-screen canvas behind the entire HUD. */
export function Background3D() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 1.5, 16], fov: 55, near: 0.1, far: 220 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onCreated={({ scene }) => {
        scene.background = new Color("#03030c");
        scene.fog = new Fog("#03030c", 20, 78);
      }}
    >
      <ambientLight intensity={0.55} />
      <pointLight position={[12, 10, 8]} intensity={45} color="#b46bff" distance={60} decay={1.4} />
      <pointLight position={[-12, -8, -6]} intensity={30} color="#34e7ff" distance={60} decay={1.4} />

      <CameraRig />

      <Suspense fallback={null}>
        <Starfield />
        <Core />
        <Constellation />
        <Trajectory />
        <CertSwarm />
        {!prefersReducedMotion && (
          <Sparkles count={70} scale={22} size={3} speed={0.3} color="#7af9ff" opacity={0.55} />
        )}
      </Suspense>

      <Effects />
    </Canvas>
  );
}
