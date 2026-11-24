/**
 * Real Astronomical Constellations — Data-Driven Cosmic Sky (v5.8 Distant & Subtle)
 * Authentic, non-branching astronomical asterisms positioned in the deep celestial sky:
 * - Orion (The Hunter)
 * - Ursa Major (The Big Dipper / Plough)
 * - Cygnus (The Northern Cross)
 * - Cassiopeia (The Queen)
 * - Pegasus (The Great Square)
 * - Taurus (The Bull & Pleiades)
 * - Leo (The Lion)
 * - Canis Major (The Great Dog & Sirius)
 * - Ursa Minor (The Little Dipper & Polaris)
 *
 * Descriptions removed per design request. Nodes are clean celestial coordinates.
 */

import { MILESTONES, Milestone } from './milestones';
import { CAPABILITY_FAMILIES } from './capabilityFamilies';
import { TESTIMONIALS, Testimonial } from './testimonials';

export interface ConstellationNode {
  index: number;
  id: string;
  label: string;
  title: string;
  source: string;
  x: number; // Normalized [0, 1] relative to asterism bounding box
  y: number; // Normalized [0, 1] relative to asterism bounding box
  magnitude: number; // Visual apparent magnitude
  colorHex: string; // Astronomical spectral class color
  isMajor?: boolean; // True for 1st-magnitude stars
}

export interface ConstellationEdge {
  from: number;
  to: number;
}

export interface ConstellationGraph {
  id: string;
  name: string;
  astronomicalName: string;
  chapter: number; // Chapter index
  scrollRange: [number, number]; // [scrollStart, scrollEnd]
  familyIndex?: number;
  familyColor?: string;
  accentColor: string; // Signature satellite/brand accent
  nodeCount: number;
  nodes: ConstellationNode[];
  edges: ConstellationEdge[];
  center: [number, number]; // Screen center [x, y]
  scaleMultiplier?: number;
}

// 1. Orion (The Hunter) — Hourglass Hunter in Upper-Right Sky [0.72, 0.24]
export function getOrionConstellation(): ConstellationGraph {
  const nodes: ConstellationNode[] = [
    { index: 0, id: 'orion-betelgeuse', label: 'Betelgeuse', title: 'Betelgeuse', source: 'IAU catalog', x: 0.32, y: 0.76, magnitude: 0.5, colorHex: '#FFAF78', isMajor: true },
    { index: 1, id: 'orion-bellatrix', label: 'Bellatrix', title: 'Bellatrix', source: 'IAU catalog', x: 0.68, y: 0.72, magnitude: 1.6, colorHex: '#94DCFA', isMajor: true },
    { index: 2, id: 'orion-rigel', label: 'Rigel', title: 'Rigel', source: 'IAU catalog', x: 0.70, y: 0.18, magnitude: 0.1, colorHex: '#B8E6FF', isMajor: true },
    { index: 3, id: 'orion-saiph', label: 'Saiph', title: 'Saiph', source: 'IAU catalog', x: 0.30, y: 0.16, magnitude: 2.1, colorHex: '#A8D8F0', isMajor: false },
    { index: 4, id: 'orion-alnitak', label: 'Alnitak', title: 'Alnitak', source: 'IAU catalog', x: 0.44, y: 0.49, magnitude: 1.8, colorHex: '#D8F6F4', isMajor: true },
    { index: 5, id: 'orion-alnilam', label: 'Alnilam', title: 'Alnilam', source: 'IAU catalog', x: 0.50, y: 0.50, magnitude: 1.7, colorHex: '#E0FCFF', isMajor: true },
    { index: 6, id: 'orion-mintaka', label: 'Mintaka', title: 'Mintaka', source: 'IAU catalog', x: 0.56, y: 0.51, magnitude: 2.2, colorHex: '#D0F4F2', isMajor: false },
    { index: 7, id: 'orion-meissa', label: 'Meissa', title: 'Meissa', source: 'IAU catalog', x: 0.50, y: 0.88, magnitude: 3.5, colorHex: '#A0D0E8', isMajor: false },
    { index: 8, id: 'orion-hatsya', label: 'Hatsya', title: 'Hatsya', source: 'IAU catalog', x: 0.50, y: 0.34, magnitude: 2.8, colorHex: '#70E6DC', isMajor: false },
    { index: 9, id: 'orion-tabit', label: 'Tabit', title: 'Tabit', source: 'IAU catalog', x: 0.82, y: 0.58, magnitude: 3.2, colorHex: '#D0E8E4', isMajor: false },
    { index: 10, id: 'orion-pi2', label: 'π2 Orionis', title: 'π2 Orionis', source: 'IAU catalog', x: 0.80, y: 0.70, magnitude: 4.3, colorHex: '#A8D8D2', isMajor: false },
    { index: 11, id: 'orion-pi4', label: 'π4 Orionis', title: 'π4 Orionis', source: 'IAU catalog', x: 0.81, y: 0.46, magnitude: 3.7, colorHex: '#B8E0DC', isMajor: false },
  ];

  const edges: ConstellationEdge[] = [
    { from: 4, to: 5 }, // Alnitak -> Alnilam (Straight Belt)
    { from: 5, to: 6 }, // Alnilam -> Mintaka
    { from: 0, to: 1 }, // Betelgeuse -> Bellatrix (Horizontal Shoulder Bar)
    { from: 4, to: 0 }, // Alnitak -> Betelgeuse (Left Torso)
    { from: 6, to: 1 }, // Mintaka -> Bellatrix (Right Torso)
    { from: 0, to: 7 }, // Betelgeuse -> Meissa (Head top)
    { from: 7, to: 1 }, // Meissa -> Bellatrix
    { from: 4, to: 3 }, // Alnitak -> Saiph (Left Leg)
    { from: 6, to: 2 }, // Mintaka -> Rigel (Right Leg)
    { from: 3, to: 2 }, // Saiph -> Rigel (Horizontal Foot Base)
    { from: 5, to: 8 }, // Alnilam -> Hatsya (Vertical Sword hanging straight down)
    { from: 1, to: 9 }, // Bellatrix -> Tabit (Arm to Shield)
    { from: 10, to: 9 }, // Shield arc
    { from: 9, to: 11 },
  ];

  return {
    id: 'orion',
    name: 'Orion (The Hunter)',
    astronomicalName: 'Orion (The Hunter)',
    chapter: 0,
    scrollRange: [0.00, 0.12],
    accentColor: '#65DCD0',
    nodeCount: nodes.length,
    nodes,
    edges,
    center: [0.72, 0.24],
    scaleMultiplier: 0.65,
  };
}

