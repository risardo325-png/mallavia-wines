// Cava Catena Zapata: las cuatro botellas reales, con el nombre tal como figura en cada etiqueta.
//
// PROVISORIO: los precios son de prueba (`provisional: true`) y las descripciones son
// textos neutros armados solo con lo que dice la etiqueta. Reemplazar por los datos reales.
// Precios en pesos enteros. El precio de la caja es propio (no es botella x 6).
//
// `shelf`: estante donde se apoya la botella (1 = superior, 2 = inferior).
// `fit`: medidas de la botella dentro de su PNG (se midieron sobre el archivo original, que no se modifica):
//   box = ancho/alto de la botella, content = alto de la botella / alto del lienzo,
//   gap = margen transparente inferior / alto del lienzo, shift = desvío horizontal / ancho del lienzo.
//   Sirven para que la base de cada botella apoye exactamente sobre la madera.
import { bottleImage } from "../../utils/assets.js";

const wine = (data) => ({
  wineryId: "catena-zapata",
  stock: null,
  provisional: true,
  tastingNotes: null,
  pairing: null,
  ...data,
  frames: data.frames ?? [],
  image: bottleImage(data.slug),
});

export default [
  wine({
    id: "cz-dv-catena-cabernet-malbec",
    slug: "dv-catena-cabernet-malbec",
    name: "D.V. Catena Cabernet-Malbec",
    variety: "Cabernet y Malbec",
    type: "tinto",
    shelf: 1,
    description:
      "Cabernet - Malbec de la línea D.V. Catena, de Bodega Catena Zapata.",
    price: { bottle: 52000, case6: 295000 },
    fit: { box: 0.2301, content: 0.9714, gap: 0.0134, shift: 0.0012 },
  }),
  wine({
    id: "cz-dv-catena-malbec-malbec",
    slug: "dv-catena-malbec-malbec",
    name: "D.V. Catena Malbec-Malbec",
    variety: "Malbec",
    type: "tinto",
    shelf: 1,
    description:
      "Malbec - Malbec de la línea D.V. Catena, de Bodega Catena Zapata.",
    price: { bottle: 98000, case6: 560000 },
    fit: { box: 0.2297, content: 0.9731, gap: 0.0134, shift: -0.0012 },
  }),
  wine({
    id: "cz-angelica-zapata-malbec-alta",
    slug: "angelica-zapata-malbec-alta",
    name: "Angelica Zapata Malbec Alta",
    variety: "Malbec",
    type: "tinto",
    shelf: 2,
    description:
      "Malbec Alta de la línea Angelica Zapata, de Bodega Catena Zapata.",
    price: { bottle: 160000, case6: 910000 },
    fit: { box: 0.2504, content: 0.9395, gap: 0.0286, shift: 0.0048 },
  }),
  wine({
    id: "cz-angelica-zapata-cabernet-franc",
    slug: "angelica-zapata-cabernet-franc",
    name: "Angelica Zapata Cabernet Franc",
    variety: "Cabernet Franc",
    type: "tinto",
    shelf: 2,
    description:
      "Cabernet Franc de la línea Angelica Zapata, de Bodega Catena Zapata.",
    price: { bottle: 135000, case6: 770000 },
    fit: { box: 0.2478, content: 0.95, gap: 0.0229, shift: 0.0052 },
  }),
];
