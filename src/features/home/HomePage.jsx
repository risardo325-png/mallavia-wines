import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { getWineries } from "../../services/wineryService.js";
import { getSalonScene } from "../../services/sceneService.js";
import { useAsync } from "../../hooks/useAsync.js";
import { usePointerLight } from "../../hooks/usePointerLight.js";
import Stage from "../../components/layout/Stage.jsx";
import CellarArch from "./CellarArch.jsx";
import { useRouteA11y } from "../../hooks/useRouteA11y.js";

const TITLE = "Mallaviá Wines";

export default function HomePage() {
  const { data } = useAsync(
    async () => ({
      wineries: await getWineries(),
      scene: await getSalonScene(),
    }),
    [],
  );
  useRouteA11y(TITLE, Boolean(data));
  const root = useRef(null);
  usePointerLight(root);

  // Una sola secuencia de entrada: el salón emerge de la oscuridad, el título aparece y luego los nombres.
  useLayoutEffect(() => {
    if (!data) return undefined;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root);
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(
          q(".stage__img"),
          {
            opacity: 0,
            scale: 1.06,
            duration: 2.8,
            ease: "power2.out",
            clearProps: "opacity,transform",
          },
          0,
        )
        .from(
          q(".hero__char"),
          { yPercent: 115, opacity: 0, duration: 1.3, stagger: 0.05 },
          0.6,
        )
        .from(
          q(".hero__line"),
          { opacity: 0, duration: 1.2, clearProps: "opacity" },
          1.5,
        )
        .from(
          q(".arch__caption"),
          { opacity: 0, duration: 1.3, stagger: 0.15, clearProps: "opacity" },
          1.9,
        );
    });
    return () => mm.revert();
  }, [data]);

  const soon = data?.wineries.filter((w) => !w.available) ?? [];

  return (
    <main id="main-content" tabIndex={-1} ref={root} className="hall">
      {data && (
        <>
          <Stage
            aspect={data.scene.aspect}
            image={data.scene.background}
            anchorCompact={data.scene.anchorCompact}
          >
            {data.wineries.map((w) => (
              <CellarArch
                key={w.id}
                winery={w}
                rect={data.scene.arches[w.id]}
              />
            ))}
          </Stage>
          <div className="hall__light" aria-hidden="true" />

          <header className="hall__head">
            <h1 tabIndex={-1} className="hero__title" aria-label={TITLE}>
              {[...TITLE].map((ch, i) => (
                <span key={i} className="hero__mask" aria-hidden="true">
                  <span className="hero__char">
                    {ch === " " ? "\u00A0" : ch}
                  </span>
                </span>
              ))}
            </h1>
            <p className="hero__line">Elegí una cava y entrá.</p>
          </header>

          {/* En celular solo se ve el arco central; las otras cavas se mencionan acá. */}
          <p className="hall__soon">
            Próximamente: {soon.map((w) => w.name).join(" y ")}
          </p>
        </>
      )}
    </main>
  );
}
