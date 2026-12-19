import type { MetadataRoute } from 'next';
import { getAllServicesEnriched, getPublishedBlogPosts, getPublishedCaseStudies } from '@/lib/content';

const site = 'https://inkitsolutions.com.au';
const publicRoutes = [
  '/', '/about-us', '/our-story', '/services', '/products', '/products/chatink',
  '/products/sapblox', '/gcc', '/case-study', '/blog', '/careers', '/gallery',
  '/life-at-inkit', '/contact-us', '/privacy-policy', '/terms-and-conditions', '/docs',
  '/docs/chatink', '/docs/chatink/getting-started', '/docs/chatink/architecture',
  '/docs/chatink/configuration', '/docs/chatink/api-reference', '/docs/sapblox',
  '/docs/sapblox/getting-started', '/docs/sapblox/architecture',
  '/docs/sapblox/configuration', '/docs/sapblox/api-reference',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, posts, studies] = await Promise.all([
    getAllServicesEnriched(),
    getPublishedBlogPosts(),
    getPublishedCaseStudies(),
  ]);
  const routes = new Set([
    ...publicRoutes,
    ...services.filter((service) => service.slug !== 'sap-hr-imprint').map((service) => '/services/' + service.slug),
    ...posts.map((post) => '/blog/' + post.slug),
    ...studies.map((study) => '/case-study/' + study.slug),
  ]);
  return Array.from(routes, (route) => ({ url: site + route }));
}
