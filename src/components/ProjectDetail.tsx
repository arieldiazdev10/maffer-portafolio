import { getImageSize } from "@/lib/imageSize";
import type { Project, ProjectImage } from "@/lib/projects";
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
 * Con 4 o 5 imágenes, la 2 y la 3 comparten fila.
 */
export default function ProjectDetail({ project }: { project: Project }) {
  const accent = project.accent ?? DEFAULT_ACCENT;
  const [cover, ...rest] = project.gallery;
  // 4 o 5 imágenes: la 2 y la 3 van una junto a la otra. Las demás van una por fila.
  const pairSecondAndThird = project.gallery.length === 4 || project.gallery.length === 5;
  const single = pairSecondAndThird ? rest.slice(2) : rest;

  return (
    <main className="relative overflow-x-clip px-4 pb-16 pt-28 md:pb-28 md:pt-40">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h1
          className="text-balance text-4xl font-semibold italic leading-tight tracking-tight md:text-6xl"
          style={{ color: accent }}
        >
          {project.title}
        </h1>
        <p className="mt-2 text-sm italic md:text-base" style={{ color: accent }}>
          {project.category}
        </p>
        <div className="mt-6 space-y-3 text-pretty text-sm font-light leading-relaxed md:mt-8 md:text-base">
          {project.description.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </Reveal>

      <ol className="mx-auto mt-10 flex max-w-4xl flex-col gap-4 md:mt-16 md:gap-8">
        {cover && (
          <li>
            <Reveal>
              <DetailImage img={cover} container={CONTENT_WIDTH} priority />
            </Reveal>
          </li>
        )}

        {/* Con 4 o 5 imágenes en total, la 2 y la 3 van juntas; si no, todas van por separado */}
        {pairSecondAndThird && (
          <li>
            <div className="grid grid-cols-2 gap-3 md:gap-8">
              {rest.slice(0, 2).map((img) => (
                <div key={img.src} className="flex items-center">
                  <Reveal className="w-full">
                    <DetailImage img={img} container={PAIR_WIDTH} />
                  </Reveal>
                </div>
              ))}
            </div>
          </li>
        )}

        {single.map((img) => (
          <li key={img.src}>
            <Reveal>
              <DetailImage img={img} container={CONTENT_WIDTH} />
            </Reveal>
          </li>
        ))}
      </ol>
    </main>
  );
}
