import rawPackages from './cms/packaged-solutions.json';

export interface PackagedSolutionMetric {
  value: string;
  label: string;
}

export interface PackagedSolution {
  slug: string;
  name: string;
  badge: string;
  timeline: string;
  tagline: string;
  problem: string;
  solution: string;
  workflowStages: string[];
  metrics: PackagedSolutionMetric[];
  sourceUrl: string;
  relatedServiceSlug: string;
}

export const PACKAGED_SOLUTIONS: PackagedSolution[] = rawPackages as PackagedSolution[];

export function getPackagedSolution(slug: string): PackagedSolution | undefined {
  return PACKAGED_SOLUTIONS.find((p) => p.slug === slug);
}
