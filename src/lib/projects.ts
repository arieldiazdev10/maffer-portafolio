/**
 * PROYECTOS (carruseles + modal de detalle)
 *
 * Cada proyecto tiene:
 *  - cover: la imagen que aparece en el carrusel
 *  - gallery: las imágenes de la página de detalle, de arriba abajo (la primera va grande; puede haber las que quieras).
 *    Si son 4 o 5 imágenes, la 2 y la 3 van una junto a la otra; en cualquier otro caso, cada una va sola.
 *  - pairStart (opcional): posición (desde 0) de la primera imagen de la pareja, para cambiar la regla anterior.
 *  - wideText (opcional): true para que la descripción use todo el ancho de las imágenes (útil con textos largos).
 *  - title / category / description: los textos de la página de detalle (description = un párrafo por elemento)
 *  - accent: color del título (y de la categoría) en la página de detalle, ej. "#e84545"
 *
 * Cada proyecto tiene su propia página: /proyectos/<id>
 *
 * Para agregar un proyecto nuevo, copia un bloque, cambia el `id` (único) y los textos/rutas.
 */

export type ProjectImage = { src: string; alt: string };

export type Project = {
  id: string;
  title: string;
  category: string;
  cover: ProjectImage;
  gallery: ProjectImage[];
  description: string[];
  /** Posición (desde 0) de la primera de las dos imágenes que van juntas. Por defecto, 1 si hay 4 o 5 imágenes. */
  pairStart?: number;
  /** La descripción ocupa todo el ancho de las imágenes (para textos largos). */
  wideText?: boolean;
  /** Color del título en la página de detalle (por defecto, el rojo de la marca). */
  accent?: string;
};

/** Atajo: gallery("/images/editorial/bestiario", ["1.png", "2.png", "3.png"], "Bestiario") */
function gallery(folder: string, files: string[], name: string): ProjectImage[] {
  return files.map((file, i) => ({
    src: `${folder}/${file}`,
    alt: `${name}, imagen ${i + 1} de ${files.length}`,
  }));
}

/* ------------------------------ EDITORIAL ------------------------------ */
export const editorial: Project[] = [
  {
    id: "bestiario",
    title: "Bestiario",
    category: "Diseño editorial",
    cover: { src: "/images/editorial/bestiario.png", alt: "Portada del proyecto Pequeños aventureros" },
    gallery: gallery("/images/editorial/bestiario", ["bestiario1.png", "bestiario2.png", "bestiario3.png"], "Bestiario"),
    accent: "#828c49",
    description: [
      "Pequeños Aventureros es un bestiario infantil que acerca a los niños al mundo animal a través de la ilustración, la narración y el juego. Desarrollé un sistema de cartas ilustradas e intercambiables que permite crear historias y mundos únicos, estimulando la imaginación y curiosidad.",
    ],
  },
  {
    id: "cartas",
    title: "Lovy-Dovy",
    category: "Diseño editorial",
    accent: "#d32e6f", // color del título en la página de detalle
    cover: { src: "/images/editorial/cartas.png", alt: "Portada del proyecto Lovy Dovy" },
    gallery: gallery("/images/editorial/cartas", ["cartas1.png", "cartas2.png", "cartas3.png"], "Lovy-Dovy"),
    description: [
      "Lovy-Dovy es un juego de cartas para parejas jóvenes que busca transformar las citas convencionales en experiencias divertidas y diferentes. Desarrollé doce cartas ilustradas con personajes románticos y divertidos, cada uno con una personalidad única, que invitan a descubrir, interactuar y conectar a través del juego.",
    ],
  },
  {
    id: "tomas",
    title: "Tomás",
    category: "Diseño editorial",
    accent: "#859448", // color del título en la página de detalle
    cover: { src: "/images/editorial/tomas.png", alt: "Portada del proyecto Tomás" },
    gallery: gallery("/images/editorial/tomas", ["tomas1.png", "tomas2.png", "tomas3.png", "tomas4.png"], "Tomás"),
    description: [
      "Las Aventuras de Tomás es un libro infantil de temática católica dirigido a niños de 8 a 12 años. Desarrollé una historia ilustrada protagonizada por un gato que, a través de sus aventuras, transmite enseñanzas sobre la bondad, el amor y la misericordia, acercando a los pequeños a los valores cristianos de una manera entretenida y cercana.",
    ],
  },
  {
    id: "revista",
    wideText: true, // descripción a todo el ancho de las imágenes
    title: "Gusto a Gusto",
    category: "Diseño editorial",
    accent: "#8c0b0b", // color del título en la página de detalle
    cover: { src: "/images/editorial/revista.png", alt: "Portada del proyecto Gusto a Gusto" },
    gallery: gallery("/images/editorial/revista", ["revista1.png", "revista2.png", "revista3.png"], "Gusto a Gusto"),
    description: [
      "Este proyecto parte de la idea de convertir la gastronomía en una forma de descubrir el mundo. Esto a través de una propuesta más gourmet, diferentes culturas se encuentran en un mismo espacio para ofrecer una nueva experiencia que va más allá de la comida. La identidad se adapta a diferentes puntos de contacto para construir una experiencia coherente en cada interacción con el público.",
    ],
  },
];

