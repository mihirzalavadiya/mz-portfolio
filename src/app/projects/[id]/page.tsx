import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PROJECTS_DATA } from '@/utils/constants';
import ProjectDetailsView from '@/components/ProjectDetailsView';

type PageProps = {
  params: Promise<{ id: string }>;
};

// Pre-render every project page at build time (SSG).
export function generateStaticParams() {
  return PROJECTS_DATA.map((project) => ({ id: String(project.id) }));
}

// Per-project SEO metadata (title, description, social share image).
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = PROJECTS_DATA.find((p) => p.id === Number(id));

  if (!project) {
    return { title: 'Project Not Found | Mihir Zalavadiya' };
  }

  return {
    title: `${project.title} | Mihir Zalavadiya`,
    description: project.description,
    openGraph: {
      title: `${project.title} | Mihir Zalavadiya`,
      description: project.description,
      images: [{ url: project.image }],
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | Mihir Zalavadiya`,
      description: project.description,
      images: [project.image],
    },
  };
}

const ProjectPage = async ({ params }: PageProps) => {
  const { id } = await params;
  const project = PROJECTS_DATA.find((p) => p.id === Number(id));

  if (!project) {
    notFound();
  }

  return <ProjectDetailsView project={project} />;
};

export default ProjectPage;
