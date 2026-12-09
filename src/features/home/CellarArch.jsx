import { useRef } from "react";
import { Link } from "react-router-dom";
import { usePageTransition } from "../../components/layout/PageTransition.jsx";
import { getCellarScene } from "../../services/sceneService.js";
import { preloadPicture } from "../../utils/assets.js";

// Zona interactiva sobre un arco real de la foto del salón.
// Abierta: se puede entrar. Cerrada: solo muestra su nombre.
export default function CellarArch({ winery, rect }) {
  const frame = useRef(null);
  const preloadStarted = useRef(false);
  const { enterCellar } = usePageTransition();
  const to = `/cava/${winery.id}`;
  const style = {
    left: `${rect.x}%`,
    top: `${rect.y}%`,
    width: `${rect.w}%`,
    height: `${rect.h}%`,
  };
  const preloadCellar = () => {
    if (preloadStarted.current) return;
    preloadStarted.current = true;
    getCellarScene(winery.id)
      .then((scene) => scene?.background && preloadPicture(scene.background))
      .catch(() => {
        preloadStarted.current = false;
      });
  };

  const body = (
    <>
      <div ref={frame} className="arch__frame">
        <span className="arch__glow" aria-hidden="true" />
      </div>
      <div className="arch__caption">
        <p className="arch__name">{winery.name}</p>
        <p className="arch__region">{winery.region}</p>
      </div>
    </>
  );

  if (!winery.available) {
    return (
      <div className="arch arch--closed" style={style} aria-disabled="true">
        {body}
      </div>
    );
  }

  return (
    <Link
      to={to}
      className="arch arch--open"
      style={style}
      onPointerEnter={preloadCellar}
      onFocus={preloadCellar}
      onClick={(e) => {
        if (
          e.defaultPrevented ||
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey
        )
          return;
        e.preventDefault();
        enterCellar(frame.current.getBoundingClientRect(), to);
      }}
    >
      {body}
    </Link>
  );
}
