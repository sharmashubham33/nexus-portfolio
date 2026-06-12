import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Mesh, MeshStandardMaterial, PointLight } from "three";
import { scrollState, prefersReducedMotion } from "../store/scroll";

/** The Nexus Core — a pulsing AI-accelerator heart at the centre of the cosmos. */
export function Core() {
  const inner = useRef<Mesh>(null);
  const wire = useRef<Mesh>(null);
  const ring1 = useRef<Mesh>(null);
  const ring2 = useRef<Mesh>(null);
  const ring3 = useRef<Mesh>(null);
  const light = useRef<PointLight>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const energy = 1 + Math.min(0.8, Math.abs(scrollState.velocity) * 55);

    if (inner.current) {
      const s = 1 + Math.sin(t * 1.7) * 0.04 * energy;
      inner.current.scale.setScalar(s);
      const mat = inner.current.material as MeshStandardMaterial;
      mat.emissiveIntensity = 1.5 * energy;
    }
    if (light.current) {
      light.current.intensity = 30 * energy;
    }

    if (!prefersReducedMotion) {
      if (wire.current) {
        wire.current.rotation.y += delta * 0.16;
        wire.current.rotation.x += delta * 0.06;
      }
      if (ring1.current) ring1.current.rotation.z += delta * 0.32;
      if (ring2.current) ring2.current.rotation.x += delta * 0.24;
      if (ring3.current) ring3.current.rotation.y += delta * 0.18;
    }
  });

  return (
    <group>
      <pointLight ref={light} color="#34e7ff" intensity={30} distance={26} decay={1.6} />

      <mesh ref={inner}>
        <icosahedronGeometry args={[1.05, 5]} />
        <meshStandardMaterial color="#091a33" emissive="#34e7ff" emissiveIntensity={1.5} roughness={0.18} metalness={0.7} />
      </mesh>

      <mesh ref={wire}>
        <icosahedronGeometry args={[1.7, 1]} />
        <meshBasicMaterial color="#7af3ff" wireframe transparent opacity={0.32} />
      </mesh>

      <mesh ref={ring1} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.6, 0.018, 16, 140]} />
        <meshBasicMaterial color="#b46bff" transparent opacity={0.55} />
      </mesh>
      <mesh ref={ring2} rotation={[0, 0, Math.PI / 3]}>
        <torusGeometry args={[3.2, 0.014, 16, 140]} />
        <meshBasicMaterial color="#34e7ff" transparent opacity={0.4} />
      </mesh>
      <mesh ref={ring3} rotation={[Math.PI / 4, Math.PI / 5, 0]}>
        <torusGeometry args={[3.9, 0.01, 16, 140]} />
        <meshBasicMaterial color="#ff4fd8" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}
