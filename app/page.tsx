import type { Metadata } from 'next';
import { ExperienceRoot } from '@/components/experience';

export const metadata: Metadata = {
  title: 'Home - INKIT SOLUTIONS',
  description:
    'Global IT consultants, INK IT, enhance client performance through innovation, collaboration, and customer-centric solutions.',
  openGraph: {
    title: 'Home - INKIT SOLUTIONS',
    description:
      'Global IT consultants, INK IT, enhance client performance through innovation, collaboration, and customer-centric solutions.',
    siteName: 'INKIT SOLUTIONS - Imprint your future',
  },
};

export default function HomePage() {
  return <ExperienceRoot />;
}
