import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { makeLogoGeometry } from "@/experience/scene/ModevLogo3D";

function surface(base = 1, options = {}) {
  const material = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, metalness: 0, ...options });
  material.userData.base = base;
  material.userData.glow = options.emissiveIntensity ?? 0;
  return material;
}

function model(build) {
  const group = new THREE.Group();
  const materials = [];
  const add = (geometry, material, parent = group) => {
    const mesh = new THREE.Mesh(geometry, material);
    if (!materials.includes(material)) materials.push(material);
    parent.add(mesh);
    return mesh;
  };
  const update = build(group, add) ?? (() => {});
  return { group, materials, update };
}

function logo() {
  return model((group, add) => {
    const geometry = makeLogoGeometry("high");
    geometry.scale(1.18, 1.18, 2.2);
    add(geometry, surface(1, { roughness: 0.38 }));
  });
}

const FLOW_NODES = [
  new THREE.Vector3(-1.95, 0.5, 0),
  new THREE.Vector3(0, -0.45, 0.2),
  new THREE.Vector3(1.95, 0.45, -0.1),
];

function pipeline() {
  return model((group, add) => {
    const box = new RoundedBoxGeometry(0.95, 0.95, 0.42, 4, 0.16);
    const ring = new THREE.TorusGeometry(0.2, 0.05, 12, 40);
    const dot = new THREE.SphereGeometry(0.075, 16, 12);
    const half = 0.475;

    const nodes = FLOW_NODES.map((position) => {
      const material = surface(0.85);
      const node = add(box, material);
      node.position.copy(position);
      const icon = add(ring, material, node);
      icon.position.z = 0.24;
      return { node, icon, material };
    });

    const wire = surface(0.55);
    const pulse = surface(1, { emissive: 0xffffff, emissiveIntensity: 0.6 });
    const curves = [0, 1].map((k) => {
      const a = FLOW_NODES[k].clone().add(new THREE.Vector3(half, 0, 0));
      const b = FLOW_NODES[k + 1].clone().add(new THREE.Vector3(-half, 0, 0));
      const curve = new THREE.CubicBezierCurve3(
        a,
        a.clone().add(new THREE.Vector3(0.75, 0, 0)),
        b.clone().add(new THREE.Vector3(-0.75, 0, 0)),
        b
      );
      add(new THREE.TubeGeometry(curve, 48, 0.035, 8, false), wire);
      [a, b].forEach((p) => add(dot, wire).position.copy(p));
      return curve;
    });
    const pulses = [0, 1, 2, 3].map(() => add(dot, pulse));

    return ({ time, active, weight }) => {
      nodes.forEach(({ material, icon }, k) => {
        const on = Math.max(0, 1 - Math.abs(active - k));
        material.emissive.setScalar(1);
        material.emissiveIntensity = on * 0.28 * weight;
        material.color.setScalar((0.55 + on * 0.45) * weight);
        icon.rotation.z = time * (0.4 + on * 2.2);
        icon.scale.setScalar(1 + on * 0.25);
      });
      pulses.forEach((mesh, k) => {
        const curve = curves[k % 2];
        mesh.position.copy(curve.getPointAt((time * 0.32 + k * 0.5) % 1));
      });
    };
  });
}

function browser() {
  return model((group, add) => {
    const W = 4;
    const H = 2.6;
    const front = 0;
    const edge = surface(0.7);
    const bar = 0.08;
    [
      [W, bar, 0, H / 2],
      [W, bar, 0, -H / 2],
      [bar, H, -W / 2, 0],
      [bar, H, W / 2, 0],
      [W, 0.04, 0, H / 2 - 0.34],
    ].forEach(([w, h, x, y]) => add(new THREE.BoxGeometry(w, h, 0.08), edge).position.set(x, y, 0));

    const panel = surface(0.8);
    const bright = surface(1, { roughness: 0.35 });
    const place = (geometry, material, x, y, z = front) => {
      const mesh = add(geometry, material);
      mesh.position.set(x, y, z + (geometry.parameters?.depth ?? 0) / 2);
      return mesh;
    };

    const dot = new THREE.SphereGeometry(0.055, 16, 12);
    [0, 1, 2].forEach((k) => place(dot, bright, -W / 2 + 0.22 + k * 0.17, H / 2 - 0.17, front + 0.02));
    place(new RoundedBoxGeometry(1.6, 0.15, 0.04, 2, 0.05), panel, 0.2, H / 2 - 0.17);
    place(new RoundedBoxGeometry(0.8, H - 0.62, 0.05, 2, 0.06), panel, -W / 2 + 0.55, -0.16);
    for (let k = 0; k < 5; k++) {
      place(new THREE.BoxGeometry(k === 0 ? 0.5 : 0.36, 0.05, 0.03), bright, -W / 2 + 0.5 - (k === 0 ? 0 : 0.07), H / 2 - 0.62 - k * 0.24, front + 0.05);
    }
    [0, 1, 2].forEach((k) => place(new RoundedBoxGeometry(0.78, 0.46, 0.1, 2, 0.05), panel, -0.52 + k * 0.92, 0.6));

    const chart = new THREE.CatmullRomCurve3(
      [
        [-0.95, -0.95],
        [-0.45, -0.55],
        [0.05, -0.75],
        [0.55, -0.15],
        [1.05, -0.35],
        [1.75, 0.35],
      ].map(([x, y]) => new THREE.Vector3(x, y, front + 0.06)),
      false,
      "catmullrom",
      0.2
    );
    add(new THREE.TubeGeometry(chart, 80, 0.045, 8, false), bright);

    const bars = [];
    for (let k = 0; k < 7; k++) {
      const bar = place(new THREE.BoxGeometry(0.16, 1, 0.08), panel, -0.85 + k * 0.4, -1.12);
      bars.push(bar);
    }

    group.rotation.set(0.08, -0.42, 0.02);

    return ({ time }) => {
      bars.forEach((bar, k) => {
        const h = 0.12 + 0.18 * (0.5 + 0.5 * Math.sin(time * 1.1 + k * 0.9));
        bar.scale.y = h;
        bar.position.y = -1.12 + h / 2;
      });
    };
  });
}

