export function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function inverseLerp(a, b, value) {
  if (Math.abs(b - a) < 1e-6) return 0;
  return clamp((value - a) / (b - a));
}

export function smootherstep(t) {
  const x = clamp(t);
  return x * x * x * (x * (x * 6 - 15) + 10);
}

export function remap(progress, start, end) {
  return smootherstep(inverseLerp(start, end, progress));
}

export function sectionAlpha(progress, start, end, fadeIn = 0.045, fadeOut = 0.05) {
  if (progress < start) {
    return smootherstep(inverseLerp(start - fadeIn, start, progress));
  }
  if (progress > end) {
    return 1 - smootherstep(inverseLerp(end, end + fadeOut, progress));
  }
  return 1;
}

export function damp(current, target, lambda, delta) {
  return lerp(current, target, 1 - Math.exp(-lambda * delta));
}
