/**
 * PROYECTOS (carruseles + modal de detalle)
 *
 * Cada proyecto tiene:
 *  - cover: la imagen que aparece en el carrusel
 *  - gallery: las imágenes de la página de detalle, de arriba abajo (la primera va grande; puede haber las que quieras).
 *    Si son 4 o 5 imágenes, la 2 y la 3 van una junto a la otra; en cualquier otro caso, cada una va sola.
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
    title: "Pequeños aventureros",
    category: "Diseño editorial",
    cover: { src: "/images/editorial/bestiario.png", alt: "Portada del proyecto Pequeños aventureros" },
    gallery: gallery("/images/editorial/bestiario", ["bestiario1.png", "bestiario2.png", "bestiario3.png"], "Bestiario"),
    accent: "#8a9a4b",
    description: [
      "¡Algo extraordinario está por venir!",
    ],
  },
  {
    id: "cartas",
    title: "Lovy Dovy",
    category: "Diseño editorial",
    accent: "#e84545", // color del título en la página de detalle
    cover: { src: "/images/editorial/cartas.png", alt: "Portada del proyecto Lovy Dovy" },
    gallery: gallery("/images/editorial/cartas", ["cartas1.png", "cartas2.png", "cartas3.png"], "Lovy Dovy"),
    description: [
      "¡Algo extraordinario está por venir!",
    ],
  },
  {
    id: "tomas",
    title: "Las aventuras de Tomás",
    category: "Diseño editorial",
    accent: "#e84545", // color del título en la página de detalle
    cover: { src: "/images/editorial/tomas.png", alt: "Portada del proyecto Tomás" },
    gallery: gallery("/images/editorial/tomas", ["tomas1.png", "tomas2.png", "tomas3.png", "tomas4.png"], "Las aventuras de Tomás"),
    description: [
      "¡Algo extraordinario está por venir!",
    ],
  },
  {
    id: "revista",
    title: "Gusto a Gusto",
    category: "Diseño editorial",
    accent: "#e84545", // color del título en la página de detalle
    cover: { src: "/images/editorial/revista.png", alt: "Portada del proyecto Gusto a Gusto" },
    gallery: gallery("/images/editorial/revista", ["revista1.png", "revista2.png", "revista3.png"], "Gusto a Gusto"),
    description: [
      "¡Algo extraordinario está por venir!",
    ],
  },
];

/* ------------------------------- BRANDING ------------------------------ */
export const branding: Project[] = [
  {
    id: "epicura",
    title: "Épicuria",
    category: "Branding",
    accent: "#e84545", // color del título en la página de detalle
    cover: { src: "/images/branding/epicura.png", alt: "Portada del proyecto Epicura" },
    gallery: gallery("/images/branding/epicuria", ["epicuria1.png", "epicuria2.png", "epicuria3.png"], "Épicuria"),
    description: ["Este proyecto parte de la idea de convertir la gastronomía en una forma de descubrir el mundo. Esto a través de una propuesta más gourmet, diferentes culturas se encuentran en un mismo espacio para ofrecer una nueva experiencia que va más allá de la comida. La identidad se adapta a diferentes puntos de contacto para construir una experiencia coherente en cada interacción con el público."],
  },
  {
    id: "glossy",
    title: "Glossy Beat",
    category: "Branding",
    accent: "#e84545", // color del título en la página de detalle
    cover: { src: "/images/branding/glossy.png", alt: "Portada del proyecto Glossy" },
    gallery: gallery("/images/branding/glossy", ["glossy1.png", "glossy2.png", "glossy3.png", "glossy4.png"], "Glossy Beat"),
    description: ["Glossy Beat es una academia de baile urbano. Una marca dirigida a jóvenes que encuentran en la música y la cultura urbana una manera de expresar su identidad, autenticidad y libertad. Un sistema gráfico versátil que se adapta a distintas aplicaciones, desde publicidad y papelería hasta redes sociales y prendas de vestir."],
  },
  {
    id: "marca",
    title: "Crea tu marca",
    category: "Branding",
    accent: "#e84545", // color del título en la página de detalle
    cover: { src: "/images/branding/marca.png", alt: "Portada del proyecto Crea tu marca" },
    gallery: gallery("/images/branding/marca", ["marca1.png", "marca2.png", "marca3.png"], "Crea tu marca"),
    description: [
      "¡Algo extraordinario está por venir!",
    ],
  },
  {
    id: "metztil",
    title: "Metztil",
    category: "Branding",
    accent: "#e84545", // color del título en la página de detalle
    cover: { src: "/images/branding/metztil.png", alt: "Portada del proyecto Metztil" },
    gallery: gallery("/images/branding/metztil", ["metztil1.png", "metztil2.png", "metztil3.png", "metztil4.png"], "Metztil"),
    description: [
      "¡Algo extraordinario está por venir!",
    ],
  },
];

/* ---------------------------- DISEÑO APLICADO --------------------------- */
export const applied: Project[] = [
  {
    id: "arroba",
    title: "Arroba",
    category: "Diseño aplicado",
    accent: "#e84545", // color del título en la página de detalle
    cover: { src: "/images/diseno-aplicado/arroba.png", alt: "Portada del proyecto Arroba" },
    gallery: gallery("/images/diseno-aplicado/arroba", ["arroba1.png", "arroba2.png", "arroba3.png", "arroba4.png"], "Arroba"),
    description: [
      "¡Algo extraordinario está por venir!",
    ],
  },
  {
    id: "ecolideres",
    title: "Ecolíderes",
    category: "Diseño aplicado",
    accent: "#e84545", // color del título en la página de detalle
    cover: { src: "/images/diseno-aplicado/ecolideres.png", alt: "Portada del proyecto Ecolíderes" },
    gallery: gallery("/images/diseno-aplicado/ecolideres", ["ecolideres1.png", "ecolideres2.png", "ecolideres3.png"], "Ecolíderes"),
    description: [
      "¡Algo extraordinario está por venir!",
    ],
  },
  {
    id: "olimpiadas",
    title: "Olimpiadas",
    category: "Diseño aplicado",
    accent: "#e84545", // color del título en la página de detalle
    cover: { src: "/images/diseno-aplicado/olimpiadas.png", alt: "Portada del proyecto Olimpiadas" },
    gallery: gallery("/images/diseno-aplicado/olimpiadas", ["olimpiadas1.png", "olimpiadas2.png", "olimpiadas3.png", "olimpiadas4.png", "olimpiadas5.png"], "Olimpiadas"),
    description: [
      "¡Algo extraordinario está por venir!",
    ],
  },
  {
    id: "swarovski",
    title: "Swarovski",
    category: "Diseño aplicado",
    accent: "#e84545", // color del título en la página de detalle
    cover: { src: "/images/diseno-aplicado/swarovski.png", alt: "Portada del proyecto Swarovski" },
    gallery: gallery("/images", ["coming-soon.png"], "Swarovski"),
    description: [
      "¡Algo extraordinario está por venir!",
    ],
  },
  {
    id: "vino",
    title: "Vino",
    category: "Diseño aplicado",
    accent: "#e84545", // color del título en la página de detalle
    cover: { src: "/images/diseno-aplicado/vino.png", alt: "Portada del proyecto Vino" },
    gallery: gallery("/images/diseno-aplicado/vino", ["vino1.png", "vino2.png", "vino3.png", "vino4.png"], "Vino"),
    description: [
      "¡Algo extraordinario está por venir!",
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
