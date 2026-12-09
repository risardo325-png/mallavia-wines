import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const addItem = useCallback(
    (line) => {
      const key = `${line.wine.id}:${line.format}`;
      const unitsPerPackage = line.format === "case6" ? 6 : 1;
      const currentStockUnits = items
        .filter((item) => item.wineId === line.wine.id)
        .reduce(
          (sum, item) =>
            sum + item.quantity * (item.format === "case6" ? 6 : 1),
          0,
        );
      const nextStockUnits =
        currentStockUnits + line.quantity * unitsPerPackage;

      if (line.wine.stock != null && nextStockUnits > line.wine.stock) {
        return { ok: false, reason: "stock" };
      }

      setItems((current) => {
        const currentLine = current.find((item) => item.key === key);
        if (!currentLine) {
          return [
            ...current,
            {
              key,
              wineId: line.wine.id,
              wineryId: line.wine.wineryId,
              name: line.wine.name,
              slug: line.wine.slug,
              format: line.format,
              quantity: line.quantity,
              unitPrice: line.unitPrice,
              provisional: line.wine.provisional,
              stock: line.wine.stock,
            },
          ];
        }
        return current.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + line.quantity }
            : item,
        );
      });

      return { ok: true };
    },
    [items],
  );

  const removeItem = useCallback((key) => {
    setItems((current) => current.filter((item) => item.key !== key));
  }, []);

  const clearItems = useCallback(() => setItems([]), []);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const value = useMemo(
    () => ({ items, count, addItem, removeItem, clearItems }),
    [items, count, addItem, removeItem, clearItems],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart debe usarse dentro de CartProvider.");
  return context;
}
