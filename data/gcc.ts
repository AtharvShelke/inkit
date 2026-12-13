export interface GCCProgram {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  targetAudience: string;
  locations: string[];
  pillars: { title: string; desc: string }[];
  curriculum: string[];
  outcomes: string[];
}

export const gccData = {
  headline: 'Global Competency Centre (GCC)',
  tagline: 'Nurturing the Next Generation of Global Technology Leaders',
  overview: 'The Global Competency Centre at INK IT Solutions is an international engineering initiative designed to cultivate elite technological talent across Australia, Malaysia, and India. Spanning an intensive 2+ year development trajectory, GCC bridges the gap between academic computer science theory and mission-critical enterprise SAP & Cloud engineering.',
  stats: [
    { value: '2+ Years', label: 'Structured Mentorship Program' },
    { value: '3 Countries', label: 'Global Cross-Rotation' },
    { value: '100%', label: 'Hands-on Production ERP Exposure' },
    { value: 'SAP & Cloud', label: 'Core Engineering Focus' }
  ],
  programs: [
    {
      id: 'young-talent-program',
      title: 'Young Talent Program (YTP)',
      subtitle: 'Fast-Track Career Acceleration for Exceptional STEM Graduates',
      description: 'The YTP is an exclusive, high-rigor talent accelerator welcoming recent university graduates and final-year students into live enterprise software delivery teams.',
      duration: '2 Years Full-Time',
      targetAudience: 'Recent graduates and final-year university students in Computer Science, Software Engineering, and Information Systems.',
      locations: ['Melbourne, Australia', 'Kuala Lumpur, Malaysia', 'Bengaluru & Jaipur, India'],
      pillars: [
        {
          title: 'Direct Enterprise Immersion',
          desc: 'Work directly on live enterprise client projects under the mentorship of Senior Enterprise Architects.'
        },
        {
          title: 'SAP & Cloud Certification',
          desc: 'Fully sponsored official certifications across SAP BTP, S/4HANA, SuccessFactors, and Cloud Architecture.'
        },
        {
          title: 'Cross-Border Delivery',
          desc: 'Opportunities for international rotational deployments between our Australian headquarters and Asian delivery centers.'
        }
      ],
      curriculum: [
        'Enterprise Clean Core Architecture & Extensibility',
        'SAP Business Technology Platform (BTP) & Cloud Foundry',
        'TypeScript, React 19, Node.js, and Modern Web Primitives',
        'Enterprise Generative AI & SAP Joule Orchestration',
        'Agile Software Development, CI/CD, and DevOps Pipelines',
        'Executive Client Communication & Technical Consulting'
      ],
      outcomes: [
        'Associate Enterprise Consultant / Cloud Software Engineer Role',
        'Official SAP Gold Partner Certified Credentials',
        'Demonstrated portfolio of live production enterprise deliveries'
      ]
    },
    {
      id: 'discoverr-ai-incubation',
      title: 'Discoverr.AI Incubation Program',
      subtitle: 'Fostering Enterprise AI Startups and Innovative Product IP',
      description: 'The Discoverr.AI Incubation Center supports student innovators, researchers, and technical founders in building commercial-grade enterprise AI applications backed by INK IT Solutions’ capital, infrastructure, and enterprise client network.',
      duration: '12 Months Structured Incubation',
      targetAudience: 'Third-year, final-year, and postgraduate technologists with ambitious enterprise AI ideas.',
      locations: ['Melbourne Hub', 'Bengaluru Innovation Lab', 'Hybrid Global'],
      pillars: [
        {
          title: 'Enterprise Architecture Support',
          desc: 'Guidance from veteran systems architects on integrating AI agents into established Fortune 500 ERP ecosystems.'
        },
        {
          title: 'Hyperscaler Compute & API Access',
          desc: 'Sponsored compute credits, high-speed GPUs, and SAP BTP Generative AI Hub enterprise API access.'
        },
        {
          title: 'Enterprise Go-to-Market',
          desc: 'Direct introductions to our portfolio of 50+ enterprise clients for pilot validation and commercial licensing.'
        }
      ],
      curriculum: [
        'Generative AI Agent Architectures & Autonomous Workflows',
        'Enterprise Data Sovereignty, SOC 2, and ISO 27001 Compliance',
        'Venture Modeling, Unit Economics, and B2B Pricing Strategy',
        'Pilot Deployment Scoping and Enterprise SLA Structuring'
      ],
      outcomes: [
        'Commercial Pilot Deployment with Ink IT Enterprise Clients',
        'Access to Seed Capital Funding and Incubator Demo Days',
        'Option for Direct Acquisition or Joint-Venture Licensing'
      ]
    }
  ]
};

