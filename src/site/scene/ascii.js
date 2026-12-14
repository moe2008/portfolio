import * as THREE from "three";

export const RAMP = " .:-=+*#%@";
export const NOISE = "01<>{}[];$&";
const GLYPHS = RAMP + NOISE;

// Canvas text at 8×14 px blurs into blobs, so glyphs are drawn from hand-set 5×7 bitmaps instead.
const BITMAPS = {
  ".": ["", "", "", "", "", "", "..#.."],
  ":": ["", "", "..#..", "", "", "", "..#.."],
  "-": ["", "", "", ".###.", "", "", ""],
  "=": ["", "", "#####", "", "#####", "", ""],
  "+": ["", "..#..", "..#..", "#####", "..#..", "..#..", ""],
  "*": ["", "#.#.#", ".###.", "#####", ".###.", "#.#.#", ""],
  "#": [".#.#.", ".#.#.", "#####", ".#.#.", "#####", ".#.#.", ".#.#."],
  "%": ["##..#", "##..#", "...#.", "..#..", ".#...", "#..##", "#..##"],
  "@": [".###.", "#...#", "#.###", "#.#.#", "#.###", "#....", ".####"],
  0: [".###.", "#...#", "#..##", "#.#.#", "##..#", "#...#", ".###."],
  1: ["..#..", ".##..", "..#..", "..#..", "..#..", "..#..", ".###."],
  "<": ["...#.", "..#..", ".#...", "#....", ".#...", "..#..", "...#."],
  ">": [".#...", "..#..", "...#.", "....#", "...#.", "..#..", ".#..."],
  "{": ["..##.", ".#...", ".#...", "#....", ".#...", ".#...", "..##."],
  "}": [".##..", "...#.", "...#.", "....#", "...#.", "...#.", ".##.."],
  "[": [".###.", ".#...", ".#...", ".#...", ".#...", ".#...", ".###."],
  "]": [".###.", "...#.", "...#.", "...#.", "...#.", "...#.", ".###."],
  ";": ["", "..#..", "", "", "..#..", "..#..", ".#..."],
  $: ["..#..", ".####", "#.#..", ".###.", "..#.#", "####.", "..#.."],
  "&": [".##..", "#..#.", "#.#..", ".#...", "#.#.#", "#..#.", ".##.#"],
};

const CELL_W = 8;
const CELL_H = 14;

function cellPixels(char) {
  const on = [];
  (BITMAPS[char] ?? []).forEach((row, y) => {
    [...row].forEach((bit, x) => {
      if (bit === "#") on.push([x + 1, y + 4]);
    });
  });
  return on;
}

export function createGlyphAtlas() {
  const atlas = { texture: null, width: 0, height: 0 };

  atlas.setCell = (width, height) => {
    if (width === atlas.width && height === atlas.height) return false;
    atlas.width = width;
    atlas.height = height;

    const canvas = document.createElement("canvas");
    canvas.width = width * GLYPHS.length;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff";
    const sx = width / CELL_W;
    const sy = height / CELL_H;
    [...GLYPHS].forEach((char, i) => {
      cellPixels(char).forEach(([x, y]) => {
        const x0 = Math.round(i * width + x * sx);
        const y0 = Math.round(y * sy);
        ctx.fillRect(x0, y0, Math.max(1, Math.round(i * width + (x + 1) * sx) - x0), Math.max(1, Math.round((y + 1) * sy) - y0));
      });
    });

    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.NearestFilter;
    texture.magFilter = THREE.NearestFilter;
    texture.generateMipmaps = false;
    atlas.texture?.dispose();
    atlas.texture = texture;
    return true;
  };

  return atlas;
}

export const asciiVertex = /* glsl */ `
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const glyphConstants = /* glsl */ `
const float RAMP_N = ${RAMP.length}.0;
const float NOISE_0 = ${RAMP.length}.0;
const float NOISE_N = ${NOISE.length}.0;
const float GLYPH_N = ${GLYPHS.length}.0;
`;

// One texel per cell: r = glyph index / 255, g = brightness, b = alpha.
// The previous frame's cells are fed back so a glyph only changes once the shape clearly moved past it.
export const classifyFragment = /* glsl */ `
uniform sampler2D tScene;
uniform sampler2D tPrev;
uniform vec2 uResolution;
uniform vec2 uCell;
uniform vec2 uGrid;
uniform float uScramble;
${glyphConstants}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

vec2 cellSample(vec2 cell) {
  vec2 center = (cell + 0.5) * uCell / uResolution;
  vec2 o = 0.25 * uCell / uResolution;
  vec4 s = texture2D(tScene, center + vec2(-o.x, -o.y))
         + texture2D(tScene, center + vec2(o.x, -o.y))
         + texture2D(tScene, center + vec2(-o.x, o.y))
         + texture2D(tScene, center + vec2(o.x, o.y));
  s *= 0.25;
  float lum = clamp(dot(s.rgb, vec3(0.299, 0.587, 0.114)) / max(s.a, 0.001), 0.0, 1.0);
  return vec2(s.a, lum);
}

void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  float prev = floor(texture2D(tPrev, (cell + 0.5) / uGrid).r * 255.0 + 0.5);
  bool wasRamp = prev >= 1.0 && prev < NOISE_0;

  vec2 c = cellSample(cell);
  float coverage = c.x;
  float lum = pow(c.y, 0.9);

  float glyph = 0.0;
  float bright = lum;
  float alpha = 0.0;

  if (coverage > (wasRamp ? 0.18 : 0.3)) {
    float level = pow(lum, 1.7) * (RAMP_N - 2.0);
    glyph = 1.0 + floor(level + 0.5);
    if (wasRamp && abs(level - (prev - 1.0)) < 0.8) glyph = prev;
    alpha = 0.35 + 0.55 * smoothstep(0.1, 0.9, lum);

    if (hash(cell + 0.37) < uScramble * 0.6) {
      float phase = floor(uScramble * 12.0);
      glyph = NOISE_0 + floor(hash(cell + phase * 1.31) * NOISE_N);
      bright = 0.55 + 0.45 * hash(cell * 2.7 + phase);
      alpha = 0.9;
    }
  }

  gl_FragColor = vec4(glyph / 255.0, bright, alpha, 1.0);
}
`;

export const asciiFragment = /* glsl */ `
uniform sampler2D tCells;
uniform sampler2D tGlyphs;
uniform vec2 uCell;
uniform vec2 uGrid;
uniform float uOpacity;
uniform vec3 uTint;
uniform float uTintMix;
${glyphConstants}
void main() {
  vec2 cell = floor(gl_FragCoord.xy / uCell);
  vec2 local = (gl_FragCoord.xy - cell * uCell) / uCell;
  vec4 data = texture2D(tCells, (cell + 0.5) / uGrid);
  float glyph = floor(data.r * 255.0 + 0.5);
  if (glyph < 0.5) discard;

  float mask = texture2D(tGlyphs, vec2((glyph + local.x) / GLYPH_N, local.y)).r;
  if (mask < 0.05) discard;

  float bright = data.g;
  vec3 dim = vec3(0.1, 0.45, 0.34);
  vec3 acc = vec3(0.24, 1.0, 0.72);
  vec3 hot = vec3(0.9, 1.0, 0.96);
  vec3 color = mix(dim, acc, smoothstep(0.0, 0.6, bright));
  color = mix(color, hot, smoothstep(0.7, 1.0, bright));
  color = mix(color, uTint * (0.5 + 0.7 * bright), uTintMix);

  gl_FragColor = vec4(color, mask * data.b * uOpacity);
}
`;

