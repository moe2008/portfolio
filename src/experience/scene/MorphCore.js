"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { scrollState } from "../scrollState";
import { Envelope, GalleryFrame, MeltBead, PriceSeal, ProcessNode, StackLayers } from "./StageIcons";
import { beadWeight, iconWeight, sampleMorph } from "./morphForms";

function applyWeight(ref, weight) {
  if (!ref.current) return;
  const visible = weight > 0.025;
  ref.current.visible = visible;
  if (!visible) return;
  ref.current.scale.setScalar(weight);
}

export default function MorphCore() {
  const icons = useRef();
  const bead = useRef();
  const process = useRef();
  const gallery = useRef();
  const stack = useRef();
  const seal = useRef();
  const mail = useRef();

  useFrame((state) => {
    const { a, b, t } = sampleMorph(scrollState.progress);
    const clock = state.clock.elapsedTime;
    const mobile = scrollState.width < 768;
    const mix = scrollState.reducedMotion ? (t > 0.5 ? 1 : 0) : t;
    const shift = a >= 1 || b >= 1 ? (a === 0 ? mix : 1) : 0;

    if (icons.current) {
      icons.current.position.x = shift * (mobile ? 0.1 : 1.2);
      icons.current.position.y = 0.18 + Math.sin(clock * 0.4) * 0.02;
      icons.current.rotation.x = 0.08;
      icons.current.rotation.y = Math.sin(clock * 0.18) * 0.22 + mix * (1 - mix) * 0.8;
    }

    applyWeight(bead, beadWeight(a, b, mix));
    applyWeight(process, iconWeight(1, a, b, mix));
    applyWeight(gallery, iconWeight(2, a, b, mix));
    applyWeight(stack, iconWeight(3, a, b, mix));
    applyWeight(seal, iconWeight(4, a, b, mix));
    applyWeight(mail, iconWeight(5, a, b, mix));
  });

  return (
    <group ref={icons}>
      <spotLight position={[2.8, 3.2, 4.6]} angle={0.5} penumbra={0.85} intensity={4.2} color="#e8f6ef" />
      <group ref={bead} visible={false}>
        <MeltBead />
      </group>
      <group ref={process} visible={false}>
        <ProcessNode />
      </group>
      <group ref={gallery} visible={false}>
        <GalleryFrame />
      </group>
      <group ref={stack} visible={false}>
        <StackLayers />
      </group>
      <group ref={seal} visible={false}>
        <PriceSeal />
      </group>
      <group ref={mail} visible={false}>
        <Envelope />
      </group>
    </group>
  );
}
