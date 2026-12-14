"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import * as THREE from "three";
import Scene from "./scene/Scene";

export default function CanvasRoot({ onReady }) {
  return (
    <div className="canvas-wrap">
      <Canvas
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        camera={{ fov: 42, near: 0.1, far: 80, position: [0, 0.2, 7.2] }}
        onCreated={({ gl }) => {
          gl.setClearColor("#070807", 1);
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.2;
          onReady?.();
        }}
      >
        <Suspense fallback={null}>
          <Scene />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