// 2. Ursa Major (The Big Dipper / Plough) — Iconic Ladle / Scoop [0.66, 0.46]
export function getUrsaMajorConstellation(): ConstellationGraph {
  const starData = [
    { name: 'Alkaid', bayer: 'η UMa', x: 0.08, y: 0.74, mag: 1.8, col: '#98DCFA', major: true },
    { name: 'Mizar', bayer: 'ζ UMa', x: 0.22, y: 0.64, mag: 2.2, col: '#D4F0F8', major: false },
    { name: 'Alioth', bayer: 'ε UMa', x: 0.38, y: 0.54, mag: 1.7, col: '#E8F6FA', major: true },
    { name: 'Megrez', bayer: 'δ UMa', x: 0.52, y: 0.46, mag: 3.3, col: '#D0E8F0', major: false },
    { name: 'Phecda', bayer: 'γ UMa', x: 0.50, y: 0.22, mag: 2.4, col: '#D4F0F4', major: false },
    { name: 'Merak', bayer: 'β UMa', x: 0.70, y: 0.24, mag: 2.3, col: '#D8F4F8', major: false },
    { name: 'Dubhe', bayer: 'α UMa', x: 0.72, y: 0.48, mag: 1.8, col: '#FFD29E', major: true },
    { name: 'Muscida', bayer: 'ο UMa', x: 0.88, y: 0.64, mag: 3.4, col: '#FFCCA0', major: false },
    { name: 'Talitha', bayer: 'ι UMa', x: 0.84, y: 0.82, mag: 3.1, col: '#D0EAF0', major: false },
    { name: 'Tania Borealis', bayer: 'λ UMa', x: 0.40, y: 0.12, mag: 3.4, col: '#D4E8EE', major: false },
    { name: 'Tania Australis', bayer: 'μ UMa', x: 0.34, y: 0.06, mag: 3.0, col: '#FFCCA8', major: false },
    { name: 'Alula Australis', bayer: 'ξ UMa', x: 0.60, y: 0.10, mag: 3.8, col: '#F0DEBA', major: false },
  ];

  const nodes: ConstellationNode[] = MILESTONES.map((m: Milestone, idx: number) => {
    const star = starData[idx] || starData[starData.length - 1];
    return {
      index: idx,
      id: `milestone-${idx}`,
      label: m.year,
      title: m.title,
      source: m.source,
      x: star.x,
      y: star.y,
      magnitude: star.mag,
      colorHex: star.col,
      isMajor: star.major,
    };
  });

  const edges: ConstellationEdge[] = [
    { from: 0, to: 1 }, // Alkaid -> Mizar (Curved Handle)
    { from: 1, to: 2 }, // Mizar -> Alioth
    { from: 2, to: 3 }, // Alioth -> Megrez (Handle meets Bowl)
    { from: 3, to: 6 }, // Megrez -> Dubhe (Bowl Top Rim)
    { from: 6, to: 5 }, // Dubhe -> Merak (Outer Pointer Wall)
    { from: 5, to: 4 }, // Merak -> Phecda (Bowl Bottom)
    { from: 4, to: 3 }, // Phecda -> Megrez (Inner Bowl Wall)
    { from: 6, to: 7 }, // Dubhe -> Muscida
    { from: 7, to: 8 }, // Muscida -> Talitha
    { from: 4, to: 9 }, // Phecda -> Tania
    { from: 9, to: 10 },
    { from: 5, to: 11 },
  ];

  return {
    id: 'ursamajor',
    name: 'Ursa Major (The Big Dipper / Milestones)',
    astronomicalName: 'Ursa Major (The Big Dipper / Plough)',
    chapter: 1,
    scrollRange: [0.12, 0.22],
    accentColor: '#65DCD0',
    nodeCount: nodes.length,
    nodes,
    edges,
    center: [0.66, 0.46],
    scaleMultiplier: 0.65,
  };
}

