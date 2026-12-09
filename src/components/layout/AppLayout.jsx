import { Outlet } from "react-router-dom";
import PageTransitionProvider from "./PageTransition.jsx";
import CartHeader from "../../features/cart/CartHeader.jsx";

export default function AppLayout() {
  return (
    <PageTransitionProvider>
      <a className="skip-link" href="#main-content">
        Saltar al contenido
      </a>
      <CartHeader />
      <Outlet />
    </PageTransitionProvider>
  );
}
