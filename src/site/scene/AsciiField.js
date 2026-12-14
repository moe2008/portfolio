"use client";

import { useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { SECTION_SHAPES, stage } from "../stage";
import { asciiFragment, asciiVertex, classifyFragment, createGlyphAtlas } from "./ascii";
import { buildModels } from "./models";

// fx: horizontal center as a fraction of half the visible width, s: scale relative to an 8.5-unit wide view
const POSES = [
  { fx: 0.55, y: 0.5, s: 0.64, ry: -0.22 },
  { fx: 0.47, y: 0.1, s: 0.84, ry: 0 },
  { fx: 0.53, y: 0.05, s: 0.82, ry: 0, o: 0 },
  { fx: 0.48, y: -0.05, s: 0.88, ry: 0 },
  { fx: 0.54, y: 0.15, s: 0.62, ry: 0 },
  { fx: 0, y: -1.4, s: 1, ry: 0 },
  { fx: 0, y: -1.85, s: 1, ry: 0 },
];

const MOBILE_POSES = [
  { fx: 0, y: 1.35, s: 0.85, ry: 0 },
  { fx: 0, y: 0.2, s: 0.75, ry: 0 },
  { fx: 0, y: 0.6, s: 0.9, ry: 0, o: 0 },
  { fx: 0, y: 0.4, s: 0.95, ry: 0, o: 0.4 },
  { fx: 0, y: 0.5, s: 0.7, ry: 0, o: 0.35 },
  { fx: 0, y: -1.9, s: 1, ry: 0 },
  { fx: 0, y: -2.1, s: 1, ry: 0 },
];

const WAVE = 4;
const ORIGIN = new THREE.Vector3();

function damp(current, target, lambda, delta) {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * delta));
}

