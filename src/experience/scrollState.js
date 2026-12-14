export const scrollState = {
  progress: 0,
  mouseX: 0,
  mouseY: 0,
  width: 1200,
  height: 800,
  reducedMotion: false,
  variant: "default",
  site: {
    hero: 0,
    process: 0,
    projects: 0,
  },
};

export function bindScroll() {
  if (typeof window === "undefined") return () => {};

  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  const updateMotion = () => {
    scrollState.reducedMotion = media.matches;
  };

  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrollState.progress = max > 0 ? window.scrollY / max : 0;
    scrollState.width = window.innerWidth;
    scrollState.height = window.innerHeight;
  };

  const onMouse = (event) => {
    scrollState.mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    scrollState.mouseY = (event.clientY / window.innerHeight) * 2 - 1;
  };

  update();
  updateMotion();

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  window.addEventListener("mousemove", onMouse, { passive: true });
  media.addEventListener?.("change", updateMotion);

  return () => {
    window.removeEventListener("scroll", update);
    window.removeEventListener("resize", update);
    window.removeEventListener("mousemove", onMouse);
    media.removeEventListener?.("change", updateMotion);
  };
}
