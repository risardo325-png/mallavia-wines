import { readdir, stat } from "node:fs/promises";
import { join, relative, resolve, sep } from "node:path";
import sharp from "sharp";

const imageRoot = resolve("public/images");

async function findPngs(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const fullPath = join(directory, entry.name);
      if (entry.isDirectory()) return findPngs(fullPath);
      return entry.isFile() && /\.png$/i.test(entry.name) ? [fullPath] : [];
    }),
  );
  return files.flat().sort();
}

function outputOptions(relativePath) {
  const isBackground = relativePath.split(sep).includes("cellars");

  if (isBackground) {
    return {
      webp: { quality: 96, effort: 6, chromaSubsampling: "4:4:4" },
      avif: {
        quality: 70,
        effort: 9,
        chromaSubsampling: "4:4:4",
        tune: "ssim",
      },
    };
  }

  // Las botellas y sus etiquetas se conservan píxel por píxel en los formatos derivados.
  return {
    webp: { lossless: true, effort: 6 },
    avif: { lossless: true, effort: 9, chromaSubsampling: "4:4:4" },
  };
}

async function createCopy(source, destination, format, options, expectedSize) {
  const info = await sharp(source)
    .toFormat(format, options)
    .toFile(destination);
  if (
    info.width !== expectedSize.width ||
    info.height !== expectedSize.height
  ) {
    throw new Error(
      `Dimensiones inesperadas en ${relative(imageRoot, destination)}: ${info.width}x${info.height}; se esperaba ${expectedSize.width}x${expectedSize.height}.`,
    );
  }
  return info;
}

async function main() {
  const originals = await findPngs(imageRoot);
  if (originals.length === 0) {
    throw new Error(`No se encontraron PNG originales en ${imageRoot}.`);
  }

  let totalOriginalBytes = 0;
  let totalOutputBytes = 0;

  for (const source of originals) {
    const sourceMetadata = await sharp(source).metadata();
    if (!sourceMetadata.width || !sourceMetadata.height) {
      throw new Error(`No se pudieron leer dimensiones de ${source}.`);
    }

    const sourceStat = await stat(source);
    const sourceRelative = relative(imageRoot, source);
    const outputBase = source.replace(/\.png$/i, "");
    const options = outputOptions(sourceRelative);
    const [webp, avif] = await Promise.all([
      createCopy(
        source,
        `${outputBase}.webp`,
        "webp",
        options.webp,
        sourceMetadata,
      ),
      createCopy(
        source,
        `${outputBase}.avif`,
        "avif",
        options.avif,
        sourceMetadata,
      ),
    ]);

    totalOriginalBytes += sourceStat.size;
    totalOutputBytes += webp.size + avif.size;
    console.log(
      `${sourceRelative} · ${sourceMetadata.width}×${sourceMetadata.height} · PNG ${sourceStat.size} B → WebP ${webp.size} B + AVIF ${avif.size} B`,
    );
  }

  console.log(
    `Listas ${originals.length} imágenes. PNG originales intactos. Copias derivadas: ${totalOutputBytes} B (fuentes PNG: ${totalOriginalBytes} B).`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
