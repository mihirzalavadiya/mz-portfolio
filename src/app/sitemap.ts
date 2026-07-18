import { MetadataRoute } from 'next';
import { PROJECTS_DATA } from '@/utils/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://mihirzalavadiya.vercel.app';
  const lastModified = new Date();

  const projectRoutes: MetadataRoute.Sitemap = PROJECTS_DATA.map((project) => ({
    url: `${baseUrl}/projects/${project.id}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...projectRoutes,
  ];
}