/* ------------------------------- BRANDING ------------------------------ */
export const branding: Project[] = [
  {
    id: "epicura",
    wideText: true, // descripción a todo el ancho de las imágenes
    title: "Epicurea",
    category: "Branding",
    accent: "#364736", // color del título en la página de detalle
    cover: { src: "/images/branding/epicura.png", alt: "Portada del proyecto Epicurea" },
    gallery: gallery("/images/branding/epicuria", ["epicuria1.png", "epicuria2.png", "epicuria3.png"], "Epicurea"),
    description: ["Este proyecto parte de la idea de convertir la gastronomía en una forma de descubrir el mundo. Esto a través de una propuesta más gourmet, diferentes culturas se encuentran en un mismo espacio para ofrecer una nueva experiencia que va más allá de la comida. La identidad se adapta a diferentes puntos de contacto para construir una experiencia coherente en cada interacción con el público."],
  },
  {
    id: "glossy",
    title: "Glossy Beat",
    category: "Branding",
    accent: "#3255a2", // color del título en la página de detalle
    cover: { src: "/images/branding/glossy.png", alt: "Portada del proyecto Glossy" },
    // Orden del diseño: primero la pareja (glossy3 y glossy4), luego glossy2 y al final glossy1
    gallery: gallery("/images/branding/glossy", ["glossy3.png", "glossy4.png", "glossy2.png", "glossy1.png"], "Glossy Beat"),
    pairStart: 0,
    description: ["Glossy Beat es una academia de baile urbano. Una marca dirigida a jóvenes que encuentran en la música y la cultura urbana una manera de expresar su identidad, autenticidad y libertad. Un sistema gráfico versátil que se adapta a distintas aplicaciones, desde publicidad y papelería hasta redes sociales y prendas de vestir."],
  },
  {
    id: "marca",
    wideText: true, // descripción a todo el ancho de las imágenes
    title: "Crea tu marca",
    category: "Branding",
    accent: "#e45072", // color del título en la página de detalle
    cover: { src: "/images/branding/marca.png", alt: "Portada del proyecto Crea tu marca" },
    gallery: gallery("/images/branding/marca", ["marca1.png", "marca2.png", "marca3.png"], "Crea tu marca"),
    description: [
      "Como parte de mis prácticas laborales en el Centro ¡Supérate! Fundación Frech, desarrollé e impartí clases de identidad de marca para jóvenes de 16 a 17 años. A través de actividades prácticas y recursos creativos, transformé el aprendizaje del diseño en una experiencia dinámica que les permitió construir sus propias marcas desde cero.",
    ],
  },
  {
    id: "metztil",
    title: "Metztil",
    category: "Branding",
    accent: "#0455a1", // color del título en la página de detalle
    cover: { src: "/images/branding/metztil.png", alt: "Portada del proyecto Metztil" },
    gallery: gallery("/images/branding/metztil", ["metztil1.png", "metztil2.png", "metztil3.png", "metztil4.png"], "Metztil"),
    description: [
      "Proyecto desarrollado en colaboración con la Universidad Dr. José Matías Delgado y la Alcaldía de La Libertad Sur, enfocado en la creación de identidad visual para Metztil, una marca de productos artesanales. A partir de la historia y esencia del emprendimiento, desarrollé el nombre, logotipo y sistema cromático, integrando elementos gráficos que representan su proceso artesanal.",
    ],
  },
];

