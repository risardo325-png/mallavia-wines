import { formatPrice } from "../../utils/formatPrice.js";

// Panel de cata: muestra el vino sobre el que está la luz.
export default function CellarInfoPanel({ winery, wine }) {
  return (
    <div className="info" aria-live="polite">
      {wine ? (
        <div key={wine.id} className="info__swap">
          <p className="info__name">{wine.name}</p>
          <p className="info__meta">
            {wine.variety}, {wine.type}
          </p>
          <p className="info__desc">{wine.description}</p>
          <dl className="info__prices">
            <div>
              <dt>Botella</dt>
              <dd>{formatPrice(wine.price.bottle)}</dd>
            </div>
            <div>
              <dt>Caja x6</dt>
              <dd>{formatPrice(wine.price.case6)}</dd>
            </div>
          </dl>
          {wine.provisional && (
            <p className="info__note">Precios provisorios, de prueba.</p>
          )}
          <p className="info__hint">
            <span className="only-hover">Hacé clic para abrir la ficha.</span>
            <span className="only-touch">
              Tocá de nuevo para abrir la ficha.
            </span>
          </p>
        </div>
      ) : (
        <div key="idle" className="info__swap">
          <p className="info__lede">{winery.tagline}</p>
          <p className="info__hint">
            <span className="only-hover">
              Pasá el cursor sobre una botella.
            </span>
            <span className="only-touch">Tocá una botella para conocerla.</span>
          </p>
        </div>
      )}
    </div>
  );
}
