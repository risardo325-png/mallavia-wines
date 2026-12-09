// Los precios se guardan como enteros (pesos) y se formatean acá.
const formatter = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

export function formatPrice(amount) {
  return formatter.format(amount);
}
