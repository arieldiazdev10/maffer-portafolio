import { getImageSize } from "@/lib/imageSize";
import type { Project, ProjectImage } from "@/lib/projects";
import { noOrphan } from "@/lib/utils";
import Reveal from "./Reveal";
import SafeImage from "./SafeImage";

const DEFAULT_ACCENT = "#e84545";

/** Ancho máximo del contenido (px) y de cada imagen cuando van en pareja. */
const CONTENT_WIDTH = 896;
const PAIR_WIDTH = 432;

/**
 * Cuántos píxeles de la imagen original se aceptan por cada píxel de pantalla como mínimo.
 * 1.5 = una imagen nunca se muestra más ancha que (su ancho real ÷ 1.5), así las pequeñas no se estiran
 * hasta verse pixeleadas. Sube el número para que las pequeñas se vean aún más chicas pero más nítidas.
 */
const MIN_DENSITY = 1.5;

/** Calidad de compresión de las imágenes (1-100). Debe estar en `images.qualities` de next.config.ts. */
const QUALITY = 90;

function DetailImage({ img, container, priority }: { img: ProjectImage; container: number; priority?: boolean }) {
  const size = getImageSize(img.src);
  // Sin tamaño conocido (no es PNG) se deja el ancho completo
  const maxWidth = size ? Math.min(container, Math.round(size.width / MIN_DENSITY)) : container;
  const narrow = container === PAIR_WIDTH ? "45vw" : "100vw";

  return (
    <div className="mx-auto w-full" style={{ maxWidth }}>
      <SafeImage
        src={img.src}
        alt={img.alt}
        width={size?.width ?? 1600}
        height={size?.height ?? 1200}
        quality={QUALITY}
        priority={priority}
        sizes={`min(${narrow}, ${maxWidth}px)`}
        className="h-auto w-full"
      />
    </div>
  );
}

/**
 * Página de detalle de un proyecto: título, categoría y texto arriba, y las imágenes apiladas debajo.
 * Las imágenes van sin fondo ni marco, una debajo de otra.
 * Una pareja de imágenes comparte fila: por defecto la 2 y la 3 cuando hay 4 o 5 imágenes
 * (o las que indique `pairStart` del proyecto).
 */
export default function ProjectDetail({ project }: { project: Project }) {
  const accent = project.accent ?? DEFAULT_ACCENT;
  const images = project.gallery;
  const pairStart = project.pairStart ?? (images.length === 4 || images.length === 5 ? 1 : -1);
  const hasPair = pairStart >= 0 && pairStart + 1 < images.length;

  // Filas en orden: imágenes sueltas ("single") y la pareja ("pair")
  const rows: ({ type: "single"; img: ProjectImage; first: boolean } | { type: "pair"; imgs: ProjectImage[] })[] = [];
  for (let i = 0; i < images.length; i++) {
    if (hasPair && i === pairStart) {
      rows.push({ type: "pair", imgs: [images[i], images[i + 1]] });
      i++;
    } else {
      rows.push({ type: "single", img: images[i], first: i === 0 });
    }
  }

  return (
    <main className="relative overflow-x-clip px-4 pb-16 pt-28 md:pb-28 md:pt-40">
      <Reveal className="mx-auto max-w-4xl text-center">
        <h1
          className="text-balance text-4xl font-semibold italic leading-tight tracking-tight md:text-6xl"
          style={{ color: accent }}
        >
          {project.title}
        </h1>
        <p className="mt-2 text-sm italic md:text-base" style={{ color: accent }}>
          {project.category}
        </p>
        {/* Textos largos (wideText): ocupan todo el ancho de las imágenes para que no queden altos y estrechos */}
        <div
          className={`mx-auto mt-6 space-y-3 text-pretty text-sm font-light leading-relaxed md:mt-8 md:text-base ${
            project.wideText ? "max-w-4xl" : "max-w-2xl"
          }`}
        >
          {project.description.map((paragraph, i) => (
            <p key={i}>{noOrphan(paragraph)}</p>
          ))}
        </div>
      </Reveal>

      <ol className="mx-auto mt-10 flex max-w-4xl flex-col gap-4 md:mt-16 md:gap-8">
        {rows.map((row) =>
          row.type === "pair" ? (
            <li key={row.imgs[0].src}>
              <div className="grid grid-cols-2 gap-3 md:gap-8">
                {row.imgs.map((img) => (
                  <div key={img.src} className="flex items-center">
                    <Reveal className="w-full">
                      <DetailImage img={img} container={PAIR_WIDTH} priority={pairStart === 0} />
                    </Reveal>
                  </div>
                ))}
              </div>
            </li>
          ) : (
            <li key={row.img.src}>
              <Reveal>
                <DetailImage img={row.img} container={CONTENT_WIDTH} priority={row.first} />
              </Reveal>
            </li>
          ),
        )}
      </ol>
    </main>
  );
}