// 3. Cygnus (The Northern Cross) — Symmetrical Soaring Cross [0.76, 0.36]
export function getCygnusConstellation(): ConstellationGraph {
  const fam = CAPABILITY_FAMILIES[0];
  const starData = [
    { name: 'Deneb', bayer: 'α Cyg', x: 0.50, y: 0.88, mag: 1.25, col: '#BCE4F8', major: true },
    { name: 'Sadr', bayer: 'γ Cyg', x: 0.50, y: 0.54, mag: 2.2, col: '#F4F0DC', major: true },
    { name: 'Albireo', bayer: 'β Cyg', x: 0.50, y: 0.10, mag: 3.1, col: '#FFBA64', major: false },
    { name: 'Gienah', bayer: 'ε Cyg', x: 0.12, y: 0.54, mag: 2.5, col: '#D0EAF4', major: false },
    { name: 'Fawaris', bayer: 'δ Cyg', x: 0.88, y: 0.54, mag: 2.9, col: '#CCE4F0', major: false },
    { name: 'Rukh', bayer: 'κ Cyg', x: 0.70, y: 0.54, mag: 3.8, col: '#C4E0EE', major: false },
    { name: 'Aljanah', bayer: 'η Cyg', x: 0.30, y: 0.54, mag: 3.9, col: '#BEDCE8', major: false },
    { name: 'Azelfafage', bayer: 'π1 Cyg', x: 0.94, y: 0.70, mag: 4.6, col: '#B0D4E0', major: false },
    { name: 'B Cyg', bayer: 'ω Cyg', x: 0.08, y: 0.66, mag: 4.8, col: '#A8CCE0', major: false },
  ];

  const nodes: ConstellationNode[] = fam.services.map((svc, idx: number) => {
    const star = starData[idx] || starData[starData.length - 1];
    return {
      index: idx,
      id: `${fam.id}-${idx}`,
      label: svc.name,
      title: svc.name,
      source: svc.source,
      x: star.x,
      y: star.y,
      magnitude: star.mag,
      colorHex: star.col,
      isMajor: star.major,
    };
  });

  const edges: ConstellationEdge[] = [
    { from: 0, to: 1 }, // Deneb -> Sadr (Spine top)
    { from: 1, to: 2 }, // Sadr -> Albireo (Spine bottom)
    { from: 6, to: 1 }, // Aljanah -> Sadr (Left inner wing)
    { from: 1, to: 5 }, // Sadr -> Rukh (Right inner wing)
    { from: 3, to: 6 }, // Gienah -> Aljanah (Left outer wing)
    { from: 5, to: 4 }, // Rukh -> Fawaris (Right outer wing)
    { from: 4, to: 7 }, // Fawaris -> Azelfafage
    { from: 3, to: 8 }, // Gienah -> B Cyg
  ];

  return {
    id: `family-${fam.id}`,
    name: 'Cygnus (The Northern Cross)',
    astronomicalName: 'Cygnus (The Northern Cross)',
    chapter: 2,
    familyIndex: 0,
    familyColor: fam.color,
    accentColor: '#1A5CD6',
    scrollRange: [0.21, 0.28],
    nodeCount: nodes.length,
    nodes,
    edges,
    center: [0.76, 0.36],
    scaleMultiplier: 0.65,
  };
}

