"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import AsciiField from "./scene/AsciiField";
import { stage } from "./stage";

function CameraDrift() {
  useFrame((state, delta) => {
    const k = 1 - Math.exp(-2.5 * Math.min(delta, 0.05));
    const px = stage.reduced ? 0 : state.pointer.x;
    const py = stage.reduced ? 0 : state.pointer.y;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, px * 0.35, k);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, py * 0.2, k);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function SiteCanvas() {
  return (
    <div className="m-canvas" aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        camera={{ fov: 35, near: 0.1, far: 60, position: [0, 0, 8] }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <CameraDrift />
        <AsciiField />
      </Canvas>
    </div>
  );
}
