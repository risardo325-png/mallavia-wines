import { cellarScenes, salonScene } from "../data/scenes.js";

export async function getSalonScene() {
  return salonScene;
}

export async function getCellarScene(wineryId) {
  return cellarScenes[wineryId] ?? null;
}
