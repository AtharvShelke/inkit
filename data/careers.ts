// Ink IT Solutions — Career Openings & Recruitment Data
// Sourced from authentic Ink IT service practices and global delivery centers

export interface JobOpening {
  id: string;
  slug: string;
  title: string;
  department: string;
  departmentCategory: 'erp' | 'ai-cloud' | 'cx' | 'peoplesoft' | 'qa';
  location: string;
  locationCity: string;
  locationCountry: string;
  workType: 'Hybrid' | 'Remote' | 'On-site';
  experienceLevel: 'Mid-Senior' | 'Senior Lead' | 'Principal Architect';
  experienceYrs: string;
  salaryRange?: string;
  overview: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  isFeatured: boolean;
  postedDate: string;
  status: 'ACTIVE' | 'DRAFT' | 'CLOSED';
}

export const CAREER_BENEFITS = [
  {
    title: 'Clean Core & Cloud Innovation',
    description: 'Work on production enterprise architectures with zero-modification Clean Core paradigms, SAP S/4HANA Private Cloud, and BTP.',
    icon: 'Layers',
  },
  {
    title: 'Global Delivery Network',
    description: 'Collaborate with teams across Melbourne HQ, Adelaide, Kuala Lumpur, Bengaluru, Hyderabad, Noida, Dubai, and the US.',
    icon: 'Globe',
  },
  {
    title: 'Sponsored Certifications',
    description: 'Full sponsorship for SAP Gold Partner certifications, hyperscaler accreditations (AWS, Azure, GCP), and enterprise AI credentials.',
    icon: 'Award',
  },
  {
    title: 'Work-Life Equilibrium',
    description: 'Empowered hybrid and flexible work models tailored to deliver high-impact client outcomes without burnout.',
    icon: 'Smile',
  },
];

