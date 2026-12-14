"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { RANGES } from "../content";
import { clamp, damp, inverseLerp, lerp } from "../math";
import { scrollState } from "../scrollState";

const KEYS = [
  { p: 0, pos: [0, 0.22, 7.9], look: [0, 0.32, 0] },
  { p: 0.06, pos: [0.08, 0.24, 7.45], look: [0, 0.2, 0] },
  { p: RANGES.process.start, pos: [0.25, 0.16, 7.4], look: [0.7, 0.12, 0] },
  { p: (RANGES.process.start + RANGES.process.end) / 2, pos: [0.15, 0.14, 7.25], look: [0.85, 0.1, 0] },
  { p: RANGES.projects.start, pos: [0.1, 0.16, 7.55], look: [0.8, 0.08, 0] },
  { p: (RANGES.projects.start + RANGES.projects.end) / 2, pos: [0.18, 0.14, 7.7], look: [0.85, 0.06, 0] },
  { p: RANGES.skills.start, pos: [0, 0.45, 9.2], look: [0, 0.2, 0] },
  { p: RANGES.pricing.start, pos: [0.1, 0.28, 8.4], look: [0, 0.12, 0] },
  { p: RANGES.contact.start, pos: [0, 0.08, 7.0], look: [0, 0.04, 0] },
  { p: 1, pos: [0, 0.02, 6.5], look: [0, 0, 0] },
];

function samplePath(progress) {
  const p = clamp(progress);
  let i = 0;
  while (i < KEYS.length - 2 && p > KEYS[i + 1].p) i += 1;
  const a = KEYS[i];
  const b = KEYS[i + 1];
  const t = inverseLerp(a.p, b.p, p);
  return {
    pos: [
      lerp(a.pos[0], b.pos[0], t),
      lerp(a.pos[1], b.pos[1], t),
      lerp(a.pos[2], b.pos[2], t),
    ],
    look: [
      lerp(a.look[0], b.look[0], t),
      lerp(a.look[1], b.look[1], t),
      lerp(a.look[2], b.look[2], t),
    ],
  };
}

export default function CameraRig() {
  const look = useRef(new THREE.Vector3(0, 0.08, 0));
  const target = useRef(new THREE.Vector3(0, 0.18, 7.1));

  useFrame((state, delta) => {
    const { pos, look: lookAt } = samplePath(scrollState.progress);
    const mobile = scrollState.width < 768;
    const reduced = scrollState.reducedMotion;
    const parallax = reduced ? 0 : mobile ? 0.12 : 0.32;
    const zExtra = mobile ? 1.35 : 0;

    target.current.set(
      pos[0] + scrollState.mouseX * parallax,
      pos[1] - scrollState.mouseY * parallax * 0.45,
      pos[2] + zExtra
    );

    const lambda = reduced ? 8 : 3.4;
    state.camera.position.x = damp(state.camera.position.x, target.current.x, lambda, delta);
    state.camera.position.y = damp(state.camera.position.y, target.current.y, lambda, delta);
    state.camera.position.z = damp(state.camera.position.z, target.current.z, lambda, delta);

    look.current.x = damp(look.current.x, lookAt[0], lambda, delta);
    look.current.y = damp(look.current.y, lookAt[1] + (mobile ? 0.15 : 0), lambda, delta);
    look.current.z = damp(look.current.z, lookAt[2], lambda, delta);
    state.camera.lookAt(look.current);
  });

  return null;
}
