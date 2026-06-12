import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, Color, type Points as ThreePoints } from "three";
import { attestations } from "../data/profile";
import { prefersReducedMotion } from "../store/scroll";

const ISSUER_COLOR: Record<string, string> = {
  Microsoft: "#4ab3ff",
  AWS: "#ffb24a",
  Google: "#5dff9f",
  IBM: "#b46bff",
  Meta: "#4a90ff",
  WES: "#ff4fd8",
};

/** 31 credentials orbiting as a tilted ring of glowing shards. */
export function CertSwarm() {
  const ref = useRef<ThreePoints>(null);

  const { positions, colors } = useMemo(() => {
    const n = attestations.length;
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    attestations.forEach((a, i) => {
      const angle = (i / n) * Math.PI * 2;
      const radius = 10.6 + (i % 3) * 0.8;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = Math.sin(angle * 3) * 1.7 + Math.cos(angle * 2) * 0.8;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
      const c = new Color(ISSUER_COLOR[a.issuer] ?? "#34e7ff");
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    });
    return { positions: pos, colors: col };
  }, []);

  useFrame((_, delta) => {
    if (ref.current && !prefersReducedMotion) {
      ref.current.rotation.y += delta * 0.03;
    }
  });

  return (
    <points ref={ref} rotation={[0.35, 0, 0.15]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.55} sizeAttenuation vertexColors transparent opacity={0.95} depthWrite={false} blending={AdditiveBlending} />
    </points>
  );
}