// 4. Cassiopeia (The Queen) — Pure 4-Segment "W" Zig-Zag [0.68, 0.20]
export function getCassiopeiaConstellation(): ConstellationGraph {
  const fam = CAPABILITY_FAMILIES[1];
  const starData = [
    { name: 'Caph', bayer: 'β Cas', x: 0.10, y: 0.70, mag: 2.2, col: '#E0F4FC', major: false },
    { name: 'Schedar', bayer: 'α Cas', x: 0.30, y: 0.24, mag: 2.2, col: '#FFC88A', major: true },
    { name: 'Navi', bayer: 'γ Cas', x: 0.50, y: 0.62, mag: 2.1, col: '#A8E2FA', major: true },
    { name: 'Ruchbah', bayer: 'δ Cas', x: 0.70, y: 0.26, mag: 2.7, col: '#D8F0F8', major: false },
    { name: 'Segin', bayer: 'ε Cas', x: 0.90, y: 0.68, mag: 3.3, col: '#BCE8F8', major: false },
    { name: 'Achird', bayer: 'η Cas', x: 0.40, y: 0.44, mag: 3.4, col: '#FFDC9E', major: false },
  ];

  const nodes: ConstellationNode[] = fam.services.map((svc, idx: number) => {
    const star = starData[idx] || starData[starData.length - 1];
    return {
      index: idx,
      id: `${fam.id}-${idx}`,
      label: svc.name,
      title: svc.name,
      source: svc.source,
      x: star.x,
      y: star.y,
      magnitude: star.mag,
      colorHex: star.col,
      isMajor: star.major,
    };
  });

  const edges: ConstellationEdge[] = [
    { from: 0, to: 1 }, // Caph -> Schedar (\)
    { from: 1, to: 2 }, // Schedar -> Navi (/)
    { from: 2, to: 3 }, // Navi -> Ruchbah (\)
    { from: 3, to: 4 }, // Ruchbah -> Segin (/)
    { from: 1, to: 5 }, // Schedar -> Achird
  ];

  return {
    id: `family-${fam.id}`,
    name: 'Cassiopeia (The Queen)',
    astronomicalName: 'Cassiopeia (The Queen)',
    chapter: 2,
    familyIndex: 1,
    familyColor: fam.color,
    accentColor: '#F59E0B',
    scrollRange: [0.28, 0.35],
    nodeCount: nodes.length,
    nodes,
    edges,
    center: [0.68, 0.20],
    scaleMultiplier: 0.65,
  };
}