export default function AsciiField() {
  const { size, gl } = useThree();
  const mobile = size.width < 768;

  const world = useMemo(() => {
    const scene = new THREE.Scene();
    scene.add(new THREE.AmbientLight(0xffffff, 0.22));
    const key = new THREE.DirectionalLight(0xffffff, 2.6);
    key.position.set(-3, 4, 5);
    const rim = new THREE.DirectionalLight(0xffffff, 0.9);
    rim.position.set(4, -1.5, -3);
    scene.add(key, rim);

    const root = new THREE.Group();
    root.position.set(2, POSES[0].y, 0);
    root.scale.setScalar(0.9);
    scene.add(root);

    const models = buildModels().map((m) => {
      const holder = new THREE.Group();
      holder.add(m.group);
      root.add(holder);
      return { ...m, holder, weight: 0 };
    });
    models[0].weight = 1;

    const target = new THREE.WebGLRenderTarget(2, 2, { depthBuffer: true });
    return { scene, root, models, target, motion: { scramble: 0, active: 0, tintMix: 0 } };
  }, []);

  const screen = useMemo(() => {
    const atlas = createGlyphAtlas();
    const quadScene = (material) => {
      const scene = new THREE.Scene();
      const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
      quad.frustumCulled = false;
      scene.add(quad);
      return scene;
    };
    const cellTarget = () =>
      new THREE.WebGLRenderTarget(1, 1, {
        depthBuffer: false,
        minFilter: THREE.NearestFilter,
        magFilter: THREE.NearestFilter,
      });

    const classify = new THREE.ShaderMaterial({
      vertexShader: asciiVertex,
      fragmentShader: classifyFragment,
      blending: THREE.NoBlending,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tScene: { value: world.target.texture },
        tPrev: { value: null },
        uResolution: { value: new THREE.Vector2() },
        uCell: { value: new THREE.Vector2() },
        uGrid: { value: new THREE.Vector2() },
        uScramble: { value: 0 },
      },
    });
    const material = new THREE.ShaderMaterial({
      vertexShader: asciiVertex,
      fragmentShader: asciiFragment,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tCells: { value: null },
        tGlyphs: { value: null },
        uCell: { value: new THREE.Vector2() },
        uGrid: { value: new THREE.Vector2() },
        uOpacity: { value: 1 },
        uTint: { value: new THREE.Color("#3dffb8") },
        uTintMix: { value: 0 },
      },
    });
    atlas.onChange = () => {
      material.uniforms.tGlyphs.value = atlas.texture;
    };
    return {
      atlas,
      classify,
      material,
      cells: [cellTarget(), cellTarget()],
      classifyScene: quadScene(classify),
      scene: quadScene(material),
      camera: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1),
    };
  }, [world]);

  useEffect(
    () => () => {
      world.target.dispose();
      screen.cells.forEach((target) => target.dispose());
      screen.atlas.texture?.dispose();
      screen.classify.dispose();
      screen.material.dispose();
      world.scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose?.();
      });
    },
    [world, screen]
  );

  const tintTarget = useMemo(() => new THREE.Color(), []);
  const buffer = useMemo(() => new THREE.Vector2(), []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const time = state.clock.elapsedTime;
    const u = screen.material.uniforms;
    const m = world.motion;
    const snap = stage.snap ? 1000 : 1;
    const last = SECTION_SHAPES.length - 1;
    const i = Math.min(stage.index, last);
    const t = stage.blend;
    const a = SECTION_SHAPES[i];
    const b = SECTION_SHAPES[Math.min(i + 1, last)];
    const poses = mobile ? MOBILE_POSES : POSES;
    const pa = poses[i];
    const pb = poses[Math.min(i + 1, last)];

    const vp = state.viewport.getCurrentViewport(state.camera, ORIGIN);
    const unit = Math.min(1, vp.width / 8.5);
    const unitScale = mobile ? Math.max(unit, 0.45) : unit;

    const swap = THREE.MathUtils.smoothstep(t, 0.3, 0.7);
    const goal = world.models.map((_, k) => (k === a ? 1 - swap : 0) + (k === b ? swap : 0));
    const PIPELINE = 1;
    const STACK = 3;
    const iconIn = stage.iconIn;
    const iconOut = stage.iconOut;
    // Pipeline glyphs collapse onto the first icon. The last icon breaks into a glyph
    // cloud first; that cloud becomes the stack only once the skills heading is on screen.
    const intoIcon = (i === 1 && t > 0.02) || (i === 2 && iconOut < 0.004 && iconIn < 0.996);
    const form = stage.stackIn;
    const intoStack = (i === 2 && iconOut >= 0.004) || (i === 3 && form < 0.996);
    let fx0 = pa.fx;
    let fy0 = pa.y;
    let fs0 = pa.s * unitScale;
    let fx1 = pb.fx;
    let fy1 = pb.y;
    let fs1 = pb.s * unitScale;
    let poseT = t;
    let opacityTarget = THREE.MathUtils.lerp(pa.o ?? 1, pb.o ?? 1, t);
    let scrambleGoal = stage.reduced || a === b ? 0 : 1 - THREE.MathUtils.smoothstep(Math.abs(t - 0.5), 0.05, 0.3);
    let poseDirect = false;
    let rotLock = false;
    let tintGoal = null;
    const iconFit = Math.max(0.12, ((stage.iconSpan || 0.13) * vp.width) / 5.4);
    const iconFx = stage.iconNx;
    const iconFy = stage.iconNy * (vp.height / 2);
    if (intoStack) {
      const cloudFit = Math.max(0.16, ((stage.holdSpan || stage.iconSpan || 0.13) * vp.width) / 3.4);
      goal.fill(0);
      goal[STACK] = 1;
      opacityTarget = Math.max(iconOut, form);
      fx0 = stage.holdNx;
      fy0 = stage.holdNy * (vp.height / 2);
      fs0 = cloudFit;
      fx1 = poses[3].fx;
      fy1 = poses[3].y;
      fs1 = poses[3].s * unitScale;
      poseT = THREE.MathUtils.smoothstep(form, 0.08, 0.94);
      scrambleGoal = stage.reduced ? 0 : (1 - THREE.MathUtils.smoothstep(form, 0.1, 0.55)) * 0.7;
      poseDirect = true;
      rotLock = true;
      tintGoal = (1 - form) * 0.75;
    } else if (intoIcon && i === 2) {
      const follow = THREE.MathUtils.smoothstep(iconIn, 0, 0.38);
      const fade = THREE.MathUtils.smoothstep(iconIn, 0.25, 0.92);
      goal.fill(0);
      goal[PIPELINE] = 1;
      opacityTarget = 1 - fade;
      fx0 = poses[1].fx;
      fy0 = poses[1].y;
      fs0 = poses[1].s * unitScale;
      fx1 = iconFx;
      fy1 = iconFy;
      fs1 = iconFit;
      poseT = follow;
      scrambleGoal = stage.reduced ? 0 : THREE.MathUtils.smoothstep(iconIn, 0.04, 0.28) * (1 - THREE.MathUtils.smoothstep(iconIn, 0.5, 0.85)) * 0.55;
      poseDirect = true;
      rotLock = true;
      tintGoal = fade * 0.9;
    } else if (intoIcon) {
      goal.fill(0);
      goal[PIPELINE] = 1;
      opacityTarget = 1;
      fx0 = poses[1].fx;
      fy0 = poses[1].y;
      fs0 = poses[1].s * unitScale;
      fx1 = fx0;
      fy1 = fy0;
      fs1 = fs0;
      poseT = 0;
      scrambleGoal = stage.reduced ? 0 : THREE.MathUtils.smoothstep(t, 0.2, 1) * 0.4;
      poseDirect = true;
      tintGoal = 0;
    }
    const speed = (poseDirect ? 30 : stage.reduced ? 20 : 6) * snap;
    m.active = damp(m.active, stage.processStep, 5 * snap, delta);
    world.models.forEach((model, k) => {
      model.weight = poseDirect ? goal[k] : damp(model.weight, goal[k], speed, delta);
      const w = model.weight;
      model.holder.visible = w > 0.01;
      if (!model.holder.visible) return;
      model.materials.forEach((mat) => {
        mat.color.setScalar(mat.userData.base * w);
        mat.emissiveIntensity = mat.userData.glow * w;
      });
      if (k !== WAVE) {
        model.holder.scale.setScalar(0.9 + 0.1 * w);
        model.holder.rotation.y = stage.reduced ? 0 : (1 - w) * 0.9;
      }
      model.update({ time: stage.reduced ? 0 : time, active: m.active, weight: w });
    });

    m.scramble = poseDirect ? scrambleGoal : damp(m.scramble, scrambleGoal, 8 * snap, delta);
    m.tintMix = damp(m.tintMix, tintGoal ?? world.models[2].weight * 0.8, 6 * snap, delta);
    tintTarget.set(stage.projectColor);
    u.uTint.value.lerp(tintTarget, 1 - Math.exp(-4 * snap * delta));

    const root = world.root;
    const x = THREE.MathUtils.lerp(fx0, fx1, poseT) * (vp.width / 2);
    const y = THREE.MathUtils.lerp(fy0, fy1, poseT);
    const scale = THREE.MathUtils.lerp(fs0, fs1, poseT);
    if (poseDirect) {
      root.position.x = x;
      root.position.y = y;
      root.scale.setScalar(scale);
      u.uOpacity.value = opacityTarget;
    } else {
      root.position.x = damp(root.position.x, x, 4 * snap, delta);
      root.position.y = damp(root.position.y, y, 4 * snap, delta);
      root.scale.setScalar(damp(root.scale.x, scale, 4 * snap, delta));
      u.uOpacity.value = damp(u.uOpacity.value, opacityTarget, 4 * snap, delta);
    }

    if (rotLock) {
      root.rotation.y = 0;
      root.rotation.x = 0;
    } else {
      const pointer = stage.reduced ? { x: 0, y: 0 } : state.pointer;
      const tilt = 1 - world.models[WAVE].weight;
      const ry = THREE.MathUtils.lerp(pa.ry, pb.ry, t);
      root.rotation.y = damp(root.rotation.y, ry + pointer.x * 0.25 * tilt + Math.sin(time * 0.25) * 0.08 * tilt, 3, delta);
      root.rotation.x = damp(root.rotation.x, -pointer.y * 0.14 * tilt + (1 - tilt) * 0.08, 3, delta);
    }

    gl.getDrawingBufferSize(buffer);
    const dpr = gl.getPixelRatio();
    const cellW = Math.round((mobile ? 7 : 8) * dpr);
    const cellH = Math.round((mobile ? 12 : 14) * dpr);
    if (screen.atlas.setCell(cellW, cellH)) screen.atlas.onChange();
    const cols = Math.ceil(buffer.x / cellW);
    const rows = Math.ceil(buffer.y / cellH);
    if (world.target.width !== cols * 2 || world.target.height !== rows * 2) {
      world.target.setSize(cols * 2, rows * 2);
      screen.cells.forEach((target) => target.setSize(cols, rows));
    }
    const c = screen.classify.uniforms;
    c.uResolution.value.copy(buffer);
    c.uCell.value.set(cellW, cellH);
    c.uGrid.value.set(cols, rows);
    c.uScramble.value = m.scramble;
    u.uCell.value.set(cellW, cellH);
    u.uGrid.value.set(cols, rows);
    u.uTintMix.value = m.tintMix;

    gl.setRenderTarget(world.target);
    gl.setClearColor(0x000000, 0);
    gl.clear();
    gl.render(world.scene, state.camera);

    const [prev, next] = screen.cells;
    c.tPrev.value = prev.texture;
    gl.setRenderTarget(next);
    gl.render(screen.classifyScene, screen.camera);
    u.tCells.value = next.texture;
    screen.cells.reverse();

    gl.setRenderTarget(null);
    gl.clear();
    gl.render(screen.scene, screen.camera);
  }, 1);

  return null;
}