function stack() {
  return model((group, add) => {
    const slab = new RoundedBoxGeometry(2.4, 0.16, 2.4, 4, 0.06);
    const chip = new THREE.BoxGeometry(0.42, 0.16, 0.42);
    const levels = [-1.05, 0, 1.05];
    const material = surface(1, { roughness: 0.3, emissive: 0xffffff, emissiveIntensity: 0.2 });
    const layers = levels.map((y, k) => {
      const layer = new THREE.Group();
      layer.position.y = y;
      group.add(layer);
      add(slab, surface(0.42 + k * 0.06), layer);
      for (let i = 0; i < 4; i++) {
        if ((i + k) % 3 === 0) continue;
        const mesh = add(chip, material, layer);
        mesh.position.set(-0.6 + (i % 2) * 1.2, 0.16, -0.6 + Math.floor(i / 2) * 1.2);
      }
      return layer;
    });

    group.rotation.set(0.4, 0.78, 0);

    return ({ time }) => {
      layers.forEach((layer, k) => {
        layer.position.y = levels[k] + Math.sin(time * 0.9 + k * 1.3) * 0.06;
        layer.rotation.y = Math.sin(time * 0.35 + k) * 0.05;
      });
    };
  });
}

const ORBITS = [
  { r: 1.25, tilt: [1.05, 0, 0.4], nodes: 3 },
  { r: 1.8, tilt: [1.4, 0, -0.5], nodes: 4 },
  { r: 2.35, tilt: [0.85, 0, 0.75], nodes: 5 },
];

function orbit() {
  return model((group, add) => {
    const spin = new THREE.Group();
    group.add(spin);
    add(new THREE.IcosahedronGeometry(0.62, 1), surface(1, { flatShading: true, roughness: 0.3 }), spin);

    const ringMaterial = surface(0.6);
    const nodeMaterial = surface(1, { emissive: 0xffffff, emissiveIntensity: 0.25 });
    const sphere = new THREE.SphereGeometry(0.11, 16, 12);
    const rings = ORBITS.map((o, k) => {
      const ring = new THREE.Group();
      ring.rotation.set(...o.tilt);
      spin.add(ring);
      add(new THREE.TorusGeometry(o.r, 0.028, 8, 160), ringMaterial, ring);
      const nodes = Array.from({ length: o.nodes }, () => add(sphere, nodeMaterial, ring));
      return { o, nodes, speed: 0.22 - k * 0.05 };
    });

    return ({ time }) => {
      spin.rotation.y = time * 0.12;
      rings.forEach(({ o, nodes, speed }, k) => {
        nodes.forEach((node, n) => {
          const a = (n / nodes.length) * Math.PI * 2 + k * 0.7 + time * speed;
          node.position.set(Math.cos(a) * o.r, Math.sin(a) * o.r, 0);
        });
      });
    };
  });
}

function terrain() {
  return model((group, add) => {
    const geometry = new THREE.PlaneGeometry(15, 6.2, 96, 40);
    geometry.rotateX(-Math.PI / 2);
    geometry.translate(0, 0, -0.9);
    const mesh = add(geometry, surface(0.42, { flatShading: true, side: THREE.DoubleSide }));
    const position = geometry.attributes.position;
    const base = position.array.slice();

    return ({ time }) => {
      for (let i = 0; i < position.count; i++) {
        const x = base[i * 3];
        const z = base[i * 3 + 2];
        const y =
          Math.sin(x * 0.55 + time * 0.6) * 0.22 +
          Math.sin(z * 0.9 - time * 0.45 + x * 0.2) * 0.16 +
          Math.sin((x + z) * 1.4 + time * 0.8) * 0.05;
        position.array[i * 3 + 1] = y;
      }
      position.needsUpdate = true;
      mesh.geometry.computeBoundingSphere();
    };
  });
}

export function buildModels() {
  return [logo(), pipeline(), browser(), stack(), terrain(), orbit()];
}
