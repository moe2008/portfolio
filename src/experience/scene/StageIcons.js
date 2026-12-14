"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Text } from "@react-three/drei";
import { copy, RANGES } from "../content";
import { clamp, inverseLerp } from "../math";
import { scrollState } from "../scrollState";

function BrandMetal({ roughness = 0.22 }) {
  return (
    <meshPhysicalMaterial
      color="#2f9d78"
      metalness={0.92}
      roughness={roughness}
      clearcoat={0.28}
      clearcoatRoughness={0.32}
      reflectivity={1}
      envMapIntensity={1.85}
      emissive="#083226"
      emissiveIntensity={0.05}
    />
  );
}

const STEPS = ["LISTEN", "BUILD", "SHIP"];

export function ProcessNode() {
  const text = useRef();

  useFrame(() => {
    const local = inverseLerp(RANGES.process.start, RANGES.process.end, scrollState.progress);
    const next = STEPS[Math.min(2, Math.floor(clamp(local) * 3))];
    if (text.current && text.current.text !== next) text.current.text = next;
  });

  return (
    <group>
      <RoundedBox args={[2.15, 1.08, 0.24]} radius={0.16} smoothness={6}>
        <BrandMetal />
      </RoundedBox>
      <mesh position={[-1.16, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.075, 0.075, 0.18, 16]} />
        <BrandMetal roughness={0.14} />
      </mesh>
      <mesh position={[1.16, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.075, 0.075, 0.18, 16]} />
        <BrandMetal roughness={0.14} />
      </mesh>
      <mesh position={[0, 0.4, 0.13]}>
        <boxGeometry args={[1.55, 0.028, 0.02]} />
        <meshBasicMaterial color="#8fe8c4" />
      </mesh>
      <Text ref={text} position={[0, -0.04, 0.14]} fontSize={0.2} color="#eef8f3" letterSpacing={0.08} anchorX="center" anchorY="middle">
        LISTEN
      </Text>
    </group>
  );
}

export function GalleryFrame() {
  const title = useRef();
  const index = useRef();

  useFrame(() => {
    const local = inverseLerp(RANGES.projects.start, RANGES.projects.end, scrollState.progress);
    const n = copy.projects.items.length;
    const i = Math.min(n - 1, Math.floor(clamp(local) * n));
    const name = copy.projects.items[i].name;
    if (title.current && title.current.text !== name) title.current.text = name;
    if (index.current) index.current.text = `${String(i + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
  });

  return (
    <group>
      <RoundedBox args={[2.15, 1.55, 0.16]} radius={0.07} smoothness={5}>
        <BrandMetal roughness={0.26} />
      </RoundedBox>
      <mesh position={[0, 0.1, 0.09]}>
        <planeGeometry args={[1.78, 1.08]} />
        <meshPhysicalMaterial color="#0b100e" metalness={0.35} roughness={0.4} envMapIntensity={0.6} />
      </mesh>
      <mesh position={[-0.18, 0.16, 0.1]}>
        <boxGeometry args={[0.42, 0.42, 0.02]} />
        <meshBasicMaterial color="#2f9d78" />
      </mesh>
      <mesh position={[0.22, 0.28, 0.1]}>
        <boxGeometry args={[0.28, 0.28, 0.02]} />
        <meshBasicMaterial color="#1f6d54" />
      </mesh>
      <mesh position={[0.08, -0.08, 0.1]}>
        <boxGeometry args={[0.55, 0.18, 0.02]} />
        <meshBasicMaterial color="#3ecf8e" />
      </mesh>
      <Text ref={index} position={[0.78, 0.62, 0.1]} fontSize={0.075} color="#7dcfb0" anchorX="right" anchorY="middle">
        01 / 06
      </Text>
      <Text ref={title} position={[0, -0.58, 0.1]} fontSize={0.11} color="#d7f3e6" anchorX="center" anchorY="middle">
        {copy.projects.items[0].name}
      </Text>
    </group>
  );
}

export function StackLayers() {
  const layers = [
    { y: -0.32, z: 0.22, s: 1 },
    { y: 0.0, z: 0.0, s: 0.9 },
    { y: 0.32, z: -0.22, s: 0.8 },
  ];
  return (
    <group>
      {layers.map((layer, i) => (
        <RoundedBox
          key={i}
          args={[1.85 * layer.s, 0.2, 1.2 * layer.s]}
          radius={0.05}
          smoothness={4}
          position={[0, layer.y, layer.z]}
        >
          <BrandMetal roughness={0.2 + i * 0.05} />
        </RoundedBox>
      ))}
    </group>
  );
}

export function PriceSeal() {
  return (
    <group rotation={[0.42, 0, 0]}>
      <mesh>
        <cylinderGeometry args={[0.88, 0.88, 0.2, 48]} />
        <BrandMetal />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.88, 0.07, 14, 48]} />
        <BrandMetal roughness={0.14} />
      </mesh>
      <Text position={[0, 0.02, 0.12]} fontSize={0.48} color="#eef8f3" anchorX="center" anchorY="middle">
        €
      </Text>
    </group>
  );
}

export function Envelope() {
  return (
    <group>
      <RoundedBox args={[1.9, 1.22, 0.1]} radius={0.05} smoothness={4}>
        <BrandMetal roughness={0.24} />
      </RoundedBox>
      <mesh position={[0, 0.18, 0.07]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[1.18, 1.18, 0.045]} />
        <BrandMetal roughness={0.18} />
      </mesh>
    </group>
  );
}

export function MeltBead() {
  return (
    <mesh>
      <sphereGeometry args={[0.42, 32, 32]} />
      <BrandMetal roughness={0.16} />
    </mesh>
  );
}
