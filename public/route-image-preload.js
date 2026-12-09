// Start downloading the current scene before React and its route chunks load.
// This keeps route-specific LCP imagery discoverable under the strict CSP.
const scene = window.location.pathname.startsWith("/cava/")
  ? "catena-zapata-interior"
  : "salon-de-cavas";
const image = document.createElement("link");
image.rel = "preload";
image.as = "image";
image.href = `/images/cellars/${scene}.avif`;
image.type = "image/avif";
image.fetchPriority = "high";
document.head.append(image);
