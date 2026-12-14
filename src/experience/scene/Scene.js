"use client";

import Atmosphere from "./Atmosphere";
import CameraRig from "./CameraRig";
import HeroMark from "./HeroMark";
import InfoField from "./InfoField";
import MorphCore from "./MorphCore";

export default function Scene() {
  return (
    <>
      <Atmosphere />
      <InfoField />
      <CameraRig />
      <HeroMark />
      <MorphCore />
    </>
  );
}
