import { winesByWinery } from "../data/wines/index.js";

export async function getWinesByWinery(wineryId) {
  return winesByWinery[wineryId] ?? [];
}

export async function getWineBySlug(wineryId, slug) {
  const wines = winesByWinery[wineryId] ?? [];
  return wines.find((w) => w.slug === slug) ?? null;
}
