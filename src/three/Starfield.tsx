import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, type Points as ThreePoints } from "three";
import { prefersReducedMotion } from "../store/scroll";

function shell(count: number, radius: number, spread: number): Float32Array {
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = radius + Math.random() * spread;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    arr[i * 3 + 2] = r * Math.cos(phi);
  }
  return arr;
}

/** Two drifting starfield shells for parallax depth. */
export function Starfield() {
  const far = useRef<ThreePoints>(null);
  const near = useRef<ThreePoints>(null);
  const farPos = useMemo(() => shell(3600, 42, 42), []);
  const nearPos = useMemo(() => shell(950, 17, 13), []);

  useFrame((_, delta) => {
    if (prefersReducedMotion) return;
    if (far.current) far.current.rotation.y += delta * 0.005;
    if (near.current) {
      near.current.rotation.y -= delta * 0.013;
      near.current.rotation.x += delta * 0.004;
    }
  });

  return (
    <group>
      <points ref={far}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[farPos, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.12} color="#a8e2ff" sizeAttenuation transparent opacity={0.75} depthWrite={false} blending={AdditiveBlending} />
      </points>
      <points ref={near}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nearPos, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.07} color="#cbb8ff" sizeAttenuation transparent opacity={0.6} depthWrite={false} blending={AdditiveBlending} />
      </points>
    </group>
  );
}
