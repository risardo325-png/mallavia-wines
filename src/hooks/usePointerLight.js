import { useEffect } from "react";
import { canHover, prefersReducedMotion } from "../utils/motion.js";

// Mueve una luz ambiente que sigue al cursor, con inercia.
// Escribe --mx / --my (en %) sobre el elemento; el CSS decide qué iluminar.
export function usePointerLight(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !canHover() || prefersReducedMotion()) return undefined;

    let raf = 0;
    let x = 50,
      y = 55,
      tx = 50,
      ty = 55;

    const tick = () => {
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      el.style.setProperty("--mx", `${x.toFixed(2)}%`);
      el.style.setProperty("--my", `${y.toFixed(2)}%`);
      raf =
        Math.abs(tx - x) > 0.05 || Math.abs(ty - y) > 0.05
          ? requestAnimationFrame(tick)
          : 0;
    };

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 100;
      ty = ((e.clientY - r.top) / r.height) * 100;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    el.addEventListener("pointermove", onMove);
    return () => {
      el.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [ref]);
}
