import { pictureSources } from "../../utils/assets.js";

/*
  Escenario con imagen de fondo de proporción fija.
  Se escala como "cover" (llena la pantalla sin deformarse) y todo lo que se coloque
  adentro usa coordenadas en % de la imagen, así que acompaña al fondo.
  Dentro del escenario, 1cqw / 1cqh equivalen al 1 % del ancho / alto de la imagen.
*/
export default function Stage({
  aspect,
  image,
  anchorCompact = 50,
  imageWidth = 1376,
  imageHeight = 768,
  style,
  children,
}) {
  const sources = pictureSources(image);

  return (
    <div
      className="stage"
      style={{
        "--stage-aspect": aspect,
        "--anchor-compact": `${anchorCompact}%`,
        ...style,
      }}
    >
      <picture className="stage__picture">
        <source type="image/avif" srcSet={sources.avif} />
        <source type="image/webp" srcSet={sources.webp} />
        <img
          className="stage__img"
          src={sources.fallback}
          alt=""
          width={imageWidth}
          height={imageHeight}
          fetchPriority="high"
          decoding="async"
          draggable={false}
        />
      </picture>
      {children}
    </div>
  );
}
