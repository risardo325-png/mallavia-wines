import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout.jsx";
import RouteErrorPage from "../components/layout/RouteErrorPage.jsx";

const HomePage = lazy(() => import("../features/home/HomePage.jsx"));
const CellarPage = lazy(() => import("../features/cellar/CellarPage.jsx"));
const ProductPage = lazy(() => import("../features/product/ProductPage.jsx"));
const NotFoundPage = lazy(() => import("../features/home/NotFoundPage.jsx"));

function loadRoute(Page) {
  return (
    <Suspense fallback={<main className="route-loading" aria-busy="true" />}>
      <Page />
    </Suspense>
  );
}

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      { path: "/", element: loadRoute(HomePage) },
      { path: "/cava/:wineryId", element: loadRoute(CellarPage) },
      { path: "/cava/:wineryId/:wineSlug", element: loadRoute(ProductPage) },
      { path: "*", element: loadRoute(NotFoundPage) },
    ],
  },
]);