// 5. Pegasus (The Great Square) — Celestial Square [0.74, 0.48]
export function getPegasusConstellation(): ConstellationGraph {
  const fam = CAPABILITY_FAMILIES[2];
  const starData = [
    { name: 'Markab', bayer: 'α Peg', x: 0.25, y: 0.28, mag: 2.5, col: '#D8F0F8', major: false },
    { name: 'Scheat', bayer: 'β Peg', x: 0.25, y: 0.74, mag: 2.4, col: '#FFBE78', major: true },
    { name: 'Alpheratz', bayer: 'α And', x: 0.75, y: 0.74, mag: 2.1, col: '#A8E4FF', major: true },
    { name: 'Algenib', bayer: 'γ Peg', x: 0.75, y: 0.28, mag: 2.8, col: '#BCE4F8', major: false },
  ];

  const nodes: ConstellationNode[] = fam.services.map((svc, idx: number) => {
    const star = starData[idx] || starData[starData.length - 1];
    return {
      index: idx,
      id: `${fam.id}-${idx}`,
      label: svc.name,
      title: svc.name,
      source: svc.source,
      x: star.x,
      y: star.y,
      magnitude: star.mag,
      colorHex: star.col,
      isMajor: star.major,
    };
  });

  const edges: ConstellationEdge[] = [
    { from: 0, to: 1 },
    { from: 1, to: 2 },
    { from: 2, to: 3 },
    { from: 3, to: 0 },
  ];

  return {
    id: `family-${fam.id}`,
    name: 'Pegasus (The Great Square)',
    astronomicalName: 'Pegasus (The Great Square)',
    chapter: 2,
    familyIndex: 2,
    familyColor: fam.color,
    accentColor: '#65DCD0',
    scrollRange: [0.35, 0.41],
    nodeCount: nodes.length,
    nodes,
    edges,
    center: [0.74, 0.48],
    scaleMultiplier: 0.60,
  };
}

// 6. Taurus (The Bull & Pleiades) — Sharp V-Snout & Long Horns [0.74, 0.52]
export function getTaurusConstellation(): ConstellationGraph {
  const fam = CAPABILITY_FAMILIES[3];
  const starData = [
    { name: 'Aldebaran', bayer: 'α Tau', x: 0.38, y: 0.34, mag: 0.8, col: '#FF9854', major: true },
    { name: 'Elnath', bayer: 'β Tau', x: 0.74, y: 0.86, mag: 1.6, col: '#A8DCF8', major: true },
    { name: 'Tianguan', bayer: 'ζ Tau', x: 0.84, y: 0.44, mag: 3.0, col: '#98D0EA', major: false },
    { name: 'Ain', bayer: 'ε Tau', x: 0.32, y: 0.56, mag: 3.5, col: '#FFCC8C', major: false },
    { name: 'Hyadum', bayer: 'γ Tau', x: 0.20, y: 0.42, mag: 3.6, col: '#FFD49A', major: false },
    { name: 'Alcyone', bayer: 'η Tau (Pleiades)', x: 0.12, y: 0.76, mag: 2.8, col: '#80E8FF', major: false },
  ];

  const nodes: ConstellationNode[] = fam.services.map((svc, idx: number) => {
    const star = starData[idx] || starData[starData.length - 1];
    return {
      index: idx,
      id: `${fam.id}-${idx}`,
      label: svc.name,
      title: svc.name,
      source: svc.source,
      x: star.x,
      y: star.y,
      magnitude: star.mag,
      colorHex: star.col,
      isMajor: star.major,
    };
  });

  const edges: ConstellationEdge[] = [
    { from: 4, to: 0 }, // Hyadum -> Aldebaran
    { from: 4, to: 3 }, // Hyadum -> Ain
    { from: 0, to: 3 }, // Aldebaran -> Ain
    { from: 3, to: 1 }, // Ain -> Elnath (Long Horn)
    { from: 0, to: 2 }, // Aldebaran -> Tianguan (Long Horn)
    { from: 3, to: 5 }, // Ain -> Pleiades
  ];

  return {
    id: `family-${fam.id}`,
    name: 'Taurus (The Bull & Pleiades)',
    astronomicalName: 'Taurus (The Bull & Pleiades)',
    chapter: 2,
    familyIndex: 3,
    familyColor: fam.color,
    accentColor: '#8B5CF6',
    scrollRange: [0.41, 0.48],
    nodeCount: nodes.length,
    nodes,
    edges,
    center: [0.74, 0.52],
    scaleMultiplier: 0.65,
  };
}

