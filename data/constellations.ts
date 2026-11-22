/**
 * Data-Driven Constellations — v5.4
 * Sourced directly from verified live records in data/* (no hand-typed copy).
 *
 * Constellations:
 * 1. Milestones (12 nodes) — from data/milestones.ts (Ch2)
 * 2. Service Families (4 constellations) — from data/capabilityFamilies.ts (Ch3):
 *    - Customer Experience (9 nodes)
 *    - Core ERP & Platform (6 nodes)
 *    - People & Workforce (4 nodes)
 *    - Data/AI & Supply Chain (6 nodes)
 * 3. Testimonials (9 nodes) — from data/testimonials.ts (Ch6)
 *
 * Total node counts: 12, 9, 6, 4, 6, 9.
 * All layouts are normalized 2D planar graphs with 1-2 cycles and zero crossing edges.
 */

import { MILESTONES, Milestone } from './milestones';
import { CAPABILITY_FAMILIES, CapabilityFamily } from './capabilityFamilies';
import { TESTIMONIALS, Testimonial } from './testimonials';

export interface ConstellationNode {
  index: number;
  id: string;
  label: string;
  title: string;
  description?: string;
  source: string;
  x: number; // Normalized [0, 1]
  y: number; // Normalized [0, 1]
}

export interface ConstellationEdge {
  from: number;
  to: number;
}

export interface ConstellationGraph {
  id: string;
  name: string;
  chapter: number; // Chapter index (1 = Ch2, 2 = Ch3, 5 = Ch6)
  familyIndex?: number;
  familyColor?: string;
  accentColor: string; // Satellite palette accent
  nodeCount: number;
  nodes: ConstellationNode[];
  edges: ConstellationEdge[];
  center: [number, number]; // Center position relative to screen [x, y]
}

// 1. Milestones asterism layout (12 nodes, serpentine path with 2 stabilizing cycles)
const MILESTONE_COORDS: [number, number][] = [
  [0.10, 0.82], // 2014 Founding
  [0.18, 0.65], // 2015-2016 Global Delivery Centre
  [0.32, 0.58], // 2017 HXM
  [0.45, 0.70], // 2018 CX & Second GDC
  [0.58, 0.55], // 2019 SAP Partnership
  [0.48, 0.40], // 2020 Oracle & S/4HANA
  [0.62, 0.35], // 2021 Integration & Cloud
  [0.75, 0.48], // 2022 AI & Clean Core
  [0.85, 0.32], // 2023 Middle East & APAC
  [0.72, 0.18], // 2024 Innovation Lab
  [0.86, 0.14], // 2025 Autonomous Enterprise
  [0.94, 0.28], // 2026 Future Vision
];

const MILESTONE_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5],
  [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11],
  [2, 4], // Cycle 1
  [6, 8], // Cycle 2
];

// 2. Service Families asterism layouts
// Customer Experience (9 nodes)
const CX_COORDS: [number, number][] = [
  [0.12, 0.50], [0.26, 0.28], [0.42, 0.18],
  [0.60, 0.24], [0.78, 0.38], [0.88, 0.55],
  [0.72, 0.75], [0.48, 0.82], [0.28, 0.72],
];
const CX_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5],
  [5, 6], [6, 7], [7, 8], [8, 0],
  [1, 8], [3, 6], // Internal cycles
];

// Core ERP & Platform (6 nodes)
const ERP_COORDS: [number, number][] = [
  [0.20, 0.50], [0.35, 0.22], [0.65, 0.22],
  [0.80, 0.50], [0.65, 0.78], [0.35, 0.78],
];
const ERP_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0],
  [1, 4], // Cross tie
];

// People & Workforce (4 nodes)
const PEOPLE_COORDS: [number, number][] = [
  [0.50, 0.15], [0.82, 0.50], [0.50, 0.85], [0.18, 0.50],
];
const PEOPLE_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [0, 2], // Chord
];

// Data, AI & Supply Chain (6 nodes)
const DATA_AI_COORDS: [number, number][] = [
  [0.15, 0.35], [0.40, 0.18], [0.75, 0.25],
  [0.85, 0.65], [0.55, 0.82], [0.25, 0.70],
];
const DATA_AI_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0],
  [0, 4], // Cross strut
];

