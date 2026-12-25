export interface DomainTheme {
  id: string;
  label: string;
  accentHex: string;
  softBg: string;
  borderTint: string;
  schematicMode: 'journey' | 'core' | 'workforce' | 'supply' | 'fabric';
  storySubtitle: string;
}

export function getDomainTheme(category: string, familyId?: string): DomainTheme {
  const key = `${category} ${familyId || ''}`.toLowerCase();

  if (key.includes('customer') || key.includes('cx') || key.includes('commerce') || key.includes('sales')) {
    return {
      id: 'cx',
      label: 'Customer Experience Architecture',
      accentHex: '#08766E',
      softBg: 'rgba(34, 169, 162, 0.08)',
      borderTint: 'rgba(34, 169, 162, 0.28)',
      schematicMode: 'journey',
      storySubtitle: 'Connecting engagement signals, commerce execution, and service resolution.',
    };
  }

  if (key.includes('people') || key.includes('workforce') || key.includes('hr') || key.includes('successfactors')) {
    return {
      id: 'people',
      label: 'Workforce Lifecycle System',
      accentHex: '#0F6E7A',
      softBg: 'rgba(15, 110, 122, 0.08)',
      borderTint: 'rgba(15, 110, 122, 0.28)',
      schematicMode: 'workforce',
      storySubtitle: 'Unifying core HR, payroll governance, talent mobility, and employee self-service.',
    };
  }

  if (key.includes('procurement') || key.includes('supply') || key.includes('ariba') || key.includes('ibp')) {
    return {
      id: 'supply',
      label: 'Connected Value Chain',
      accentHex: '#0A6E65',
      softBg: 'rgba(10, 110, 101, 0.08)',
      borderTint: 'rgba(10, 110, 101, 0.28)',
      schematicMode: 'supply',
      storySubtitle: 'Synchronizing supplier networks, spend controls, and real-time demand planning.',
    };
  }

  if (key.includes('data') || key.includes('ai') || key.includes('integration') || key.includes('btp') || key.includes('analytics')) {
    return {
      id: 'data',
      label: 'Intelligent Data & AI Fabric',
      accentHex: '#0B5E73',
      softBg: 'rgba(11, 94, 115, 0.08)',
      borderTint: 'rgba(11, 94, 115, 0.28)',
      schematicMode: 'fabric',
      storySubtitle: 'Bridging enterprise data pipelines, clean-core extensions, and applied AI.',
    };
  }

  return {
    id: 'core',
    label: 'Clean-Core Enterprise Foundation',
    accentHex: '#08766E',
    softBg: 'rgba(34, 169, 162, 0.08)',
    borderTint: 'rgba(34, 169, 162, 0.28)',
    schematicMode: 'core',
    storySubtitle: 'Modernizing mission-critical ERP operations with disciplined governance.',
  };
}

export interface ExtractedMetric {
  value: string;
  label: string;
  numericPercent?: number;
}

/**
 * Extracts strictly verified percentage or count highlights from real CMS outcome text.
 * Never fabricates numbers. Returns [] if no verified numbers are present.
 */
export function extractVerifiedMetrics(text: string): ExtractedMetric[] {
  if (!text) return [];
  const results: ExtractedMetric[] = [];
  const seen = new Set<string>();

  const patterns: Array<{ regex: RegExp; labelFn: (m: RegExpMatchArray) => string; isPct?: boolean }> = [
    {
      regex: /reduce[d]?\s+(?:hr\s+)?queries\s+by\s+(\d+%)/i,
      labelFn: () => 'HR queries reduced',
      isPct: true,
    },
    {
      regex: /(\d+%)\s+reduction\s+in\s+transaction\s+time/i,
      labelFn: () => 'Transaction time reduced',
      isPct: true,
    },
    {
      regex: /time\s+to\s+hire[^.]*?improved\s+by\s+(\d+%)/i,
      labelFn: () => 'Time to hire improved',
      isPct: true,
    },
    {
      regex: /(\d{1,3}(?:,\d{3})+\+?)\s+([a-zA-Z-]+\s+workers|employees|users)/i,
      labelFn: (m) => m[2].replace(/^\w/, (c) => c.toUpperCase()),
      isPct: false,
    },
    {
      regex: /(\d+%)\s+(reduction|improvement|increase|faster|savings)/i,
      labelFn: (m) => `Measured ${m[2].toLowerCase()}`,
      isPct: true,
    },
    {
      regex: /(?:by|up\s+to)\s+(\d+%)\b/i,
      labelFn: () => 'Verified impact',
      isPct: true,
    },
  ];

  for (const { regex, labelFn, isPct } of patterns) {
    const match = text.match(regex);
    if (match && match[1] && !seen.has(match[1])) {
      seen.add(match[1]);
      const numeric = isPct ? Number.parseFloat(match[1].replace('%', '')) : undefined;
      results.push({
        value: match[1],
        label: labelFn(match),
        numericPercent: numeric && numeric > 0 && numeric <= 100 ? numeric : undefined,
      });
    }
    if (results.length >= 3) break;
  }

  return results;
}

/**
 * Truncates text cleanly on a word boundary without cutting mid-word.
 */
export function conciseExcerpt(text: string, maxLen = 150): string {
  const clean = (text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced).replace(/[,;:.\s]+$/, '')}…`;
}

/**
 * Returns a crisp headline from a case study title or first short sentence,
 * never returning a multi-sentence wall of text.
 */
export function conciseCaseHeadline(title: string, outcome?: string | null): string {
  const cleanTitle = (title || '').replace(/\s+/g, ' ').trim();
  if (cleanTitle && cleanTitle.length <= 72 && !/case study$/i.test(cleanTitle)) {
    return cleanTitle;
  }
  const cleanOutcome = (outcome || '').replace(/\s+/g, ' ').trim();
  if (cleanOutcome) {
    const firstSentence = cleanOutcome.split(/(?<=[.!?])\s+/)[0] || cleanOutcome;
    if (firstSentence.length <= 92) return firstSentence;
    return conciseExcerpt(firstSentence, 84);
  }
  return cleanTitle || 'Enterprise transformation outcome';
}
