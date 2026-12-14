"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { RANGES } from "../content";
import { sectionAlpha } from "../math";
import { scrollState } from "../scrollState";
import { theme } from "./theme";

const FACTS = [
  "10+ SaaS",
  "24h Reply",
  "eingutertipp",
  "Reebaq",
  "Homelymatch",
  "Inxole",
  "Kairos",
  "Dreamfundr",
  "moe2008",
  "+340%",
  "Soullink",
  "Listen · Build · Ship",
  "n8n",
  "Core Web Vitals A",
];

function hash(i, salt) {
  const n = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

export default function InfoField() {
  const root = useRef();
  const nodes = useRef([]);
  const motes = useRef();

  const items = useMemo(
    () =>
      FACTS.map((label, i) => {
        const side = i % 2 === 0 ? -1 : 1;
        const row = Math.floor(i / 2);
        return {
          label,
          x: side * (3.8 + hash(i, 2) * 1.1),
          y: 1.55 - row * 0.52 + (hash(i, 3) - 0.5) * 0.2,
          z: -2.1 - hash(i, 4) * 2.2,
          s: 0.11 + hash(i, 5) * 0.03,
          drift: 0.04 + hash(i, 6) * 0.06,
          phase: hash(i, 7) * Math.PI * 2,
        };
      }),
    []
  );

  const moteData = useMemo(
    () =>
      Array.from({ length: 64 }, (_, i) => {
        const a = hash(i, 11) * Math.PI * 2;
        const r = 2.8 + hash(i, 12) * 5.4;
        return {
          x: Math.cos(a) * r,
          y: (hash(i, 13) - 0.32) * 4.4,
          z: -1.2 - hash(i, 14) * 6.5,
          speed: 0.035 + hash(i, 15) * 0.07,
          phase: hash(i, 16) * 10,
        };
      }),
    []
  );

  useFrame((state) => {
    const p = scrollState.progress;
    const hero = sectionAlpha(p, 0, RANGES.hero.end - 0.02, 0, 0.03);
    const t = state.clock.elapsedTime;
    if (!root.current) return;
    root.current.visible = hero > 0.02;

    nodes.current.forEach((node, i) => {
      if (!node) return;
      const item = items[i];
      node.position.set(
        item.x + Math.sin(t * item.drift + item.phase) * 0.18,
        item.y + Math.cos(t * item.drift * 0.7 + item.phase) * 0.12,
        item.z
      );
      node.traverse((child) => {
        if (child.material) {
          child.material.transparent = true;
          child.material.depthWrite = false;
          child.material.opacity = 0.48 * hero;
        }
      });
    });

    if (motes.current?.material) {
      motes.current.material.opacity = 0.42 * hero;
      const positions = motes.current.geometry.attributes.position;
      moteData.forEach((mote, i) => {
        positions.setXYZ(
          i,
          mote.x + Math.sin(t * mote.speed + mote.phase) * 0.32,
          mote.y + Math.cos(t * mote.speed * 0.8 + mote.phase) * 0.2,
          mote.z
        );
      });
      positions.needsUpdate = true;
    }
  });

  const motePositions = useMemo(() => {
    const arr = new Float32Array(moteData.length * 3);
    moteData.forEach((mote, i) => {
      arr[i * 3] = mote.x;
      arr[i * 3 + 1] = mote.y;
      arr[i * 3 + 2] = mote.z;
    });
    return arr;
  }, [moteData]);

  return (
    <group ref={root}>
      <points ref={motes}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[motePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={theme.accentSoft}
          size={0.05}
          transparent
          opacity={0.28}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
      {items.map((item, i) => (
        <group
          key={item.label}
          ref={(el) => {
            nodes.current[i] = el;
          }}
        >
          <Text
            fontSize={item.s}
            color="#d7f3e6"
            fillOpacity={0.42}
            anchorX="center"
            anchorY="middle"
          >
            {item.label}
          </Text>
        </group>
      ))}
    </group>
  );
}
