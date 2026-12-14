"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Grid, Stars } from "@react-three/drei";
import * as THREE from "three";
import { scrollState } from "../scrollState";
import { theme } from "./theme";

const dummy = new THREE.Object3D();

function Dust({ count = 120 }) {
  const mesh = useRef();
  const data = useMemo(() => {
    const positions = [];
    for (let i = 0; i < count; i++) {
      positions.push([(Math.random() - 0.5) * 26, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 20]);
    }
    return positions;
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime;
    data.forEach((pos, i) => {
      dummy.position.set(pos[0], ((pos[1] + t * 0.04 + 7) % 14) - 7, pos[2]);
      dummy.scale.setScalar(0.012);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color={theme.mist} transparent opacity={0.12} />
    </instancedMesh>
  );
}

export default function Atmosphere() {
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;

  return (
    <>
      <color attach="background" args={["#070807"]} />
      <fog attach="fog" args={["#070807", 12, 28]} />
      <ambientLight intensity={0.28} color="#f3f5f2" />
      <directionalLight position={[4, 6, 5]} intensity={1.35} color="#f6f7f4" />
      <directionalLight position={[-5, 1, 2]} intensity={0.28} color={theme.accentSoft} />
      <Environment preset="studio" environmentIntensity={0.72} />
      <Stars radius={50} depth={28} count={mobile ? 280 : 650} factor={2} saturation={0} fade speed={0.15} />
      <Dust count={mobile ? 28 : 60} />
      <Grid
        position={[0, -2.4, 0]}
        args={[20, 20]}
        cellSize={0.7}
        cellThickness={0.4}
        cellColor="#141816"
        sectionSize={3.5}
        sectionThickness={0.7}
        sectionColor="#1c2420"
        fadeDistance={20}
        fadeStrength={1.8}
        infiniteGrid
      />
    </>
  );
}
