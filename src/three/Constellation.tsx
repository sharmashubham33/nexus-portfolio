import { useMemo, useRef, useState } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { AdditiveBlending, BackSide, BufferGeometry, Float32BufferAttribute, type Group, Vector3 } from "three";
import { cluster } from "../data/profile";
import { scrollState, prefersReducedMotion } from "../store/scroll";

const PALETTE = ["#34e7ff", "#b46bff", "#ff4fd8", "#5dff9f", "#ffd166", "#4ab3ff", "#ff8a4a", "#7af9ff", "#c98bff", "#ff6ad5"];

const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));

/** Interactive skill constellation — a draggable neural net feeding the core. */
export function Constellation() {
  const group = useRef<Group>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  const { nodes, lineGeo } = useMemo(() => {
    const R = 5.6;
    const n = cluster.length;
    const built = cluster.map((ns, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const ringR = Math.sqrt(Math.max(0, 1 - y * y));
      const phi = i * Math.PI * (3 - Math.sqrt(5));
      const pos = new Vector3(Math.cos(phi) * ringR, y, Math.sin(phi) * ringR).multiplyScalar(R);
      return { pos, ns, color: PALETTE[i % PALETTE.length], size: 0.2 + ns.pods.length * 0.02 };
    });

    const verts: number[] = [];
    built.forEach((node) => {
      verts.push(node.pos.x, node.pos.y, node.pos.z, 0, 0, 0); // to core
      const nearest = built
        .map((o, j) => ({ j, dist: node.pos.distanceTo(o.pos) }))
        .filter((o) => o.dist > 0.001)
        .sort((a, b) => a.dist - b.dist)
        .slice(0, 2);
      nearest.forEach(({ j }) => {
        verts.push(node.pos.x, node.pos.y, node.pos.z, built[j].pos.x, built[j].pos.y, built[j].pos.z);
      });
    });
    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute(verts, 3));
    return { nodes: built, lineGeo: geo };
  }, []);

  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const vel = useRef({ x: 0, y: 0 });

  const onDown = (e: ThreeEvent<PointerEvent>): void => {
    dragging.current = true;
    last.current = { x: e.clientX, y: e.clientY };
    (e.target as Element)?.setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: ThreeEvent<PointerEvent>): void => {
    if (!dragging.current) return;
    vel.current.y = (e.clientX - last.current.x) * 0.005;
    vel.current.x = (e.clientY - last.current.y) * 0.005;
    target.current.y += vel.current.y;
    target.current.x = clamp(target.current.x + vel.current.x, -0.85, 0.85);
    last.current = { x: e.clientX, y: e.clientY };
  };
  const onUp = (e: ThreeEvent<PointerEvent>): void => {
    dragging.current = false;
    (e.target as Element)?.releasePointerCapture?.(e.pointerId);
  };

  useFrame((_, delta) => {
    if (!group.current) return;
    const d = Math.min(0.1, delta);
    if (!dragging.current) {
      if (!prefersReducedMotion) target.current.y += d * 0.045;
      target.current.y += vel.current.y;
      target.current.x = clamp(target.current.x + vel.current.x, -0.85, 0.85);
      vel.current.x *= 0.92;
      vel.current.y *= 0.92;
    }
    const px = scrollState.mouseX * 0.1;
    const py = scrollState.mouseY * 0.1;
    group.current.rotation.y += (target.current.y + px - group.current.rotation.y) * Math.min(1, d * 4);
    group.current.rotation.x += (target.current.x + py - group.current.rotation.x) * Math.min(1, d * 4);
  });

  return (
    <group ref={group}>
      {/* invisible back-faced drag catcher: nodes in front still receive hover events */}
      <mesh onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerOut={onUp}>
        <sphereGeometry args={[9, 16, 16]} />
        <meshBasicMaterial transparent opacity={0} side={BackSide} depthWrite={false} />
      </mesh>

      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color="#3a6cff" transparent opacity={0.16} blending={AdditiveBlending} depthWrite={false} />
      </lineSegments>

      {nodes.map((node, i) => (
        <group key={node.ns.name} position={node.pos}>
          <mesh
            onPointerOver={(e) => {
              e.stopPropagation();
              setHovered(i);
            }}
            onPointerOut={() => setHovered(null)}
          >
            <sphereGeometry args={[node.size, 24, 24]} />
            <meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={hovered === i ? 2.8 : 1.5} roughness={0.3} />
          </mesh>
          <mesh scale={hovered === i ? 2.3 : 1.8}>
            <sphereGeometry args={[node.size, 16, 16]} />
            <meshBasicMaterial color={node.color} transparent opacity={0.12} blending={AdditiveBlending} depthWrite={false} />
          </mesh>
          {hovered === i && (
            <Html center distanceFactor={11} style={{ pointerEvents: "none" }} zIndexRange={[40, 0]}>
              <div className="node-label">
                <strong style={{ color: node.color }}>{node.ns.label}</strong>
                <span>{node.ns.pods.slice(0, 6).join(" · ")}</span>
              </div>
            </Html>
          )}
        </group>
      ))}
    </group>
  );
}
