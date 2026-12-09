import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { prefersReducedMotion } from "../../utils/motion.js";

/*
  Transiciones entre pantallas, con un único velo (overlay) persistente:
  - enterCellar(rect, to): el arco clickeado se expande hasta cubrir la pantalla.
  - fadeTo(to): fundido a negro para el resto de los cambios de ruta.
  En ambos casos el velo se levanta recién cuando la nueva ruta ya está pintada.
*/
const PageTransitionContext = createContext(null);
export const usePageTransition = () => useContext(PageTransitionContext);

const CELLAR_BG =
  "radial-gradient(ellipse 75% 65% at 50% 62%, #8a6a44 0%, #3f2c1a 45%, #130c08 100%)";
const BLACK = "#0a0807";

export default function PageTransitionProvider({ children }) {
  const navigate = useNavigate();
  const overlay = useRef(null);
  const busy = useRef(false);
  const failsafe = useRef(null);

  const clearFailsafe = useCallback(() => {
    window.clearTimeout(failsafe.current);
    failsafe.current = null;
  }, []);

  const armFailsafe = useCallback(() => {
    clearFailsafe();
    failsafe.current = window.setTimeout(() => {
      gsap.killTweensOf(overlay.current);
      gsap.set(overlay.current, { display: "none", opacity: 0 });
      busy.current = false;
      failsafe.current = null;
    }, 5000);
  }, [clearFailsafe]);

  useEffect(() => () => clearFailsafe(), [clearFailsafe]);

  const go = useCallback(
    (to) => {
      navigate(to);
      window.scrollTo(0, 0);
    },
    [navigate],
  );

  const lift = useCallback(
    (delay = 0.1, duration = 1) => {
      // dos frames: deja que React pinte la ruta nueva antes de levantar el velo
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          gsap.to(overlay.current, {
            opacity: 0,
            duration,
            delay,
            ease: "power2.out",
            onComplete: () => {
              clearFailsafe();
              gsap.set(overlay.current, { display: "none" });
              busy.current = false;
            },
          });
        }),
      );
    },
    [clearFailsafe],
  );

  const enterCellar = useCallback(
    (rect, to) => {
      if (busy.current) return;
      busy.current = true;
      if (prefersReducedMotion()) {
        go(to);
        busy.current = false;
        return;
      }
      armFailsafe();
      const r = rect.width / 2;
      gsap.set(overlay.current, {
        display: "block",
        opacity: 1,
        background: CELLAR_BG,
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
        borderTopLeftRadius: r,
        borderTopRightRadius: r,
        boxShadow: "inset 0 0 0 1px rgba(184,151,90,.6)",
      });
      gsap.to(overlay.current, {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
        borderTopLeftRadius: 0,
        borderTopRightRadius: 0,
        boxShadow: "inset 0 0 0 1px rgba(184,151,90,0)",
        duration: 1.15,
        ease: "power3.inOut",
        onComplete: () => {
          go(to);
          lift(0.15, 1.1);
        },
      });
    },
    [armFailsafe, go, lift],
  );

  const fadeTo = useCallback(
    (to) => {
      if (busy.current) return;
      busy.current = true;
      if (prefersReducedMotion()) {
        go(to);
        busy.current = false;
        return;
      }
      armFailsafe();
      gsap.set(overlay.current, {
        display: "block",
        opacity: 0,
        background: BLACK,
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
        borderTopLeftRadius: 0,
        borderTopRightRadius: 0,
        boxShadow: "none",
      });
      gsap.to(overlay.current, {
        opacity: 1,
        duration: 0.55,
        ease: "power2.inOut",
        onComplete: () => {
          go(to);
          lift(0.1, 0.9);
        },
      });
    },
    [armFailsafe, go, lift],
  );

  return (
    <PageTransitionContext.Provider value={{ enterCellar, fadeTo }}>
      {children}
      <div
        ref={overlay}
        aria-hidden="true"
        className="pointer-events-none fixed z-50"
        style={{ display: "none", willChange: "top,left,width,height,opacity" }}
      />
    </PageTransitionContext.Provider>
  );
}
