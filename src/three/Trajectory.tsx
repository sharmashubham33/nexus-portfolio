import { useMemo, useRef, useState } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import { AdditiveBlending, CatmullRomCurve3, type Group, Vector3 } from "three";
import { deployments } from "../data/profile";
import { prefersReducedMotion } from "../store/scroll";

const WAYPOINTS: [number, number, number][] = [
  [7.6, -1.5, 2.2],
  [4.4, 1.9, -5],
  [-3, -2.3, -6.6],
  [-7.6, 1.3, 1.4],
];

/** The experience trajectory — a flight path with clickable mission waypoints. */
export function Trajectory() {
  const group = useRef<Group>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  const points = useMemo(() => {
    const curve = new CatmullRomCurve3(
      WAYPOINTS.map((p) => new Vector3(...p)),
      false,
      "catmullrom",
      0.5,
    );
    return curve.getPoints(140);
  }, []);

  useFrame((state) => {
    if (group.current && !prefersReducedMotion) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.05) * 0.14;
    }
  });

  const goToExperience = (): void => {
    document.getElementById("deployments")?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <group ref={group}>
      <Line points={points} color="#34e7ff" lineWidth={1.3} transparent opacity={0.5} />
      {WAYPOINTS.map((p, i) => {
        const dep = deployments[i];
        const live = dep.status.includes("LIVE");
        const color = live ? "#5dff9f" : "#b46bff";
        return (
          <group key={dep.version} position={p}>
            <mesh
              onPointerOver={(e: ThreeEvent<PointerEvent>) => {
                e.stopPropagation();
                setHovered(i);
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                setHovered(null);
                document.body.style.cursor = "";
              }}
              onClick={(e: ThreeEvent<MouseEvent>) => {
                e.stopPropagation();
                goToExperience();
              }}
            >
              <sphereGeometry args={[hovered === i ? 0.42 : 0.3, 24, 24]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.1} roughness={0.25} />
            </mesh>
            <mesh scale={2.1}>
              <sphereGeometry args={[0.3, 16, 16]} />
              <meshBasicMaterial color={color} transparent opacity={0.12} blending={AdditiveBlending} depthWrite={false} />
            </mesh>
            {hovered === i && (
              <Html center distanceFactor={13} style={{ pointerEvents: "none" }} zIndexRange={[40, 0]}>
                <div className="node-label">
                  <strong style={{ color }}>{dep.organization}</strong>
                  <span>{dep.period}</span>
                </div>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}
