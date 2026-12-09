import { useState } from "react";
import { Link } from "react-router-dom";
import { formatPrice } from "../../utils/formatPrice.js";
import { useCart } from "./CartContext.jsx";

export default function CartHeader() {
  const [open, setOpen] = useState(false);
  const { items, count, removeItem, clearItems } = useCart();

  return (
    <div className="cart-header">
      <button
        type="button"
        className="cart-header__toggle"
        aria-expanded={open}
        aria-controls="cart-summary"
        onClick={() => setOpen((value) => !value)}
      >
        Pedido
        <span
          key={count}
          className={`cart-header__count${count > 0 ? " is-updated" : ""}`}
          aria-live="polite"
          aria-atomic="true"
        >
          {count}
        </span>
      </button>
      {open && (
        <aside
          id="cart-summary"
          className="cart-header__panel"
          aria-label="Resumen del pedido"
        >
          <div className="cart-header__panel-top">
            <h2>Tu pedido</h2>
            <button
              type="button"
              className="cart-header__close"
              aria-label="Cerrar pedido"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </div>
          {items.length === 0 ? (
            <>
              <p className="cart-header__empty">Todavía no agregaste vinos.</p>
              <Link
                className="cart-header__back"
                to="/"
                onClick={() => setOpen(false)}
              >
                Explorar las cavas
              </Link>
            </>
          ) : (
            <>
              <ul className="cart-header__list">
                {items.map((item) => (
                  <li className="cart-header__item" key={item.key}>
                    <span>{item.name}</span>
                    <span>{formatPrice(item.unitPrice * item.quantity)}</span>
                    <small>
                      {item.quantity} ×{" "}
                      {item.format === "case6" ? "Caja x6" : "Botella"}
                      {item.provisional ? " · Precio provisorio" : ""}
                    </small>
                    <button
                      type="button"
                      className="cart-header__remove"
                      onClick={() => removeItem(item.key)}
                    >
                      Quitar
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="cart-header__clear"
                onClick={clearItems}
              >
                Vaciar pedido
              </button>
            </>
          )}
        </aside>
      )}
    </div>
  );
}
