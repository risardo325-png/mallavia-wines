/*
  Escenarios: imágenes de fondo y coordenadas sobre ellas.
  Todas las coordenadas son porcentajes de la propia imagen (1376 x 768),
  no de la pantalla: así los elementos siguen "pegados" al fondo en cualquier tamaño.
*/

// Salón de cavas (home): un arco por bodega.
export const salonScene = {
  background: "/images/cellars/salon-de-cavas.png",
  aspect: 1376 / 768,
  anchorCompact: 50, // en celular se centra el arco central (Catena Zapata)
  arches: {
    "cava-ii": { x: 17.08, y: 29.3, w: 16.72, h: 43.62 },
    "catena-zapata": { x: 40.84, y: 28.91, w: 18.39, h: 44.01 },
    "cava-iii": { x: 66.28, y: 29.3, w: 16.72, h: 43.62 },
  },
};

// Interior de cada cava: dónde está la madera de cada estante y dónde van las botellas.
//   baseY    = línea sobre la madera donde apoya la base de la botella
//   lightY   = altura del foco empotrado sobre ese estante (de ahí cae el haz de luz)
//   slots    = posición horizontal de cada botella (x: escritorio, xCompact: celular)
//              y el foco de la imagen que la ilumina (light / lightCompact), para que el haz salga de un foco real
//   seam     = x donde termina la banda izquierda borrosa de la imagen (se funde con el panel de información)
//   bottleHeight = alto de las botellas, como % del alto de la imagen
export const cellarScenes = {
  "catena-zapata": {
    background: "/images/cellars/catena-zapata-interior.png",
    aspect: 1376 / 768,
    anchorCompact: 70,
    bottleHeight: 18.8,
    seam: 24.7,
    shelves: [
      {
        shelf: 1,
        baseY: 41.9,
        lightY: 20.8,
        slots: [
          { x: 49, xCompact: 62, light: 42.9, lightCompact: 66.9 },
          { x: 84, xCompact: 74, light: 90.6, lightCompact: 66.9 },
        ],
      },
      {
        shelf: 2,
        baseY: 72.4,
        lightY: 52,
        slots: [
          { x: 49, xCompact: 62, light: 42.5, lightCompact: 66.1 },
          { x: 84, xCompact: 74, light: 90.1, lightCompact: 66.1 },
        ],
      },
    ],
  },
};
