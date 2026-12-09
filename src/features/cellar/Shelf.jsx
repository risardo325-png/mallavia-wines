import BottleSlot from "./BottleSlot.jsx";

// Un estante: agrupa sus botellas y define la línea de apoyo (baseY) y la altura del foco (lightY).
export default function Shelf({
  config,
  wines,
  stateFor,
  onEnter,
  onLeave,
  onClick,
}) {
  return (
    <ul
      className="shelf"
      style={{ "--base-y": config.baseY, "--light-y": config.lightY }}
    >
      {wines.slice(0, config.slots.length).map((wine, i) => (
        <BottleSlot
          key={wine.id}
          wine={wine}
          slot={config.slots[i]}
          state={stateFor(wine.id)}
          onEnter={onEnter}
          onLeave={onLeave}
          onClick={onClick}
        />
      ))}
    </ul>
  );
}
