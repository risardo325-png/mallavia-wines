import { Link, useRouteError } from "react-router-dom";
import { useRouteA11y } from "../../hooks/useRouteA11y.js";

export default function RouteErrorPage() {
  const error = useRouteError();
  useRouteA11y("No pudimos abrir esta página — Mallaviá Wines");

  return (
    <main id="main-content" tabIndex={-1} className="error-screen">
      <p className="info__lede">Ocurrió un error</p>
      <h1 tabIndex={-1} className="font-display text-5xl font-light">
        No pudimos abrir esta página.
      </h1>
      {error?.statusText && (
        <p className="text-crema-tenue">{error.statusText}</p>
      )}
      <Link to="/" className="wall__back">
        Volver al salón
      </Link>
    </main>
  );
}