// 7. Leo (The Lion) — Sickle Mane & Trapeze Body [0.68, 0.42]
export function getLeoConstellation(): ConstellationGraph {
  const nodes: ConstellationNode[] = [
    { index: 0, id: 'leo-regulus', label: 'Regulus', title: 'Regulus', source: 'IAU catalog', x: 0.62, y: 0.22, magnitude: 1.4, colorHex: '#B8E4FF', isMajor: true },
    { index: 1, id: 'leo-algieba', label: 'Algieba', title: 'Algieba', source: 'IAU catalog', x: 0.60, y: 0.48, magnitude: 2.0, colorHex: '#FFD088', isMajor: true },
    { index: 2, id: 'leo-adhafera', label: 'Adhafera', title: 'Adhafera', source: 'IAU catalog', x: 0.70, y: 0.68, magnitude: 3.4, colorHex: '#E0F0F8', isMajor: false },
    { index: 3, id: 'leo-rasalas', label: 'Rasalas', title: 'Rasalas', source: 'IAU catalog', x: 0.78, y: 0.58, magnitude: 3.9, colorHex: '#FFAE6A', isMajor: false },
    { index: 4, id: 'leo-zosma', label: 'Zosma', title: 'Zosma', source: 'IAU catalog', x: 0.32, y: 0.52, magnitude: 2.6, colorHex: '#DCE8F0', isMajor: false },
    { index: 5, id: 'leo-denebola', label: 'Denebola', title: 'Denebola', source: 'IAU catalog', x: 0.10, y: 0.42, magnitude: 2.1, colorHex: '#D0ECF8', isMajor: false },
    { index: 6, id: 'leo-chertan', label: 'Chertan', title: 'Chertan', source: 'IAU catalog', x: 0.34, y: 0.28, magnitude: 3.3, colorHex: '#CCE0EE', isMajor: false },
  ];

  const edges: ConstellationEdge[] = [
    { from: 0, to: 1 }, // Regulus -> Algieba (Sickle Base)
    { from: 1, to: 2 }, // Algieba -> Adhafera (Sickle Curve)
    { from: 2, to: 3 }, // Adhafera -> Rasalas (Sickle Nose)
    { from: 1, to: 4 }, // Algieba -> Zosma (Back Spine)
    { from: 4, to: 5 }, // Zosma -> Denebola (Tail)
    { from: 4, to: 6 }, // Zosma -> Chertan (Hind Rump)
    { from: 6, to: 0 }, // Chertan -> Regulus (Underbelly closing trapeze)
  ];

  return {
    id: 'leo',
    name: 'Leo (The Lion)',
    astronomicalName: 'Leo (The Lion)',
    chapter: 3,
    scrollRange: [0.48, 0.63],
    accentColor: '#F59E0B',
    nodeCount: nodes.length,
    nodes,
    edges,
    center: [0.68, 0.42],
    scaleMultiplier: 0.65,
  };
}

// 8. Canis Major (The Great Dog & Sirius) — Diamond Apex of Sirius [0.50, 0.24]
export function getCanisMajorConstellation(): ConstellationGraph {
  const starData = [
    { name: 'Sirius', bayer: 'α CMa', x: 0.50, y: 0.88, mag: -1.46, col: '#E0F8FF', major: true },
    { name: 'Mirzam', bayer: 'β CMa', x: 0.28, y: 0.72, mag: 2.0, col: '#BCE8F8', major: true },
    { name: 'Muliphein', bayer: 'γ CMa', x: 0.66, y: 0.74, mag: 4.1, col: '#B0D8EA', major: false },
    { name: 'Wezen', bayer: 'δ CMa', x: 0.54, y: 0.44, mag: 1.8, col: '#FFF0D0', major: true },
    { name: 'Adhara', bayer: 'ε CMa', x: 0.38, y: 0.24, mag: 1.5, col: '#CCE8F8', major: true },
    { name: 'Furud', bayer: 'ζ CMa', x: 0.22, y: 0.12, mag: 3.0, col: '#BCD8EC', major: false },
    { name: 'Aludra', bayer: 'η CMa', x: 0.72, y: 0.26, mag: 2.4, col: '#D8EEF8', major: false },
    { name: 'Sirius B', bayer: 'CMa Torso', x: 0.52, y: 0.62, mag: 4.2, col: '#A8DCEE', major: false },
    { name: 'Murzim B', bayer: 'CMa Forepaw', x: 0.14, y: 0.54, mag: 4.5, col: '#9AD6E6', major: false },
  ];

  const nodes: ConstellationNode[] = TESTIMONIALS.map((t: Testimonial, idx: number) => {
    const star = starData[idx] || starData[starData.length - 1];
    return {
      index: idx,
      id: t.id,
      label: t.client,
      title: t.client,
      source: t.source,
      x: star.x,
      y: star.y,
      magnitude: star.mag,
      colorHex: star.col,
      isMajor: star.major,
    };
  });

  const edges: ConstellationEdge[] = [
    { from: 0, to: 1 }, // Sirius -> Mirzam
    { from: 0, to: 2 }, // Sirius -> Muliphein
    { from: 1, to: 8 }, // Mirzam -> Paw
    { from: 2, to: 7 }, // Muliphein -> Heart
    { from: 7, to: 3 }, // Heart -> Wezen
    { from: 3, to: 4 }, // Wezen -> Adhara
    { from: 4, to: 5 }, // Adhara -> Furud
    { from: 3, to: 6 }, // Wezen -> Aludra
  ];

  return {
    id: 'testimonials',
    name: 'Canis Major (The Great Dog & Sirius)',
    astronomicalName: 'Canis Major (The Great Dog & Sirius)',
    chapter: 5,
    scrollRange: [0.63, 0.76],
    accentColor: '#22A9A2',
    nodeCount: nodes.length,
    nodes,
    edges,
    center: [0.50, 0.24],
    scaleMultiplier: 0.65,
  };
}

