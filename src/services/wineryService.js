import { wineries } from "../data/wineries.js";

// Funciones async a propósito: cuando llegue Firebase solo cambia este archivo.
export async function getWineries() {
  return wineries;
}

export async function getWineryById(id) {
  return wineries.find((w) => w.id === id) ?? null;
}
