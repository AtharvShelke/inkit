import { Suspense } from 'react';
import { connection } from 'next/server';
import { ExperienceRoot } from '@/components/experience/ExperienceRoot';
import { getHomepageData } from '@/lib/content';

async function HomepageWithLiveData() {
  await connection();
  const initialData = await getHomepageData();
  return <ExperienceRoot initialData={initialData} />;
}

export default function HomePage() {
  return (
    <Suspense fallback={<ExperienceRoot />}>
      <HomepageWithLiveData />
    </Suspense>
  );
}
