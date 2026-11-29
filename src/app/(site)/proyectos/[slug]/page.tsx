import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProjectDetail from "@/components/ProjectDetail";
import ScrollToTop from "@/components/ScrollToTop";
import { allProjects, getProjectEntry } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

// Se generan en el build los proyectos que existen en lib/projects.ts; cualquier otra dirección da 404 (ver notFound() abajo)
export function generateStaticParams() {
  return allProjects.map(({ project }) => ({ slug: project.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = getProjectEntry(slug);
  if (!entry) return {};

  const { project } = entry;
  const description = project.description[0] ?? `Proyecto de ${project.category} de Maffer.`;
  const url = `/proyectos/${project.id}`;

  return {
    title: `${project.title} · ${project.category}`,
    description,
    alternates: { canonical: url },
    openGraph: {
      url,
      title: `${project.title} · ${project.category} | Maffer`,
      description,
      images: [{ url: project.cover.src, alt: project.cover.alt }],
    },
  };
}

/**
 * Con cacheComponents, leer `params` es un dato que se conoce al pedir la página, así que debe ir dentro de
 * <Suspense>. Así la estructura de la página se entrega al instante y el proyecto se rellena enseguida.
 * (Los proyectos de generateStaticParams se generan en el build, por lo que en producción es inmediato.)
 */
async function ProjectContent({ params }: Props) {
  const { slug } = await params;
  const entry = getProjectEntry(slug);
  if (!entry) notFound();

  return (
    <>
      <ScrollToTop />
      <ProjectDetail project={entry.project} />
    </>
  );
}

// El fallback es un <main> real que ocupa la pantalla: Next lleva el scroll al inicio de la página nueva
// usando su primer elemento, y con un fallback vacío no lo encontraba (quedaba abajo del todo).
export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<main aria-busy className="min-h-svh" />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}
