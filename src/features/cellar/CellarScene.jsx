import { useCallback, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { usePageTransition } from "../../components/layout/PageTransition.jsx";
import Stage from "../../components/layout/Stage.jsx";
import TransitionLink from "../../components/ui/TransitionLink.jsx";
import { usePointerLight } from "../../hooks/usePointerLight.js";
import { canHover, prefersReducedMotion } from "../../utils/motion.js";
import Shelf from "./Shelf.jsx";
import CellarInfoPanel from "./CellarInfoPanel.jsx";

export default function CellarScene({ winery, wines, scene }) {
  const root = useRef(null);
  const { fadeTo } = usePageTransition();
  const [activeId, setActiveId] = useState(null);
  const [selectingId, setSelectingId] = useState(null);
  usePointerLight(root);

  const active = wines.find((w) => w.id === activeId) ?? null;

  // Entrada: la cava emerge de la oscuridad y las botellas aparecen una a una.
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root);
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(
          q(".stage__img"),
          {
            opacity: 0,
            scale: 1.05,
            duration: 2.4,
            ease: "power2.out",
            clearProps: "opacity,transform",
          },
          0,
        )
        .from(
          q(".wall__intro"),
          { opacity: 0, duration: 1.2, stagger: 0.15, clearProps: "opacity" },
          0.4,
        )
        .from(
          q(".bottle-slot"),
          {
            opacity: 0,
            y: 14,
            duration: 1.4,
            stagger: 0.14,
            clearProps: "transform,opacity",
          },
          1,
        );
    });
    return () => mm.revert();
  }, []);

  const stateFor = (id) => {
    const focus = selectingId ?? activeId;
    if (!focus) return "idle";
    return focus === id ? "active" : "dim";
  };

  const onEnter = useCallback(
    (id) => !selectingId && setActiveId(id),
    [selectingId],
  );
  const onLeave = useCallback(
    (id) => !selectingId && setActiveId((cur) => (cur === id ? null : cur)),
    [selectingId],
  );

  const open = useCallback(
    (wine) => {
      const to = `/cava/${winery.id}/${wine.slug}`;
      setSelectingId(wine.id);
      setActiveId(wine.id);
      if (prefersReducedMotion()) {
        fadeTo(to);
        return;
      }
      const q = gsap.utils.selector(root);
      const mine = `[data-wine-id="${wine.id}"]`;
      gsap
        .timeline({ onComplete: () => fadeTo(to) })
        .to(
          q(`.bottle-slot:not(${mine})`),
          { opacity: 0.08, duration: 0.6, ease: "power2.out" },
          0,
        )
        .to(
          q(`.bottle-slot${mine}`),
          {
            y: -22,
            scale: 1.08,
            transformOrigin: "50% 100%",
            duration: 0.8,
            ease: "power3.out",
          },
          0,
        );
    },
    [winery.id, fadeTo],
  );

  const onClick = useCallback(
    (wine) => {
      if (selectingId) return;
      // En pantallas táctiles el primer toque previsualiza y el segundo abre.
      if (!canHover() && activeId !== wine.id) {
        setActiveId(wine.id);
        return;
      }
      open(wine);
    },
    [selectingId, activeId, open],
  );

  return (
    <main
      id="main-content"
      tabIndex={-1}
      ref={root}
      className="wall"
      data-selecting={selectingId ? "" : undefined}
      data-active={activeId ? "" : undefined}
    >
      <Stage
        aspect={scene.aspect}
        image={scene.background}
        anchorCompact={scene.anchorCompact}
        style={{ "--h": scene.bottleHeight, "--seam": scene.seam ?? 0 }}
      >
        {scene.seam > 0 && <div className="stage__seam" aria-hidden="true" />}
        {scene.shelves.map((config) => (
          <Shelf
            key={config.shelf}
            config={config}
            wines={wines.filter((w) => w.shelf === config.shelf)}
            stateFor={stateFor}
            onEnter={onEnter}
            onLeave={onLeave}
            onClick={onClick}
          />
        ))}
      </Stage>
      <div className="wall__light" aria-hidden="true" />

      <aside className="wall__side">
        <div className="wall__intro">
          <TransitionLink to="/" className="wall__back">
            Volver al salón
          </TransitionLink>
        </div>
        <div className="wall__intro">
          <h1 tabIndex={-1} className="wall__title">
            {winery.name}
          </h1>
          <p className="wall__region">{winery.region}</p>
        </div>
        <CellarInfoPanel winery={winery} wine={active} />
      </aside>
    </main>
  );
}
