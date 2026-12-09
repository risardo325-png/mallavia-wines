import BottleViewer from "../../components/bottle/BottleViewer.jsx";
import { formatPrice } from "../../utils/formatPrice.js";

// Una botella apoyada en su estante. state: "idle" | "active" | "dim".
// Se ubica con coordenadas de la imagen de fondo (ver data/scenes.js).
export default function BottleSlot({
  wine,
  slot,
  state,
  onEnter,
  onLeave,
  onClick,
}) {
  const fit = wine.fit ?? { box: 0.24, content: 1, gap: 0, shift: 0 };
  const style = {
    "--x-wide": slot.x,
    "--x-compact": slot.xCompact ?? slot.x,
    "--dx-wide": (slot.light ?? slot.x) - slot.x,
    "--dx-compact":
      (slot.lightCompact ?? slot.xCompact ?? slot.x) -
      (slot.xCompact ?? slot.x),
    "--box-aspect": fit.box,
    "--content": fit.content,
    "--gap": fit.gap,
    "--shift": fit.shift,
  };

  return (
    <li
      className="bottle-slot"
      data-state={state}
      data-wine-id={wine.id}
      style={style}
    >
      <button
        type="button"
        className="bottle-slot__btn"
        aria-label={`${wine.name}, ${formatPrice(wine.price.bottle)}. Abrir ficha`}
        onPointerEnter={(e) => e.pointerType !== "touch" && onEnter(wine.id)}
        onPointerLeave={(e) => e.pointerType !== "touch" && onLeave(wine.id)}
        onFocus={(e) => e.target.matches(":focus-visible") && onEnter(wine.id)}
        onBlur={() => onLeave(wine.id)}
        onClick={() => onClick(wine)}
      >
        <span className="bottle-slot__beam" aria-hidden="true" />
        <span className="bottle-slot__pool" aria-hidden="true" />
        <span className="bottle-slot__shadow" aria-hidden="true" />
        <span className="bottle-slot__bottle">
          <BottleViewer image={wine.image} type={wine.type} alt="" />
        </span>
      </button>
    </li>
  );
}
