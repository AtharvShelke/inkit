import { servicesData } from '@/data/services';

export type RingIndex = 1 | 2 | 3;

export interface SatelliteService {
  slug: string;
  name: string;
  shortName: string;
  icon: string; // Lucide icon name
  ring: RingIndex;
  color: string;
  description: string;
}

export interface RingConfig {
  radius: number;
  tiltX: number; // in radians
  tiltZ: number; // in radians
  speed: number; // in radians/sec
  color: string;
  name: string;
}

export const RING_CONFIGS: Record<RingIndex, RingConfig> = {
  1: {
    radius: 2.6,
    tiltX: (62 * Math.PI) / 180,
    tiltZ: (10 * Math.PI) / 180,
    speed: 0.10,
    color: '#00a397', // teal
    name: 'Core Platform & AI',
  },
  2: {
    radius: 3.6,
    tiltX: (-28 * Math.PI) / 180,
    tiltZ: (-8 * Math.PI) / 180,
    speed: -0.07,
    color: '#7f95d8', // periwinkle
    name: 'Intelligence & Operations',
  },
  3: {
    radius: 4.7,
    tiltX: (14 * Math.PI) / 180,
    tiltZ: (18 * Math.PI) / 180,
    speed: 0.05,
    color: '#f7bf6c', // amber
    name: 'Experience & Ecosystem',
  },
};

// Map existing services data from repository
const selectedSlugsMap: Record<
  string,
  { shortName: string; icon: string; ring: RingIndex }
> = {
  // Ring 1 (Inner: 3 core services)
  'sap-s-4-hana': { shortName: 'S/4HANA', icon: 'Layers', ring: 1 },
  'sap-btp-service': { shortName: 'SAP BTP', icon: 'Cloud', ring: 1 },
  'sap-joule-service': { shortName: 'Joule AI', icon: 'Sparkles', ring: 1 },

  // Ring 2 (Middle: 4 operational services)
  'sap-signavio': { shortName: 'Signavio', icon: 'Workflow', ring: 2 },
  'sap-cloud-alm-service': { shortName: 'Cloud ALM', icon: 'Activity', ring: 2 },
  'intelligent-automation': { shortName: 'RPA & Agents', icon: 'Zap', ring: 2 },
  'sap-analytics-cloud': { shortName: 'Analytics', icon: 'BarChart3', ring: 2 },

  // Ring 3 (Outer: 5 enterprise services)
  'sap-ariba-service': { shortName: 'Ariba & Fieldglass', icon: 'ShoppingBag', ring: 3 },
  'sap-sales-service-cloud': { shortName: 'Sales & Service', icon: 'Users', ring: 3 },
  'successfactors': { shortName: 'SuccessFactors', icon: 'HeartHandshake', ring: 3 },
  'sap-ibp': { shortName: 'Supply Chain', icon: 'Boxes', ring: 3 },
  'peoplesoft': { shortName: 'PeopleSoft', icon: 'GraduationCap', ring: 3 },
};

export const heroSatellites: SatelliteService[] = Object.entries(selectedSlugsMap)
  .map(([slug, meta]) => {
    const service = servicesData.find((s) => s.slug === slug);
    if (!service) return null;
    return {
      slug: service.slug,
      name: service.title,
      shortName: meta.shortName,
      icon: meta.icon,
      ring: meta.ring,
      color: RING_CONFIGS[meta.ring].color,
      description: service.tagline || service.description,
    };
  })
  .filter((item): item is SatelliteService => item !== null);

