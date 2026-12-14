import { RANGES } from "../content";
import { clamp, inverseLerp, smootherstep } from "../math";

const KEYS = [
  { p: 0, form: 0 },
  { p: RANGES.hero.end - 0.01, form: 0 },
  { p: RANGES.process.start + 0.03, form: 1 },
  { p: RANGES.process.end - 0.012, form: 1 },
  { p: RANGES.projects.start + 0.03, form: 2 },
  { p: RANGES.projects.end - 0.012, form: 2 },
  { p: RANGES.skills.start + 0.03, form: 3 },
  { p: RANGES.skills.end - 0.012, form: 3 },
  { p: RANGES.pricing.start + 0.03, form: 4 },
  { p: RANGES.pricing.end - 0.012, form: 4 },
  { p: RANGES.contact.start + 0.04, form: 5 },
  { p: 1, form: 5 },
];

export function sampleMorph(progress) {
  const p = clamp(progress);
  let i = 0;
  while (i < KEYS.length - 2 && p > KEYS[i + 1].p) i += 1;
  const a = KEYS[i];
  const b = KEYS[i + 1];
  return {
    a: a.form,
    b: b.form,
    t: smootherstep(inverseLerp(a.p, b.p, p)),
  };
}

export function iconWeight(form, a, b, mix) {
  if (a === b) return form === a ? 1 : 0;
  if (form === a) return 1 - mix;
  if (form === b) return mix;
  return 0;
}

export function beadWeight(a, b, mix) {
  if (a === b) return 0;
  return 4 * mix * (1 - mix);
}
