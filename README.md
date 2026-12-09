# Mallaviá Wines

Tienda de vinos premium con una cava virtual para cada bodega. La experiencia actual usa React, Vite, Tailwind CSS v4 y GSAP; los datos se sirven desde funciones async locales.

## Requisitos y ejecución

- Node.js 20 o superior
- npm

```sh
npm install
npm run dev
```

Comandos disponibles:

```sh
npm run build    # compilación de producción en dist/
npm run preview  # vista local de la compilación
npm run lint     # ESLint
npm run lint:fix # correcciones automáticas de ESLint
npm run format   # formato Prettier
npm run images:optimize # generar variantes AVIF/WebP sin cambiar PNG originales
```

## Rutas

- `/` — salón de cavas
- `/cava/:wineryId` — cava de una bodega
- `/cava/:wineryId/:wineSlug` — ficha del vino

Las rutas deben estar declaradas en `src/app/router.jsx`. `public/_redirects` permite que Netlify entregue la aplicación para rutas directas.

## Estructura

- `src/app` — composición de la app, providers y router
- `src/components` — piezas reutilizables de interfaz, layout y botellas
- `src/config` — configuración del comercio
- `src/data` — bodegas, vinos y escenas locales
- `src/features` — pantallas de salón, cava, producto y carrito
- `src/hooks` — hooks compartidos
- `src/services` — acceso async a datos; las pantallas consumen estos servicios en vez de importar datos directamente
- `src/styles` — tokens de diseño y estilos de escena
- `src/utils` — helpers de recursos, movimiento y formato
- `public/images/bottles` — PNG originales de botellas
- `public/images/cellars` — fondos de escena

## Imágenes y slugs actuales

Las imágenes de botellas siguen la convención `public/images/bottles/<slug>.png`; el slug también identifica la ruta de la ficha. Los cuatro vinos cargados son:

- `dv-catena-cabernet-malbec` — D.V. Catena Cabernet-Malbec
- `dv-catena-malbec-malbec` — D.V. Catena Malbec-Malbec
- `angelica-zapata-malbec-alta` — Angelica Zapata Malbec Alta
- `angelica-zapata-cabernet-franc` — Angelica Zapata Cabernet Franc

Los PNG originales no se redibujan ni se reemplazan por versiones regeneradas. `BottleViewer` centraliza la presentación de la botella y el fallback.

Para generar las copias WebP y AVIF, ejecutá `npm run images:optimize`. El script recorre `public/images/**`, conserva las mismas dimensiones, comprueba las dimensiones de salida y nunca escribe sobre los PNG. Las botellas se convierten sin pérdida; los fondos usan calidad alta y submuestreo 4:4:4 para cuidar sus degradados. Repetí el comando cuando agregues o reemplaces un PNG. `sharp` queda como dependencia de desarrollo.

## Agregar una bodega

1. Crear `src/data/wines/<winery-id>.js` con los vinos confirmados y sus slugs, imágenes y datos.
2. Registrar el archivo en `src/data/wines/index.js` dentro de `winesByWinery`.
3. Agregar la bodega en `src/data/wineries.js`.
4. Agregar su escena a `src/data/scenes.js`: fondo, aspecto y coordenadas de arcos, estantes y botellas.
5. Agregar las imágenes existentes en `public/images/bottles/<slug>.png` y revisar las rutas en la aplicación.

Los servicios de `src/services` exponen los datos con funciones async y son el límite de acceso desde las pantallas.

Las páginas actuales se cargan por ruta con `React.lazy` y `Suspense`; el fallback usa el fondo negro. Al sumar carrito o catálogo como rutas, aplicá el mismo patrón en `src/app/router.jsx`.

## Medir `fit` de una botella

Medí sobre el PNG original sin alterarlo. `fit` expresa proporciones del lienzo, no medidas de pantalla:

- `box`: ancho visible de la botella dividido por su alto visible (proporción ancho/alto).
- `content`: alto visible de la botella dividido por el alto total del PNG.
- `gap`: margen transparente debajo de la base de la botella dividido por el alto total del PNG.
- `shift`: desplazamiento horizontal entre el centro de la botella y el centro del lienzo, dividido por el ancho total del PNG; usar valores negativos si la botella queda hacia la izquierda.

Revisá que la botella apoye en el estante y quede centrada en la escena. Anotá también qué archivo se midió para poder repetir la comprobación.

## Configuración comercial

Los datos del comercio viven en un solo lugar: `src/config/business.js`. `.env.example` documenta el punto de partida para futuras variables de entorno; no pongas secretos en archivos servidos al navegador.
