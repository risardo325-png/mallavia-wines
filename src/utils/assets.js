// Convención de imágenes: public/images/bottles/<slug>.png
// Los formatos modernos son copias co-localizadas; PNG sigue como fallback original.
export function bottleImage(slug) {
  return `/images/bottles/${slug}.png`;
}

export function pictureSources(image) {
  const base = image.replace(/\.(?:png|jpe?g|webp|avif)$/i, "");
  return {
    avif: `${base}.avif`,
    webp: `${base}.webp`,
    fallback: image,
  };
}

const preloadedImages = new Map();

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = "async";
    image.fetchPriority = "high";
    image.onload = () => resolve(src);
    image.onerror = reject;
    image.src = src;
  });
}

export function preloadPicture(image) {
  if (!image) return Promise.resolve(null);
  if (preloadedImages.has(image)) return preloadedImages.get(image);

  const { avif, webp, fallback } = pictureSources(image);
  const request = loadImage(avif)
    .catch(() => loadImage(webp))
    .catch(() => loadImage(fallback))
    .catch(() => null);
  preloadedImages.set(image, request);
  return request;
}