// 9. Ursa Minor (The Little Dipper & Polaris) — Inverted Ladle [0.70, 0.34]
export function getUrsaMinorConstellation(): ConstellationGraph {
  const nodes: ConstellationNode[] = [
    { index: 0, id: 'polaris', label: 'Polaris', title: 'Polaris', source: 'IAU catalog', x: 0.16, y: 0.84, magnitude: 2.0, colorHex: '#FFF4DC', isMajor: true },
    { index: 1, id: 'yildun', label: 'Yildun', title: 'Yildun', source: 'IAU catalog', x: 0.28, y: 0.70, magnitude: 4.3, colorHex: '#D8ECF4', isMajor: false },
    { index: 2, id: 'urodelus', label: 'Urodelus', title: 'Urodelus', source: 'IAU catalog', x: 0.40, y: 0.56, magnitude: 4.2, colorHex: '#CFE6F0', isMajor: false },
    { index: 3, id: 'anwar', label: 'Anwar al Farkadain', title: 'Anwar', source: 'IAU catalog', x: 0.52, y: 0.50, magnitude: 4.9, colorHex: '#C4E0EC', isMajor: false },
    { index: 4, id: 'akhfa', label: 'Akhfa al Farkadain', title: 'Akhfa', source: 'IAU catalog', x: 0.50, y: 0.28, magnitude: 4.3, colorHex: '#CEE4EE', isMajor: false },
    { index: 5, id: 'pherkad', label: 'Pherkad', title: 'Pherkad', source: 'IAU catalog', x: 0.72, y: 0.30, magnitude: 3.0, colorHex: '#D8EFF8', isMajor: false },
    { index: 6, id: 'kochab', label: 'Kochab', title: 'Kochab', source: 'IAU catalog', x: 0.74, y: 0.54, magnitude: 2.1, colorHex: '#FFB870', isMajor: true },
  ];

  const edges: ConstellationEdge[] = [
    { from: 0, to: 1 }, // Polaris -> Yildun
    { from: 1, to: 2 }, // Yildun -> Urodelus
    { from: 2, to: 3 }, // Urodelus -> Anwar (Handle to Bowl)
    { from: 3, to: 6 }, // Anwar -> Kochab (Top rim)
    { from: 6, to: 5 }, // Kochab -> Pherkad (Outer rim)
    { from: 5, to: 4 }, // Pherkad -> Akhfa (Bottom rim)
    { from: 4, to: 3 }, // Akhfa -> Anwar (Closing scoop)
  ];

  return {
    id: 'ursaminor',
    name: 'Ursa Minor (The Little Dipper & Polaris)',
    astronomicalName: 'Ursa Minor (The Little Dipper & Polaris)',
    chapter: 7,
    scrollRange: [0.76, 0.96],
    accentColor: '#65DCD0',
    nodeCount: nodes.length,
    nodes,
    edges,
    center: [0.70, 0.34],
    scaleMultiplier: 0.60,
  };
}

export const ALL_CONSTELLATIONS: ConstellationGraph[] = [
  getOrionConstellation(),
  getUrsaMajorConstellation(),
  getCygnusConstellation(),
  getCassiopeiaConstellation(),
  getPegasusConstellation(),
  getTaurusConstellation(),
  getLeoConstellation(),
  getCanisMajorConstellation(),
  getUrsaMinorConstellation(),
];
