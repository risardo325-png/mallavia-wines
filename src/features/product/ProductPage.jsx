import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getWineryById } from "../../services/wineryService.js";
import { getWineBySlug, getWinesByWinery } from "../../services/wineService.js";
import { useAsync } from "../../hooks/useAsync.js";
import { useRouteA11y } from "../../hooks/useRouteA11y.js";
import { useCart } from "../cart/CartContext.jsx";
import BottleViewer from "../../components/bottle/BottleViewer.jsx";
import TransitionLink from "../../components/ui/TransitionLink.jsx";
import { formatPrice } from "../../utils/formatPrice.js";

export default function ProductPage() {
  const { wineryId, wineSlug } = useParams();
  const { data, loading } = useAsync(async () => {
    const [wine, winery, wines] = await Promise.all([
      getWineBySlug(wineryId, wineSlug),
      getWineryById(wineryId),
      getWinesByWinery(wineryId),
    ]);
    return { wine, winery, wines };
  }, [wineryId, wineSlug]);
  const { addItem } = useCart();
  const [selection, setSelection] = useState({
    slug: wineSlug,
    format: "bottle",
    quantity: 1,
  });
  const [feedback, setFeedback] = useState(null);
  const [addedSlug, setAddedSlug] = useState(null);
  const jsonLdUrl = typeof window === "undefined" ? "" : window.location.href;
  const currentSelection =
    selection.slug === wineSlug
      ? selection
      : { slug: wineSlug, format: "bottle", quantity: 1 };
  const format = currentSelection.format;
  const quantity = currentSelection.quantity;
  const wine = data?.wine;

  useRouteA11y(
    wine
      ? `${wine.name} — Mallaviá Wines`
      : "Vino no encontrado — Mallaviá Wines",
    !loading,
  );

  useEffect(() => {
    if (!addedSlug) return undefined;
    const timeout = window.setTimeout(
      () => setAddedSlug((current) => (current === addedSlug ? null : current)),
      1200,
    );
    return () => window.clearTimeout(timeout);
  }, [addedSlug]);

  if (loading) {
    return (
      <main
        id="main-content"
        tabIndex={-1}
        className="route-loading"
        aria-busy="true"
      />
    );
  }

  if (!wine || !data?.winery) {
    return (
      <main id="main-content" tabIndex={-1} className="product-empty">
        <p className="info__lede">No encontramos este vino.</p>
        <h1 tabIndex={-1} className="font-display">
          La ficha no está disponible.
        </h1>
        <TransitionLink to={`/cava/${wineryId}`} className="wall__back">
          Volver a la cava
        </TransitionLink>
      </main>
    );
  }

  const currentIndex = data.wines.findIndex((item) => item.slug === wine.slug);
  const previous =
    data.wines[(currentIndex - 1 + data.wines.length) % data.wines.length];
  const next = data.wines[(currentIndex + 1) % data.wines.length];
  const unitsPerPackage = format === "case6" ? 6 : 1;
  const maxQuantity =
    wine.stock == null
      ? 24
      : Math.min(24, Math.floor(wine.stock / unitsPerPackage));
  const available = maxQuantity > 0;
  const unitPrice = format === "case6" ? wine.price.case6 : wine.price.bottle;
  const totalPrice = unitPrice * quantity;
  const caseSaving = wine.price.bottle * 6 - wine.price.case6;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: wine.name,
    description: wine.description,
    brand: { "@type": "Brand", name: data.winery.name },
    category: `${wine.variety} · ${wine.type}`,
    image: jsonLdUrl ? new URL(wine.image, jsonLdUrl).href : undefined,
    ...(wine.provisional || !jsonLdUrl
      ? {}
      : {
          offers: {
            "@type": "Offer",
            price: unitPrice,
            priceCurrency: "ARS",
            availability: !available
              ? "https://schema.org/OutOfStock"
              : "https://schema.org/InStock",
            url: jsonLdUrl,
          },
        }),
  };

  const changeQuantity = (value) => {
    setSelection({
      slug: wineSlug,
      format,
      quantity: Math.min(Math.max(1, value), Math.max(1, maxQuantity)),
    });
  };

  const addToOrder = () => {
    if (!available) {
      setFeedback({
        slug: wineSlug,
        type: "error",
        text: "Este vino no tiene unidades disponibles.",
      });
      return;
    }
    const result = addItem({ wine, format, quantity, unitPrice });
    if (!result.ok) {
      setFeedback({
        slug: wineSlug,
        type: "error",
        text: "La cantidad supera el stock disponible. Ajustá las unidades e intentá de nuevo.",
      });
      return;
    }
    setFeedback({
      slug: wineSlug,
      type: "success",
      text: `${quantity === 1 ? "Se agregó 1" : `Se agregaron ${quantity}`} ${format === "case6" ? (quantity === 1 ? "caja" : "cajas") : quantity === 1 ? "botella" : "botellas"} al pedido.`,
    });
    setAddedSlug(wineSlug);
  };
  const currentFeedback = feedback?.slug === wineSlug ? feedback : null;

  return (
    <main id="main-content" tabIndex={-1} className="product-page">
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <div className="product-page__top">
        <TransitionLink to={`/cava/${wineryId}`} className="wall__back">
          Volver a la cava
        </TransitionLink>
      </div>

      <div className="product-page__layout">
        <div className="product-page__visual">
          <BottleViewer
            key={wine.slug}
            image={wine.image}
            frames={wine.frames}
            type={wine.type}
            alt={wine.name}
            interactive
            priority
            className="product-viewer__image"
          />
          <p className="product-page__hint">
            Arrastrá para inclinar o usá las flechas del teclado.
          </p>
        </div>

        <section className="product-page__info" aria-labelledby="product-title">
          <p className="product-page__winery">{data.winery.name}</p>
          <h1 id="product-title" tabIndex={-1} className="product-page__title">
            {wine.name}
          </h1>
          <p className="product-page__meta">
            {wine.variety} · {wine.type}
          </p>
          <p className="product-page__description">{wine.description}</p>
          {wine.tastingNotes && (
            <p className="product-page__description">{wine.tastingNotes}</p>
          )}
          {wine.pairing && (
            <p className="product-page__pairing">
              <span>Maridaje</span>
              <span>{wine.pairing}</span>
            </p>
          )}
          {wine.provisional && (
            <p className="product-page__notice">Precio provisorio</p>
          )}

          <span className="product-page__selector-label" id="format-label">
            Presentación
          </span>
          <div
            className="product-page__options"
            role="group"
            aria-labelledby="format-label"
          >
            <button
              type="button"
              className="product-page__option"
              aria-pressed={format === "bottle"}
              onClick={() =>
                setSelection({ slug: wineSlug, format: "bottle", quantity: 1 })
              }
            >
              <span>Botella</span>
              <span>{formatPrice(wine.price.bottle)}</span>
            </button>
            <button
              type="button"
              className="product-page__option"
              aria-pressed={format === "case6"}
              onClick={() =>
                setSelection({ slug: wineSlug, format: "case6", quantity: 1 })
              }
            >
              <span>Caja x6</span>
              <span>{formatPrice(wine.price.case6)}</span>
            </button>
          </div>

          <div className="product-page__purchase-row">
            <div
              className="product-page__quantity"
              role="group"
              aria-label="Cantidad"
            >
              <button
                type="button"
                aria-label="Restar una unidad"
                disabled={quantity <= 1}
                onClick={() => changeQuantity(quantity - 1)}
              >
                −
              </button>
              <output aria-live="polite" aria-label={`Cantidad: ${quantity}`}>
                {quantity}
              </output>
              <button
                type="button"
                aria-label="Sumar una unidad"
                disabled={!available || quantity >= maxQuantity}
                onClick={() => changeQuantity(quantity + 1)}
              >
                +
              </button>
            </div>
            <p className="product-page__price" aria-live="polite">
              {formatPrice(totalPrice)}
            </p>
          </div>
          {format === "case6" && caseSaving > 0 && (
            <p className="product-page__saving">
              Ahorrás {formatPrice(caseSaving)} por caja
            </p>
          )}
          {wine.stock != null && (
            <p className="product-page__stock">
              {available
                ? `${maxQuantity} ${format === "case6" ? "cajas" : "botellas"} disponibles`
                : "Sin stock disponible"}
            </p>
          )}
          <button
            type="button"
            className={`product-page__add${addedSlug === wineSlug ? " is-added" : ""}`}
            disabled={!available}
            onClick={addToOrder}
          >
            {addedSlug === wineSlug
              ? "Agregado al pedido"
              : "Agregar al pedido"}
          </button>
          <p
            className="product-page__feedback"
            role={currentFeedback?.type === "error" ? "alert" : "status"}
            aria-live={
              currentFeedback?.type === "error" ? "assertive" : "polite"
            }
          >
            {currentFeedback?.text ?? ""}
          </p>

          {data.wines.length > 1 && (
            <nav
              className="product-page__navigation"
              aria-label="Navegar entre vinos"
            >
              <TransitionLink to={`/cava/${wineryId}/${previous.slug}`}>
                ← Anterior
              </TransitionLink>
              <TransitionLink to={`/cava/${wineryId}/${next.slug}`}>
                Siguiente →
              </TransitionLink>
            </nav>
          )}
        </section>
      </div>
    </main>
  );
}
