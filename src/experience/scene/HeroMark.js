"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RANGES } from "../content";
import { remap, sectionAlpha } from "../math";
import { scrollState } from "../scrollState";
import ModevLogo3D from "./ModevLogo3D";

export default function HeroMark() {
  const group = useRef();

  useFrame((state) => {
    const site = scrollState.variant === "site";
    const heroP = site ? scrollState.site.hero : scrollState.progress;
    const alpha = site
      ? 1 - remap(heroP, 0.62, 0.98)
      : sectionAlpha(scrollState.progress, 0, RANGES.hero.end, 0, 0.04);
    const dissolve = site
      ? remap(heroP, 0.72, 1)
      : remap(scrollState.progress, RANGES.hero.end - 0.05, RANGES.hero.end);
    const t = state.clock.elapsedTime;
    const mobile = scrollState.width < 768;
    if (!group.current) return;

    const visible = alpha > 0.02;
    group.current.visible = visible;
    if (!visible) return;

    const side = site && !mobile ? 0.95 : 0;
    group.current.scale.setScalar((1 - dissolve * 0.88) * (mobile ? 0.62 : 0.82));
    group.current.position.set(side, 0.42 + Math.sin(t * 0.5) * 0.022, 0);
    group.current.rotation.x = 0.1;
    group.current.rotation.y = Math.sin(t * 0.12) * 0.1 + (site ? 0.12 : 0);
  });

  return (
    <group ref={group}>
      <spotLight position={[3.2, 3.6, 5.4]} angle={0.42} penumbra={0.9} intensity={10} color="#eef6f2" />
      <spotLight position={[-3.6, 1.6, 3.8]} angle={0.55} penumbra={0.95} intensity={5.5} color="#3ecf8e" />
      <pointLight position={[0.4, -0.8, 2.8]} intensity={2.4} color="#1a5c45" distance={8} />
      <ModevLogo3D />
    </group>
  );
}
