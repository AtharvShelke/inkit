import { Suspense } from 'react';
import { ExperienceRoot } from '@/components/experience/ExperienceRoot';
import { ExperienceFallback } from '@/components/experience/ExperienceFallback';
import { getHomepageData } from '@/lib/content';

export const instant = false;

export const metadata = {
  title: 'INK IT Solutions | Enterprise SAP, Cloud & AI Transformation',
  alternates: { canonical: '/' },
};

async function ExperienceLoader() {
  const initialData = await getHomepageData();
  return <ExperienceRoot initialData={initialData} />;
}

export default function HomePage() {
  return (
    <Suspense fallback={<ExperienceFallback />}>
      <ExperienceLoader />
    </Suspense>
  );
}

