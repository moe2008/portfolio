export const SECTION_SHAPES = [0, 1, 2, 3, 5, 4, 4];

export const stage = {
  index: 0,
  blend: 0,
  processStep: 0,
  projectIndex: 0,
  projectColor: "#3dffb8",
  iconIn: 1,
  iconOut: 0,
  iconNx: 0.5,
  iconNy: 0,
  iconSpan: 0.13,
  holdNx: 0.5,
  holdNy: 0,
  holdSpan: 0.13,
  stackIn: 0,
  reduced: false,
  snap: false,
};

function smoothstep(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export function bindStage() {
  if (typeof window === "undefined") return () => {};

  let sections = [];
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (process.env.NODE_ENV !== "production") window.__stage = stage;
  stage.reduced = media.matches;

  const update = () => {
    const vh = window.innerHeight;
    const y = window.scrollY + vh * 0.5;
    let index = 0;
    let blend = 0;

    sections.forEach((section, i) => {
      if (y < section.top) return;
      index = i;
      const local = y - section.top;
      const window_ = Math.min(section.height, vh * 0.9);
      blend = i < sections.length - 1 ? smoothstep(section.height - window_, section.height, local) : 0;
    });

    stage.index = index;
    stage.blend = blend;
  };

  const measure = () => {
    sections = [...document.querySelectorAll("[data-stage]")].map((el) => ({
      top: el.getBoundingClientRect().top + window.scrollY,
      height: el.offsetHeight,
    }));
    update();
  };

  const observer = new ResizeObserver(measure);
  observer.observe(document.body);
  measure();

  const onMotion = () => {
    stage.reduced = media.matches;
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", measure);
  media.addEventListener?.("change", onMotion);

  return () => {
    observer.disconnect();
    window.removeEventListener("scroll", update);
    window.removeEventListener("resize", measure);
    media.removeEventListener?.("change", onMotion);
  };
}