// 3. Testimonials asterism layout (9 nodes, constellation of proof)
const TESTIMONIAL_COORDS: [number, number][] = [
  [0.10, 0.55], [0.22, 0.30], [0.42, 0.18],
  [0.65, 0.18], [0.85, 0.32], [0.90, 0.60],
  [0.75, 0.82], [0.50, 0.75], [0.28, 0.78],
];
const TESTIMONIAL_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5],
  [5, 6], [6, 7], [7, 8], [8, 0],
  [2, 7], // Cross arch
];

// Assembly of constellations strictly from data sources
export function getMilestonesConstellation(): ConstellationGraph {
  const nodes: ConstellationNode[] = MILESTONES.map((m: Milestone, idx: number) => ({
    index: idx,
    id: `milestone-${idx}`,
    label: m.year,
    title: m.title,
    description: m.description,
    source: m.source,
    x: MILESTONE_COORDS[idx][0],
    y: MILESTONE_COORDS[idx][1],
  }));

  return {
    id: 'milestones',
    name: 'Milestones (2014 – 2026)',
    chapter: 1, // Chapter 2: Welcome (About)
    accentColor: '#65DCD0',
    nodeCount: nodes.length, // 12
    nodes,
    edges: MILESTONE_EDGES.map(([from, to]) => ({ from, to })),
    center: [0.74, 0.46], // Placed on right half away from text zone [0.06, 0.50]
  };
}

export function getServiceFamilyConstellations(): ConstellationGraph[] {
  const families = CAPABILITY_FAMILIES;
  const layoutData = [
    { coords: CX_COORDS, edges: CX_EDGES, accent: '#1A5CD6' }, // SAP-blue
    { coords: ERP_COORDS, edges: ERP_EDGES, accent: '#F59E0B' }, // Amber
    { coords: PEOPLE_COORDS, edges: PEOPLE_EDGES, accent: '#65DCD0' }, // Cyan
    { coords: DATA_AI_COORDS, edges: DATA_AI_EDGES, accent: '#8B5CF6' }, // Violet
  ];

  return families.map((fam: CapabilityFamily, fIdx: number) => {
    const layout = layoutData[fIdx];
    const nodes: ConstellationNode[] = fam.services.map((svc, sIdx: number) => ({
      index: sIdx,
      id: `${fam.id}-${sIdx}`,
      label: svc.name,
      title: svc.name,
      description: svc.description,
      source: svc.source,
      x: layout.coords[sIdx][0],
      y: layout.coords[sIdx][1],
    }));

    return {
      id: `family-${fam.id}`,
      name: fam.name,
      chapter: 2, // Chapter 3: What We Do
      familyIndex: fIdx,
      familyColor: fam.color,
      accentColor: layout.accent,
      nodeCount: nodes.length, // 9, 6, 4, 6
      nodes,
      edges: layout.edges.map(([from, to]) => ({ from, to })),
      center: [0.75, 0.48], // Placed on right half away from text zone [0.06, 0.50]
    };
  });
}

export function getTestimonialsConstellation(): ConstellationGraph {
  const nodes: ConstellationNode[] = TESTIMONIALS.map((t: Testimonial, idx: number) => ({
    index: idx,
    id: t.id,
    label: t.client,
    title: t.quoteTitle,
    description: t.role ? `${t.client} · ${t.role}` : t.client,
    source: t.source,
    x: TESTIMONIAL_COORDS[idx][0],
    y: TESTIMONIAL_COORDS[idx][1],
  }));

  return {
    id: 'testimonials',
    name: 'Client Testimonials of Proof',
    chapter: 5, // Chapter 6: Proof
    accentColor: '#22A9A2',
    nodeCount: nodes.length, // 9
    nodes,
    edges: TESTIMONIAL_EDGES.map(([from, to]) => ({ from, to })),
    center: [0.50, 0.28], // Upper screen around planet crown away from bottom testimonial plate
  };
}

export const ALL_CONSTELLATIONS: ConstellationGraph[] = [
  getMilestonesConstellation(),
  ...getServiceFamilyConstellations(),
  getTestimonialsConstellation(),
];
