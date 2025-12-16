import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.umrocketry.org.mt'; // Replace with your actual domain

  // Define all your routes
  const routes = [
    '',
    '/contact',
    '/partners',
    '/projects',
    '/departments/aerodynamics',
    '/departments/avionics',
    '/departments/marketing',
    '/departments/payload',
    '/departments/propulsion',
    '/departments/recovery',
    '/departments/safety',
    '/departments/structures',
    '/team/board-i',
    '/team/board-ii',
    '/team/board-iii',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }));
}
