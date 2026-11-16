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

export const HERO_ORB_SERVICE_SLUGS = {
  sap: 'sap-s-4-hana',
  cloud: 'sap-btp-service',
  architecture: 'sap-signavio',
  analytics: 'sap-analytics-cloud',
} as const;

export const RING_CONFIGS: Record<RingIndex, RingConfig> = {
  1: {
    radius: 2.6,
    tiltX: (62 * Math.PI) / 180,
    tiltZ: (10 * Math.PI) / 180,
    speed: 0.10,
    color: '#0D4D45', // Deep architectural teal
    name: 'Core Platform & AI',
  },
  2: {
    radius: 3.6,
    tiltX: (-28 * Math.PI) / 180,
    tiltZ: (-8 * Math.PI) / 180,
    speed: -0.07,
    color: '#B0C0C4', // Muted silver
    name: 'Intelligence & Operations',
  },
  3: {
    radius: 4.7,
    tiltX: (14 * Math.PI) / 180,
    tiltZ: (18 * Math.PI) / 180,
    speed: 0.05,
    color: '#C8B282', // Champagne gold
    name: 'Experience & Ecosystem',
  },
};

// Map existing services data from repository
const selectedSlugsMap: Record<
  string,
  { shortName: string; icon: string; ring: RingIndex }
> = {
  // Ring 1 (Inner: 3 core services)
  [HERO_ORB_SERVICE_SLUGS.sap]: { shortName: 'S/4HANA', icon: 'Layers', ring: 1 },
  [HERO_ORB_SERVICE_SLUGS.cloud]: { shortName: 'SAP BTP', icon: 'Cloud', ring: 1 },
  'sap-joule-service': { shortName: 'Joule AI', icon: 'Sparkles', ring: 1 },

  // Ring 2 (Middle: 4 operational services)
  [HERO_ORB_SERVICE_SLUGS.architecture]: { shortName: 'Signavio', icon: 'Workflow', ring: 2 },
  'sap-cloud-alm-service': { shortName: 'Cloud ALM', icon: 'Activity', ring: 2 },
  'intelligent-automation': { shortName: 'RPA & Agents', icon: 'Zap', ring: 2 },
  [HERO_ORB_SERVICE_SLUGS.analytics]: { shortName: 'Analytics', icon: 'BarChart3', ring: 2 },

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

// Front-right showcase spot per ring where satellite is in front of the fingerprint core (Z > 0) and to the right (X > 0)
export const SHOWCASE_SPOTS: Record<RingIndex, number> = {
  1: (38 * Math.PI) / 180,  // Ring 1 showcase spot: ~0.663 rad (~38 deg)
  2: (338 * Math.PI) / 180, // Ring 2 showcase spot: ~5.899 rad (~338 deg)
  3: (18 * Math.PI) / 180,  // Ring 3 showcase spot: ~0.314 rad (~18 deg)
};

// Continuous tour order: interleaved across rings to guarantee min separation >= 60 deg on all rings
export const CONTINUOUS_TOUR: { slug: string; ring: RingIndex }[] = [
  { slug: 'sap-s-4-hana', ring: 1 },           // 0: R1 (S/4HANA)
  { slug: 'sap-ariba-service', ring: 3 },      // 1: R3 (Ariba)
  { slug: 'sap-signavio', ring: 2 },          // 2: R2 (Signavio)
  { slug: 'sap-sales-service-cloud', ring: 3 },// 3: R3 (Sales & Service)
  { slug: 'sap-joule-service', ring: 1 },      // 4: R1 (Joule AI)
  { slug: 'intelligent-automation', ring: 2 }, // 5: R2 (RPA & Agents)
  { slug: 'successfactors', ring: 3 },         // 6: R3 (SuccessFactors)
  { slug: 'sap-btp-service', ring: 1 },        // 7: R1 (SAP BTP)
  { slug: 'sap-cloud-alm-service', ring: 2 },  // 8: R2 (Cloud ALM)
  { slug: 'sap-ibp', ring: 3 },                // 9: R3 (Supply Chain)
  { slug: 'sap-analytics-cloud', ring: 2 },    // 10: R2 (Analytics)
  { slug: 'peoplesoft', ring: 3 },             // 11: R3 (PeopleSoft)
];

// Time per satellite showcase arrival (at least 3.0s as requested)
export const T_STAGGER = 3.6; // 3.6 seconds
export const T_CYCLE = CONTINUOUS_TOUR.length * T_STAGGER; // 43.2 seconds
export const ORBIT_OMEGA = (2 * Math.PI) / T_CYCLE; // Constant orbital angular velocity (~0.1454 rad/s)

// Exact deterministic angular offsets on rings guaranteeing continuous sequential showcase arrivals
export const SATELLITE_OFFSETS: Record<string, number> = {};
CONTINUOUS_TOUR.forEach((item, k) => {
  const t_k = k * T_STAGGER;
  let offset = (SHOWCASE_SPOTS[item.ring] - ORBIT_OMEGA * t_k) % (Math.PI * 2);
  if (offset < 0) offset += Math.PI * 2;
  SATELLITE_OFFSETS[item.slug] = offset;
});


