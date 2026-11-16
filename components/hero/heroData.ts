import { servicesData } from '@/data/services';
import { HERO_ORB_SERVICE_SLUGS } from '@/components/three/heroOrbitData';

export interface ProductSlide {
  id: string;
  serviceSlug: string;
  category: string;
  badge: string;
  title: string;
  description: string;
  href: string;
}

export const HERO_PRODUCT_SLIDES: ProductSlide[] = Object.values(HERO_ORB_SERVICE_SLUGS)
  .flatMap((serviceSlug) => {
    const service = servicesData.find((item) => item.slug === serviceSlug);
    if (!service) return [];
    return [{
      id: service.slug,
      serviceSlug: service.slug,
      category: service.categoryLabel,
      badge: '/brand/sap-gold-logo.png',
      title: service.title,
      description: service.tagline,
      href: `/services/${service.slug}`,
    }];
  });

export interface HeroStatItem {
  value: string;
  label: string;
}

export const HERO_STATS: HeroStatItem[] = [
  { value: '100+', label: 'Enterprise Projects' },
  { value: '15+', label: 'Years of Expertise' },
  { value: '100%', label: 'Commitment' },
];

