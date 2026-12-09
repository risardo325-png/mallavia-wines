import { useRef, useState } from "react";
import BottleSilhouette from "./BottleSilhouette.jsx";
import { pictureSources } from "../../utils/assets.js";

const MAX_TILT = 4;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const wrapFrame = (index, length) => (index + length) % length;

/*
  Único punto de entrada para mostrar e inclinar una botella.
  `frames` acepta de 3 a 8 rutas de imágenes reales cuando estén disponibles.
*/
export default function BottleViewer({
  image,
  frames = [],
  type = "tinto",
  alt,
  className = "",
  interactive = false,
  priority = false,
}) {
  const [failedImage, setFailedImage] = useState(null);
  const [frameIndex, setFrameIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0, lightX: 50, lightY: 42 });
  const dragStart = useRef(null);
  const hasFrames = frames.length >= 3 && frames.length <= 8;
  const activeFrameIndex = hasFrames ? frameIndex % frames.length : 0;
  const currentImage = hasFrames ? frames[activeFrameIndex] : image;
  const sources = pictureSources(currentImage);

  if (!currentImage || failedImage === currentImage) {
    return <BottleSilhouette type={type} label={alt} className={className} />;
  }

  const picture = (
    <picture className="bottle-picture">
      <source type="image/avif" srcSet={sources.avif} />
      <source type="image/webp" srcSet={sources.webp} />
      <img
        src={sources.fallback}
        alt={alt}
        className={className}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        draggable={false}
        onError={() => setFailedImage(currentImage)}
      />
    </picture>
  );

  if (!interactive) return picture;

  const onPointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragStart.current = {
      x: event.clientX,
      y: event.clientY,
      frame: activeFrameIndex,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event) => {
    if (!dragStart.current) return;
    const deltaX = event.clientX - dragStart.current.x;
    const deltaY = event.clientY - dragStart.current.y;

    if (hasFrames) {
      setFrameIndex(
        wrapFrame(
          dragStart.current.frame + Math.round(deltaX / 40),
          frames.length,
        ),
      );
      return;
    }

    setTilt({
      x: clamp(deltaX * 0.08, -MAX_TILT, MAX_TILT),
      y: clamp(deltaY * -0.08, -MAX_TILT, MAX_TILT),
      lightX: clamp(50 + deltaX * 0.18, 30, 70),
      lightY: clamp(42 + deltaY * 0.16, 28, 58),
    });
  };

  const finishPointer = (event) => {
    dragStart.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setTilt({ x: 0, y: 0, lightX: 50, lightY: 42 });
  };

  const onKeyDown = (event) => {
    const step = event.shiftKey ? 2 : 1;
    if (hasFrames && event.key === "ArrowRight") {
      event.preventDefault();
      setFrameIndex((current) => wrapFrame(current + step, frames.length));
    } else if (hasFrames && event.key === "ArrowLeft") {
      event.preventDefault();
      setFrameIndex((current) => wrapFrame(current - step, frames.length));
    } else if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      setTilt((current) => ({
        ...current,
        x: clamp(
          current.x + (event.key === "ArrowRight" ? step : -step),
          -MAX_TILT,
          MAX_TILT,
        ),
        lightX: clamp(
          current.lightX + (event.key === "ArrowRight" ? 4 : -4),
          30,
          70,
        ),
      }));
    } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      setTilt((current) => ({
        ...current,
        y: clamp(
          current.y + (event.key === "ArrowUp" ? -step : step),
          -MAX_TILT,
          MAX_TILT,
        ),
        lightY: clamp(
          current.lightY + (event.key === "ArrowUp" ? -3 : 3),
          28,
          58,
        ),
      }));
    }
  };

  return (
    <button
      type="button"
      className="bottle-viewer bottle-viewer--interactive"
      style={{
        "--tilt-x": `${tilt.x}deg`,
        "--tilt-y": `${tilt.y}deg`,
        "--light-x": `${tilt.lightX}%`,
        "--light-y": `${tilt.lightY}%`,
      }}
      aria-label={`${alt || "Botella"}. Arrastrá para inclinarla o usá las flechas del teclado.`}
      aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={finishPointer}
      onPointerCancel={finishPointer}
      onKeyDown={onKeyDown}
    >
      {picture}
      <span className="sr-only">Arrastrá la botella para mover la luz.</span>
    </button>
  );
}