/* ---------------------------- DISEÑO APLICADO --------------------------- */
export const applied: Project[] = [
  {
    id: "arroba",
    title: "Simbolo @",
    category: "Diseño aplicado",
    accent: "#f1882a", // color del título en la página de detalle
    cover: { src: "/images/diseno-aplicado/arroba.png", alt: "Portada del proyecto Arroba" },
    gallery: gallery("/images/diseno-aplicado/arroba", ["arroba1.png", "arroba2.png", "arroba3.png", "arroba4.png"], "Simbolo @"),
    description: [
      "Proyecto de experimentación tipográfica a partir del símbolo arroba (@), explorando diferentes formas de transformarlo y darle nuevas expresiones visuales sin perder su esencia. Desarrollé diversas composiciones gráficas y propuestas cromáticas que juegan con su forma, personalidad y posibilidades creativas.",
    ],
  },
  {
    id: "ecolideres",
    title: "Eco Líderes",
    category: "Diseño aplicado",
    accent: "#10542b", // color del título en la página de detalle
    cover: { src: "/images/diseno-aplicado/ecolideres.png", alt: "Portada del proyecto Ecolíderes" },
    gallery: gallery("/images/diseno-aplicado/ecolideres", ["ecolideres1.png", "ecolideres2.png", "ecolideres3.png"], "Eco Líderes"),
    description: [
      "Eco Líderes es un proyecto digital en formato podcast que promueve la sostenibilidad, el ecodiseño y la responsabilidad social entre los jóvenes. Desarrollé la conceptualización y diseño gráfico de las portadas de dos episodios, creando propuestas visuales que comunican sus temáticas y mantienen una identidad coherente entre ambos contenidos.",
    ],
  },
  {
    id: "olimpiadas",
    title: "Olimpiadas 2024",
    category: "Diseño aplicado",
    accent: "#356ec9", // color del título en la página de detalle
    cover: { src: "/images/diseno-aplicado/olimpiadas.png", alt: "Portada del proyecto Olimpiadas" },
    gallery: gallery("/images/diseno-aplicado/olimpiadas", ["olimpiadas1.png", "olimpiadas2.png", "olimpiadas3.png", "olimpiadas4.png", "olimpiadas5.png"], "Olimpiadas"),
    description: [
      "Sistema de señalética para las Olimpiadas 2024, inspirado en elementos representativos de la identidad cultural salvadoreña. A partir de una línea gráfica establecida, desarrollé señales informativas, preventivas e identificativas para orientar a los asistentes y facilitar la ubicación de diferentes espacios deportivos.",
    ],
  },
  {
    id: "vino",
    title: "Grand Vin de Lafite",
    category: "Diseño aplicado",
    accent: "#19367d", // color del título en la página de detalle
    cover: { src: "/images/diseno-aplicado/vino.png", alt: "Portada del proyecto Grand Vin de Lafite" },
    gallery: gallery("/images/diseno-aplicado/vino", ["vino1.png", "vino2.png", "vino3.png", "vino4.png"], "Grand Vin de Lafite"),
    description: [
      "Propuesta de diseño de empaque para Grand Vin de Lafite, inspirada en la cerámica tradicional de Talavera de Puebla, México. Desarrollé un concepto gráfico que reinterpreta sus motivos florales y ornamentales en un empaque cilíndrico, fusionando la riqueza artesanal mexicana con la elegancia de un producto francés.",
    ],
  },
];

/* --------------------------------- ÍNDICE -------------------------------- */
export type CategoryId = "branding" | "editorial" | "diseno-aplicado";

/** Todas las categorías, con el id que usa el menú. */
export const projectsByCategory: Record<CategoryId, Project[]> = {
  branding,
  editorial,
  "diseno-aplicado": applied,
};

/** Lista plana de todos los proyectos, con su categoría. */
export const allProjects = (Object.entries(projectsByCategory) as [CategoryId, Project[]][]).flatMap(
  ([categoryId, list]) => list.map((project) => ({ project, categoryId })),
);

/** Busca un proyecto por su id (el que se usa en la dirección /proyectos/<id>). */
export function getProjectEntry(id: string) {
  return allProjects.find((entry) => entry.project.id === id);
}
