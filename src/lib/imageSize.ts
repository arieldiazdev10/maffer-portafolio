import { readFileSync } from "node:fs";
import path from "node:path";

const cache = new Map<string, { width: number; height: number } | null>();

/**
 * Tamaño real (en píxeles) de una imagen PNG de /public, leído de su cabecera.
 * Solo se usa en el servidor, al generar la página. Devuelve null si no es un PNG o no existe.
 */
export function getImageSize(src: string) {
  if (cache.has(src)) return cache.get(src) ?? null;
  let size: { width: number; height: number } | null = null;
  try {
    const file = readFileSync(path.join(process.cwd(), "public", src));
    // Firma PNG (8 bytes) + bloque IHDR: ancho en los bytes 16-19 y alto en los 20-23
    if (file.length > 24 && file.readUInt32BE(0) === 0x89504e47) {
      size = { width: file.readUInt32BE(16), height: file.readUInt32BE(20) };
    }
  } catch {
    size = null;
  }
  cache.set(src, size);
  return size;
}