export const INITIAL_JOB_OPENINGS: JobOpening[] = [
  {
    id: 'job-s4hana-arch',
    slug: 'sap-s4hana-lead-architect',
    title: 'SAP S/4HANA Cloud Lead Solution Architect',
    department: 'SAP S/4HANA & Cloud ERP',
    departmentCategory: 'erp',
    location: 'Melbourne, Australia (HQ)',
    locationCity: 'Melbourne',
    locationCountry: 'Australia',
    workType: 'Hybrid',
    experienceLevel: 'Principal Architect',
    experienceYrs: '10+ years',
    salaryRange: 'Competitive Base + Super + Enterprise Bonus',
    overview:
      'We are seeking an experienced SAP S/4HANA Lead Architect to steer complex greenfield and brownfield cloud transformation programs for top-tier ANZ enterprises. You will architect Clean Core extensions using SAP BTP and provide technical advisory to enterprise CTOs.',
    responsibilities: [
      'Lead end-to-end architecture design for S/4HANA Cloud migrations (Public & Private editions).',
      'Enforce Clean Core principles, replacing legacy ABAP modifications with decoupled BTP side-by-side extensions.',
      'Serve as trusted enterprise advisor to client CXOs, steering committees, and delivery leads.',
      'Orchestrate cross-functional teams spanning FICO, SD, MM, and integration streams.',
      'Guide performance engineering, cutover strategy, and hypercare governance.',
    ],
    requirements: [
      'Minimum 10 years of enterprise SAP experience with at least 3 full lifecycle S/4HANA implementations.',
      'Deep mastery of SAP Activate methodology, Business Technology Platform (BTP), and Clean Core paradigms.',
      'Strong client-facing presentation and executive stakeholder management capabilities.',
      'Current SAP Certified Technology Associate or Solution Architect credentials preferred.',
      'Australian permanent residency or valid working rights in Australia.',
    ],
    benefits: [
      'Top-tier executive remuneration package and performance incentive.',
      'Hybrid flexibility with Melbourne CBD / St Kilda Rd collaborative office base.',
      'Direct interaction with SAP Product Engineering and Partner Advisory Councils.',
    ],
    isFeatured: true,
    postedDate: '2026-11-15',
    status: 'ACTIVE',
  },
  {
    id: 'job-btp-joule-ai',
    slug: 'sap-btp-joule-ai-consultant',
    title: 'SAP BTP & Joule AI Senior Consultant',
    department: 'SAP BTP & Enterprise AI',
    departmentCategory: 'ai-cloud',
    location: 'Adelaide, Australia',
    locationCity: 'Adelaide',
    locationCountry: 'Australia',
    workType: 'Hybrid',
    experienceLevel: 'Senior Lead',
    experienceYrs: '6-9 years',
    salaryRange: 'Market Leading + Super',
    overview:
      'Join our high-velocity innovation lab deploying SAP Joule AI copilot extensions, generative workflows on SAP Generative AI Hub, and custom enterprise apps on SAP BTP Cloud Foundry and Kyma.',
    responsibilities: [
      'Develop side-by-side extensions using SAP Cloud Application Programming Model (CAP) with Node.js/TypeScript.',
      'Integrate SAP Joule AI agents and custom generative prompts via SAP AI Core & AI Launchpad.',
      'Design event-driven architectures leveraging SAP Event Mesh and SAP BTP Integration Suite.',
      'Conduct proofs-of-concept (POCs) demonstrating tangible operational ROI for enterprise clients.',
    ],
    requirements: [
      '6+ years in software engineering with 3+ years dedicated to SAP BTP (CAP, UI5/Fiori, HANA Cloud).',
      'Demonstrated experience with AI APIs, LangChain, or LLM application engineering.',
      'Solid command of modern TypeScript, REST, and OData v4 protocols.',
      'Experience deploying on Kubernetes/Kyma or Cloud Foundry.',
    ],
    benefits: [
      'Exposure to bleeding-edge SAP AI initiatives and product previews.',
      'Dedicated R&D budget for continuous learning and hackathons.',
      'Flexible Adelaide hybrid schedule with modern tech gear provided.',
    ],
    isFeatured: true,
    postedDate: '2026-11-18',
    status: 'ACTIVE',
  },
  {
    id: 'job-fsm-lead',
    slug: 'sap-fsm-field-service-lead',
    title: 'SAP FSM & Field Service Solution Lead',
    department: 'CX & Field Operations',
    departmentCategory: 'cx',
    location: 'Kuala Lumpur, Malaysia (Nearshore Hub)',
    locationCity: 'Kuala Lumpur',
    locationCountry: 'Malaysia',
    workType: 'Hybrid',
    experienceLevel: 'Senior Lead',
    experienceYrs: '7+ years',
    salaryRange: 'Attractive Regional Package + Performance Bonus',
    overview:
      'Guide regional enterprise field service digital transformations across APAC. You will configure and optimize SAP Field Service Management (FSM), real-time dispatcher scheduling, and mobile field workforce apps.',
    responsibilities: [
      'Lead design and configuration of SAP FSM, including Master Data sync, Auto-Scheduling, and Crowd Service.',
      'Integrate SAP FSM with SAP S/4HANA CS/PM and C/4HANA Sales & Service Clouds.',
      'Deliver business process blueprints for mobile offline workforce workflows.',
      'Mentor junior consultants across the Malaysia Nearshore Delivery Center.',
    ],
    requirements: [
      '7+ years in enterprise asset management or customer field service systems.',
      'Proven hands-on implementation record with SAP FSM (formerly Coresystems).',
      'Strong understanding of CPI integration flows between FSM and ERP/S4.',
      'Excellent verbal and written English communication skills.',
    ],
    benefits: [
      'Prime work location at Plaza Bukit Jalil, Kuala Lumpur.',
      'Comprehensive regional health coverage for employees and dependents.',
      'Clear career runway to Enterprise Practice Director.',
    ],
    isFeatured: true,
    postedDate: '2026-11-12',
    status: 'ACTIVE',
  },
  {
    id: 'job-successfactors-ec',
    slug: 'sap-successfactors-ec-lead',
    title: 'SAP SuccessFactors Employee Central Lead Consultant',
    department: 'Human Capital Management',
    departmentCategory: 'erp',
    location: 'Bengaluru, India (Offshore Delivery Center)',
    locationCity: 'Bengaluru',
    locationCountry: 'India',
    workType: 'Hybrid',
    experienceLevel: 'Senior Lead',
    experienceYrs: '6-10 years',
    salaryRange: 'Industry Top-Tier + Annual Performance Bonus',
    overview:
      'Lead global enterprise HR transformations on SAP SuccessFactors Employee Central. You will architect global corporate structures, position management, time-off rules, and integrations with third-party payroll engines.',
    responsibilities: [
      'Design corporate data models, MDF objects, business rules, and workflow delegations.',
      'Manage complex global payroll integrations via SAP Cloud Platform Integration (CPI) and Dell Boomi.',
      'Execute client workshops, requirement sign-offs, and delta design documents.',
      'Drive post-implementation hypercare and system optimization audits.',
    ],
    requirements: [
      '6+ years hands-on SuccessFactors experience with at least 3 global Employee Central rollouts.',
      'Certified in SAP SuccessFactors Employee Central (Professional or Associate).',
      'Knowledge of EC Payroll, Time Off, or Benefits modules is a strong advantage.',
      'Demonstrated aptitude in troubleshooting XML data models and business rules.',
    ],
    benefits: [
      'Bengaluru HBR Layout modern center with transport support.',
      'Annual overseas project deputation opportunities to ANZ and ME.',
      'Comprehensive health insurance and continuous certification bonuses.',
    ],
    isFeatured: false,
    postedDate: '2026-11-20',
    status: 'ACTIVE',
  },
  {
    id: 'job-peoplesoft-specialist',
    slug: 'peoplesoft-hcm-financials-specialist',
    title: 'Principal PeopleSoft HCM & Financials Specialist',
    department: 'PeopleSoft & Legacy Modernization',
    departmentCategory: 'peoplesoft',
    location: 'Hyderabad, India (Offshore Delivery Center)',
    locationCity: 'Hyderabad',
    locationCountry: 'India',
    workType: 'Hybrid',
    experienceLevel: 'Principal Architect',
    experienceYrs: '8-12 years',
    salaryRange: 'Competitive CTC + Shift Allowance',
    overview:
      'Ink IT Solutions is a renowned global authority in PeopleSoft modernization, test frameworks, and cloud lifts. We need an experienced PeopleSoft expert to lead upgrade cycles, PUM image applications, and fluid UI enhancements.',
    responsibilities: [
      'Oversee PeopleSoft HCM / FSCM 9.2 lifecycle management and PeopleTools 8.59/8.60 upgrades.',
      'Architect Fluid user interfaces, Activity Guides, and Page and Field Configurator enhancements.',
      'Build automated regression test suites using PeopleSoft Test Framework (PTF).',
      'Collaborate with cloud infrastructure teams to optimize Oracle Cloud (OCI) hosting.',
    ],
    requirements: [
      '8+ years in PeopleSoft development with PeopleCode, Application Engine, Integration Broker, and SQR.',
      'Deep hands-on experience with PUM maintenance, Change Assistant, and Elasticsearch.',
      'Proven track record in ANZ or North American client engagement.',
    ],
    benefits: [
      'Premier offshore facility at Fortune 9, Somajiguda, Hyderabad.',
      'Recognition rewards and global delivery leadership track.',
      'Flexible shift schedules with work-from-home allowances.',
    ],
    isFeatured: false,
    postedDate: '2026-11-10',
    status: 'ACTIVE',
  },
  {
    id: 'job-commerce-hybris',
    slug: 'sap-commerce-cloud-developer',
    title: 'Senior SAP Commerce Cloud (Hybris) Developer',
    department: 'CX & Commerce',
    departmentCategory: 'cx',
    location: 'Noida, India (Offshore Center) / Remote',
    locationCity: 'Noida',
    locationCountry: 'India',
    workType: 'Remote',
    experienceLevel: 'Mid-Senior',
    experienceYrs: '5-8 years',
    salaryRange: 'Highly Competitive Remote Package',
    overview:
      'Build resilient, high-throughput B2B and B2C digital commerce experiences using SAP Commerce Cloud (v2211+), Spartacus / Composable Storefront, and headless GraphQL backends.',
    responsibilities: [
      'Customize SAP Commerce Cloud core modules: Backoffice, Solr search, Promotions engine, and Cart/Checkout.',
      'Integrate Commerce with SAP S/4HANA ERP and SAP Customer Data Cloud (Gigya).',
      'Optimize database queries, Solr indexing pipelines, and Cloud Portal CI/CD deployments.',
      'Implement composable storefront Angular components and PWA capabilities.',
    ],
    requirements: [
      '5+ years specializing in Java/Spring and SAP Commerce Cloud (Hybris).',
      'Solid experience with Spartacus / Angular frontend integration or headless APIs.',
      'Understanding of Commerce Cloud CCv2 infrastructure and Azure cloud telemetry.',
    ],
    benefits: [
      '100% remote working flexibility across India.',
      'High-spec MacBook / workstation equipment allowance.',
      'Annual wellness allowance and professional development stipend.',
    ],
    isFeatured: false,
    postedDate: '2026-11-16',
    status: 'ACTIVE',
  },
  {
    id: 'job-cpi-integration',
    slug: 'enterprise-cpi-integration-architect',
    title: 'Enterprise Integration Architect (SAP CPI / BTP)',
    department: 'SAP BTP & Enterprise AI',
    departmentCategory: 'ai-cloud',
    location: 'Dubai, UAE & Riyadh, KSA',
    locationCity: 'Dubai',
    locationCountry: 'UAE',
    workType: 'Hybrid',
    experienceLevel: 'Principal Architect',
    experienceYrs: '9+ years',
    salaryRange: 'Tax-Free Regional Compensation + Relocation / Travel Allowance',
    overview:
      'Lead high-impact cross-platform integration architectures across the Middle East. You will design and govern integration flows between S/4HANA, SuccessFactors, Salesforce, and third-party banking/government gateways using SAP BTP Integration Suite.',
    responsibilities: [
      'Architect robust enterprise integration flows (iFlows) utilizing Groovy scripts, XML/JSON transformers, and standard adapters.',
      'Establish enterprise API management governance, rate-limiting, and OAuth2 security profiles.',
      'Oversee migration from legacy SAP PO/PI to SAP Integration Suite.',
      'Provide escalation support for high-throughput transactional flows during client fiscal closings.',
    ],
    requirements: [
      '9+ years in enterprise integration with at least 5 years dedicated to SAP CPI / Cloud Integration.',
      'Proven expertise in migrating SAP PO/PI to BTP Integration Suite.',
      'Working knowledge of Saudi Arabian ZATCA e-invoicing compliance or UAE regulatory APIs is advantageous.',
      'Strong consultative and architectural presentation skills in English.',
    ],
    benefits: [
      'Attractive tax-free Middle East compensation package.',
      'Opportunity to shape landmark digital government and banking transformations in GCC.',
      'Annual business-class flight allowances for regional specialists.',
    ],
    isFeatured: true,
    postedDate: '2026-11-14',
    status: 'ACTIVE',
  },
  {
    id: 'job-qa-automation',
    slug: 'qa-test-automation-lead',
    title: 'Enterprise QA & Test Automation Lead',
    department: 'Quality Engineering & Cloud',
    departmentCategory: 'qa',
    location: 'Melbourne, Australia / Hybrid',
    locationCity: 'Melbourne',
    locationCountry: 'Australia',
    workType: 'Hybrid',
    experienceLevel: 'Senior Lead',
    experienceYrs: '7+ years',
    salaryRange: 'Market Competitive + Super',
    overview:
      'Oversee automated testing frameworks across SAP S/4HANA, Salesforce, and bespoke cloud applications. Leverage Worksoft Certify, Tricentis Tosca, Playwright, and our proprietary Ink IT testing accelerators.',
    responsibilities: [
      'Architect codeless and scripted enterprise test automation pipelines integrated into CI/CD.',
      'Lead end-to-end regression validation for quarterly SAP cloud releases.',
      'Establish test data management (TDM) and synthetic load generation frameworks.',
      'Report actionable QA metrics and defect velocity to project directors and stakeholders.',
    ],
    requirements: [
      '7+ years in enterprise software quality engineering with extensive SAP testing background.',
      'Hands-on mastery of Tricentis Tosca, Worksoft Certify, or modern frameworks like Playwright/Cypress.',
      'Strong understanding of SAP business transactions across OTC, P2P, and RTR.',
    ],
    benefits: [
      'Melbourne St Kilda Road office with hybrid flexibility.',
      'Work alongside industry leaders in automated SAP release validation.',
      'Generous tech gear and wellness stipend.',
    ],
    isFeatured: false,
    postedDate: '2026-11-17',
    status: 'ACTIVE',
  },
];

export const DEPARTMENTS = [
  'All Departments',
  'SAP S/4HANA & Cloud ERP',
  'SAP BTP & Enterprise AI',
  'CX & Commerce',
  'CX & Field Operations',
  'Human Capital Management',
  'PeopleSoft & Legacy Modernization',
  'Quality Engineering & Cloud',
];

export const LOCATIONS = [
  'All Locations',
  'Melbourne, Australia (HQ)',
  'Adelaide, Australia',
  'Kuala Lumpur, Malaysia (Nearshore Hub)',
  'Bengaluru, India (Offshore Delivery Center)',
  'Hyderabad, India (Offshore Delivery Center)',
  'Noida, India (Offshore Center) / Remote',
  'Dubai, UAE & Riyadh, KSA',
  'Remote',
];

export const WORK_TYPES = ['All Types', 'Hybrid', 'Remote', 'On-site'];
export const EXPERIENCE_LEVELS = ['All Levels', 'Mid-Senior', 'Senior Lead', 'Principal Architect'];
