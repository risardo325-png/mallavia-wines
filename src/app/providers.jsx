import { CartProvider } from "../features/cart/CartContext.jsx";

// Punto único para los providers globales.
export default function AppProviders({ children }) {
  return <CartProvider>{children}</CartProvider>;
}
