import { Link } from "react-router-dom";
import { useRouteA11y } from "../../hooks/useRouteA11y.js";

export default function NotFoundPage() {
  useRouteA11y("Página no encontrada — Mallaviá Wines");

  return (
    <main id="main-content" tabIndex={-1} className="error-screen">
      <p className="info__lede">404 · Página no encontrada</p>
      <h1 tabIndex={-1} className="font-display text-5xl font-light">
        Esta cava no existe.
      </h1>
      <Link to="/" className="wall__back">
        Volver al salón
      </Link>
    </main>
  );
}
