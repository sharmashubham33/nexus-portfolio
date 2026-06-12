import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Vector3 } from "three";
import { scrollState, prefersReducedMotion } from "../store/scroll";

/** Orbital camera vantage points — one per section (00..06). */
const KEYS: { pos: [number, number, number]; look: [number, number, number] }[] = [
  { pos: [0, 1.5, 16], look: [0, 0, 0] }, // 00 hero
  { pos: [9, 3, 12], look: [0, 0.4, 0] }, // 01 manifest
  { pos: [-11, 2, 10], look: [-1.2, 0, -1] }, // 02 deployments / trajectory
  { pos: [0, 6.5, 14], look: [0, 0, 0] }, // 03 cluster / constellation
  { pos: [12, -3, 10], look: [1, 0, -0.5] }, // 04 services
  { pos: [-6, -2, 19], look: [0, 0, 0] }, // 05 attestations / cert swarm
  { pos: [0, 0, 10.5], look: [0, 0, 0] }, // 06 uplink
];

const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

export function CameraRig(): null {
  const pos = useRef(new Vector3(KEYS[0].pos[0], KEYS[0].pos[1], KEYS[0].pos[2]));
  const look = useRef(new Vector3(0, 0, 0));
  const tmpPos = useRef(new Vector3());
  const tmpLook = useRef(new Vector3());
  const prev = useRef(0);

  useFrame((state, delta) => {
    const d = Math.min(0.1, delta);

    // smooth the raw scroll progress here; the rest of the scene reads scrollState.smooth
    scrollState.smooth += (scrollState.progress - scrollState.smooth) * Math.min(1, d * 3.4);
    scrollState.velocity = scrollState.smooth - prev.current;
    prev.current = scrollState.smooth;

    const p = scrollState.smooth * (KEYS.length - 1);
    const i = Math.max(0, Math.min(KEYS.length - 2, Math.floor(p)));
    const f = p - i;
    const a = KEYS[i];
    const b = KEYS[i + 1];

    tmpPos.current.set(
      lerp(a.pos[0], b.pos[0], f),
      lerp(a.pos[1], b.pos[1], f),
      lerp(a.pos[2], b.pos[2], f),
    );
    tmpLook.current.set(
      lerp(a.look[0], b.look[0], f),
      lerp(a.look[1], b.look[1], f),
      lerp(a.look[2], b.look[2], f),
    );

    if (!prefersReducedMotion) {
      const t = state.clock.elapsedTime;
      tmpPos.current.x += Math.sin(t * 0.16) * 0.6 + scrollState.mouseX * 1.8;
      tmpPos.current.y += Math.cos(t * 0.21) * 0.45 - scrollState.mouseY * 1.3;
    }

    pos.current.lerp(tmpPos.current, Math.min(1, d * 2.6));
    look.current.lerp(tmpLook.current, Math.min(1, d * 2.6));
    state.camera.position.copy(pos.current);
    state.camera.lookAt(look.current);
  });

  return null;
}
