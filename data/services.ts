export interface ServiceItem {
  slug: string;
  title: string;
  category: 'cloud-erp' | 'cx-commerce' | 'ai-automation' | 'supply-chain' | 'people-experience';
  categoryLabel: string;
  tagline: string;
  description: string;
  longDescription: string;
  highlights: string[];
  capabilities: { title: string; desc: string }[];
  businessImpact: { metric: string; label: string }[];
  integrationPillars: string[];
  targetIndustries: string[];
  featured?: boolean;
}

export const serviceCategories = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'cloud-erp', label: 'SAP Cloud ERP & Clean Core' },
  { id: 'cx-commerce', label: 'SAP CX & Commerce Suite' },
  { id: 'ai-automation', label: 'Enterprise AI & Automation' },
  { id: 'supply-chain', label: 'Supply Chain & Procurement' },
  { id: 'people-experience', label: 'People Experience & HR' },
] as const;

export const servicesData: ServiceItem[] = [
  // 1. SAP S/4HANA Cloud
  {
    slug: 'sap-s-4-hana',
    title: 'SAP S/4HANA Cloud (Public & Private)',
    category: 'cloud-erp',
    categoryLabel: 'SAP Cloud ERP & Clean Core',
    tagline: 'Intelligent, modular enterprise ERP with lightning-fast in-memory processing and Clean Core architecture.',
    description: 'Empower your modern enterprise to operate with speed, agility, and cognitive intelligence. Native in-memory computing with seamless cloud extensibility.',
    longDescription: 'SAP S/4HANA is SAP’s next-generation ERP suite, purpose-built to help modern businesses operate with high velocity and real-time intelligence. Designed natively on SAP HANA in-memory computing, S/4HANA enables instantaneous financial closes, live supply-demand balancing, and unified operations. INK IT Solutions provides end-to-end Greenfield implementation, Brownfield migration, and Selective Data Transition, strictly adhering to SAP Clean Core methodology to future-proof your digital estate.',
    highlights: [
      'Clean Core extensibility via SAP BTP, safeguarding upgrades',
      'Real-time financial analytics and instantaneous reporting',
      'Unified enterprise architecture across multi-subsidiary global operations',
      'Accelerated migration toolkits reducing downtime by up to 40%'
    ],
    capabilities: [
      { title: 'Clean Core Strategy', desc: 'Separating business customizations from core ERP logic using SAP BTP extensions to ensure zero-downtime upgrades.' },
      { title: 'Cloud ERP Migration', desc: 'Comprehensive readiness assessment, selective data migration, and zero-loss cutover execution for Public and Private Cloud editions.' },
      { title: 'Embedded Analytics', desc: 'Instantaneous multi-dimensional insights directly inside operational workflows without batch ETL extraction.' },
      { title: 'Continuous Modernization', desc: 'Semi-annual release management, automated regression testing, and value realization tracking.' }
    ],
    businessImpact: [
      { metric: '45%', label: 'Faster Financial Closes' },
      { metric: '30%', label: 'Total Cost of Ownership Reduction' },
      { metric: '99.9%', label: 'Core System Availability' }
    ],
    integrationPillars: ['SAP BTP', 'SAP Signavio', 'SAP Cloud ALM', 'SAP Joule'],
    targetIndustries: ['Manufacturing', 'Healthcare', 'Automotive', 'Higher Education', 'Public Sector'],
    featured: true
  },

  // 2. SAP Business AI & Joule Copilot
  {
    slug: 'sap-joule-service',
    title: 'SAP Joule & Enterprise Business AI',
    category: 'ai-automation',
    categoryLabel: 'Enterprise AI & Automation',
    tagline: 'Context-aware generative AI copilot grounded in enterprise business data and end-to-end business workflows.',
    description: 'Transform enterprise productivity with an AI copilot deeply embedded into SAP Sales, Service, S/4HANA, and SuccessFactors.',
    longDescription: 'SAP Joule is SAP’s generative AI assistant designed specifically for enterprise business processes. Deeply embedded across the entire SAP ecosystem, Joule understands natural language business queries, surfaces proactive recommendations, and triggers complex multi-system actions. Unlike generic public LLMs, SAP Joule is grounded in harmonized SAP data models, strictly adheres to ISO/IEC 27001 data sovereignty, and prevents proprietary leakage while automating cross-functional enterprise workflows.',
    highlights: [
      'Grounded in SAP harmonized business data models',
      'Autonomous agent execution across CX, ERP, and HR workflows',
      'Zero proprietary data leakage with enterprise-grade guardrails',
      'Natural language SQL queries and automated business decision support'
    ],
    capabilities: [
      { title: 'Conversational Workflow Copilot', desc: 'Query inventory levels, generate sales proposals, or trigger purchase requisitions in natural conversational language.' },
      { title: 'Autonomous Business Agents', desc: 'Multi-agent coordination to resolve supplier discrepancies, synthesize client contracts, and reconcile invoices.' },
      { title: 'CX Intelligence', desc: 'Embedded ticket summarization, email sentiment scoring, and automated field engineer dispatch guidance.' },
      { title: 'Security & Governance', desc: 'Enterprise data sovereignty, role-based context masking, and audit-logged generative AI executions.' }
    ],
    businessImpact: [
      { metric: '60%', label: 'Reduction in Routine Inquiry Resolution Time' },
      { metric: '3.5x', label: 'Acceleration in Sales Proposal Generation' },
      { metric: '100%', label: 'Enterprise Data Sovereignty Compliance' }
    ],
    integrationPillars: ['SAP S/4HANA', 'SAP CX', 'SAP SuccessFactors', 'SAP BTP Generative AI Hub'],
    targetIndustries: ['Financial Services', 'Retail & Commerce', 'Field Service', 'High Tech'],
    featured: true
  },

  // 3. SAP Sales & Service Cloud (CX Suite)
  {
    slug: 'sap-sales-service-cloud',
    title: 'SAP Sales & Service Cloud (CX)',
    category: 'cx-commerce',
    categoryLabel: 'SAP CX & Commerce Suite',
    tagline: 'Unified modern customer relationship management and responsive omni-channel customer service delivery.',
    description: 'Deliver responsive customer interactions across every touchpoint while empowering sales reps with predictive deal insights and automated service orchestration.',
    longDescription: 'In today’s fast-paced digital economy, customer expectations demand zero friction and total personalization. SAP Sales and Service Cloud bridges front-office customer engagement with back-office ERP reality. Sales reps gain 360-degree visibility into customer orders, credit limits, and predictive cross-sell recommendations. Service agents operate from a single pane of glass with integrated SLA monitoring, omni-channel telephony, and automated escalation management.',
    highlights: [
      'Bi-directional synchronization between front-office CX and back-office S/4HANA ERP',
      'Omnichannel ticket orchestration spanning email, chat, telephony, and WhatsApp',
      'Intelligent routing based on technician availability, skill certification, and location',
      'Predictive pipeline forecasting powered by machine learning algorithms'
    ],
    capabilities: [
      { title: 'Connected Sales Automation', desc: 'Lead-to-cash acceleration with automated pipeline tracking, quotation workflows, and contract lifecycles.' },
      { title: 'Omnichannel Service Hub', desc: 'Unified inbox unifying customer queries with instant access to purchase history, warranty entitlements, and SLA tracking.' },
      { title: 'Guided Selling & Insights', desc: 'Real-time AI recommendations guiding sales reps on high-probability opportunities and next-best actions.' },
      { title: 'Mobile Field Enablement', desc: 'Offline-ready mobile interfaces for on-the-road sales and field personnel with digital signatures.' }
    ],
    businessImpact: [
      { metric: '35%', label: 'Increase in First-Contact Resolution' },
      { metric: '25%', label: 'Shorter Sales Deal Cycles' },
      { metric: '40%', label: 'Boost in Customer Satisfaction Scores (CSAT)' }
    ],
    integrationPillars: ['SAP S/4HANA', 'SAP CPQ', 'SAP Customer Data Cloud', 'SAP FSM'],
    targetIndustries: ['Manufacturing & Distribution', 'Telecom', 'Energy & Utilities', 'Commercial Equipment'],
    featured: true
  },

  // 4. SAP BTP (Business Technology Platform)
  {
    slug: 'sap-btp-service',
    title: 'SAP Business Technology Platform (BTP)',
    category: 'cloud-erp',
    categoryLabel: 'SAP Cloud ERP & Clean Core',
    tagline: 'The architectural innovation foundation: integration, extensions, data governance, and AI capabilities.',
    description: 'Accelerate enterprise innovation without tampering with your core ERP. Build cloud-native apps, integrate heterogeneous landscapes, and orchestrate automated workflows.',
    longDescription: 'SAP Business Technology Platform (BTP) is the ultimate foundation for intelligent enterprise agility. INK IT Solutions leverages BTP to engineer custom side-by-side extensions, connect hybrid multi-cloud landscapes, and deploy microservices that modernize legacy workflows. By isolating customizations on BTP, enterprises retain an agile, upgradeable Clean Core while delivering personalized digital experiences to employees, partners, and customers.',
    highlights: [
      'Clean Core architecture preserving S/4HANA vanilla state',
      'Pre-built integration connectors for SAP and non-SAP legacy platforms',
      'SAP Build low-code/no-code rapid application composition',
      'Enterprise generative AI hub integration for custom domain models'
    ],
    capabilities: [
      { title: 'Integration Suite', desc: 'Cloud-to-cloud and cloud-to-on-premise API management, enterprise event mesh, and EDI transformation.' },
      { title: 'Extension Suite', desc: 'Developing enterprise-grade React, Node.js, and Java applications natively interfaced with SAP systems.' },
      { title: 'SAP Build Process Automation', desc: 'Robotic process automation and interactive approval workflows combining bots with human review.' },
      { title: 'Data & Analytics Fabric', desc: 'Harmonizing disparate ERP, CRM, and IoT data streams into unified analytical models.' }
    ],
    businessImpact: [
      { metric: '70%', label: 'Faster API Integration Deployment' },
      { metric: '100%', label: 'Clean Core Upgrade Compatibility' },
      { metric: '50%', label: 'Reduced Custom Code Footprint in ERP' }
    ],
    integrationPillars: ['SAP S/4HANA', 'ChatINK', 'SAPBlox', 'External REST/GraphQL APIs'],
    targetIndustries: ['All Modern Enterprises', 'Logistics', 'Higher Ed', 'Government'],
    featured: true
  },

  // 5. Intelligent Automation & RPA
  {
    slug: 'intelligent-automation',
    title: 'Intelligent Automation & RPA',
    category: 'ai-automation',
    categoryLabel: 'Enterprise AI & Automation',
    tagline: 'Augment human workforces with cognitive robotic process automation and self-optimizing bots.',
    description: 'Eliminate repetitive back-office friction with cognitive bots that extract unstructured invoice data, reconcile ledger accounts, and trigger automated approvals.',
    longDescription: 'Intelligent Automation merges traditional rule-based Robotic Process Automation (RPA) with deep cognitive computer vision, optical character recognition (OCR), and machine learning decision-making. INK IT Solutions builds enterprise bot ecosystems that execute thousands of hours of high-volume transactional work with zero human error, freeing knowledge workers to focus on strategic customer engagement and creative problem solving.',
    highlights: [
      'Unattended and attended software robots running 24/7/365',
      'Cognitive document processing for PDF invoices, shipping bills, and receipts',
      'Automated reconciliation across bank feeds, ERP, and CRM ledgers',
      'Rapid ROI typically achieved within 4 to 6 months of deployment'
    ],
    capabilities: [
      { title: 'Robotic Document Processing', desc: 'Cognitive extraction of tabular data from scanned manifests, vendor invoices, and compliance audits.' },
      { title: 'Cross-System Reconciliation', desc: 'Reconciling multi-currency transactional records across banking portals and core SAP ERP.' },
      { title: 'Employee Onboarding Bots', desc: 'Auto-provisioning user accounts, background check clearances, and IT hardware tickets.' },
      { title: 'Continuous Bot Monitoring', desc: 'Centralized telemetry, exception escalation, and bot health diagnostics dashboard.' }
    ],
    businessImpact: [
      { metric: '85%', label: 'Reduction in Manual Processing Effort' },
      { metric: '0%', label: 'Data Entry Error Rate' },
      { metric: '4-6 mo', label: 'Typical Breakeven Timeframe' }
    ],
    integrationPillars: ['SAP Build', 'UiPath', 'Power Automate', 'SAP S/4HANA'],
    targetIndustries: ['Finance & Accounting', 'Supply Chain & Shipping', 'Healthcare Admin', 'Insurance'],
    featured: true
  },

  // 6. SAP Field Service Management (FSM)
  {
    slug: 'sap-fsm',
    title: 'SAP Field Service Management (FSM)',
    category: 'cx-commerce',
    categoryLabel: 'SAP CX & Commerce Suite',
    tagline: 'Turn service operations from a cost center into a high-margin profit center with AI dispatching.',
    description: 'Empower field engineers and dispatchers with real-time schedule optimization, offline mobile apps, and crowd-service capabilities.',
    longDescription: 'Modern field service is no longer about reacting to breakdowns; it is about predictive uptime and exceptional customer convenience. SAP Field Service Management delivers automated schedule planning, real-time vehicle route optimization, and intuitive mobile tools for service technicians. With INK IT Solutions’ implementation expertise, organizations achieve higher first-time fix rates, lower travel mileage, and immediate digital work order closure.',
    highlights: [
      'AI-powered automated dispatching balancing skills, traffic, and SLA deadlines',
      'Offline-capable mobile app for field engineers with step-by-step checklists',
      'Crowd service network integration for peak demand contractor dispatch',
      'Direct integration with SAP S/4HANA for spare parts inventory deduction'
    ],
    capabilities: [
      { title: 'Dynamic Dispatch Board', desc: 'Visual drag-and-drop schedule board with automatic multi-technician optimization.' },
      { title: 'Field Mobile Companion', desc: 'Accessing equipment repair manuals, part diagrams, and capturing customer digital signatures.' },
      { title: 'Smart Asset Management', desc: 'Tracking installed base history, serial numbers, and maintenance contracts in real time.' },
      { title: 'Customer Self-Service Portal', desc: 'Enabling end customers to track technician arrival in real-time similar to modern ride-share apps.' }
    ],
    businessImpact: [
      { metric: '42%', label: 'Improvement in First-Time Fix Rates' },
      { metric: '28%', label: 'Reduction in Travel Time & Fuel Costs' },
      { metric: '300%', label: 'Faster Work Order Billing Turnaround' }
    ],
    integrationPillars: ['SAP S/4HANA', 'SAP Service Cloud', 'SAP Joule AI'],
    targetIndustries: ['Heavy Machinery', 'HVAC & Facility Management', 'Medical Devices', 'Utilities'],
    featured: true
  },

  // 7. SAP Customer Data Cloud & CDP
  {
    slug: 'sap-customer-data-cloud',
    title: 'SAP Customer Data Cloud & CDP',
    category: 'cx-commerce',
    categoryLabel: 'SAP CX & Commerce Suite',
    tagline: 'Build customer trust through ethical identity, consent governance, and real-time 360 customer profiles.',
    description: 'Unify disparate first-party customer touchpoints into a trusted, privacy-compliant single view of customer truth.',
    longDescription: 'In an era of stringent global privacy regulations (GDPR, Australian Privacy Principles), customer data management demands transparency and security. SAP Customer Data Cloud (formerly Gigya) delivers seamless, friction-free customer registration, enterprise preference governance, and dynamic consent management. Coupled with SAP Customer Data Platform (CDP), brands activate real-time behavioral data to trigger hyper-relevant marketing and personalized service.',
    highlights: [
      'Turnkey compliance with Australian Privacy Principles and international privacy frameworks',
      'Unified Customer Identity (CIAM) across web, mobile, and in-store terminals',
      'Preference & consent management centers putting customers in control of their data',
      'Real-time customer 360 profile consolidation across sales, marketing, and ERP records'
    ],
    capabilities: [
      { title: 'Frictionless Identity & Auth', desc: 'Biometric, social, passwordless, and SSO authentication with progressive profiling.' },
      { title: 'Dynamic Consent Lifecycle', desc: 'Centralized audit trails tracking opt-in and opt-out across all enterprise marketing channels.' },
      { title: 'Real-Time CDP Segmentation', desc: 'Continuous stream ingestion of customer web visits, purchases, and support tickets for predictive segmentation.' },
      { title: 'Enterprise Security Hardening', desc: 'Zero Trust architecture protecting first-party personal identifiable information (PII).' }
    ],
    businessImpact: [
      { metric: '100%', label: 'Regulatory Compliance Audit Pass Rate' },
      { metric: '40%', label: 'Increase in Account Registration Conversions' },
      { metric: '3x', label: 'Higher Engagement on Personalized Campaigns' }
    ],
    integrationPillars: ['SAP Emarsys', 'SAP Commerce Cloud', 'SAP Service Cloud'],
    targetIndustries: ['Retail & FMCG', 'Media & Entertainment', 'Financial Services', 'Government & Councils']
  },

  // 8. SAP Emarsys Customer Engagement
  {
    slug: 'sap-emarsys',
    title: 'SAP Emarsys Omnichannel Customer Engagement',
    category: 'cx-commerce',
    categoryLabel: 'SAP CX & Commerce Suite',
    tagline: 'Deliver true 1-to-1 omnichannel personalization across email, mobile push, SMS, and digital ads.',
    description: 'Empower marketers with pre-built automated customer journeys, predictive revenue modeling, and multi-channel campaign automation.',
    longDescription: 'SAP Emarsys is the leading omnichannel customer engagement platform built specifically for enterprise marketers. It connects customer data, commerce transactions, and product catalogs to execute contextual marketing campaigns that convert. INK IT Solutions orchestrates end-to-end Emarsys deployments, migrating brands from fragmented email tools into unified omnichannel engines.',
    highlights: [
      'Pre-built industry marketing automations for retail, e-commerce, and B2B',
      'Predictive customer lifetime value and churn risk scoring algorithms',
      'Real-time product recommendation engines embedded across web and email',
      'Direct revenue attribution tracking every dollar generated from campaigns'
    ],
    capabilities: [
      { title: 'Omnichannel Journey Automation', desc: 'Visual journey canvas orchestrating triggered messages across email, app push, SMS, and social ads.' },
      { title: 'Predictive Intelligence', desc: 'Machine learning algorithms predicting purchase timing, category affinity, and price sensitivity.' },
      { title: 'Unified Customer Catalog Integration', desc: 'Synchronizing real-time inventory from SAP S/4HANA to prevent advertising out-of-stock items.' },
      { title: 'Loyalty Program Automation', desc: 'Managing tier status, reward points, and personalized VIP promotions.' }
    ],
    businessImpact: [
      { metric: '18%', label: 'Average Revenue Uplift in First Year' },
      { metric: '30%', label: 'Reduction in Customer Churn' },
      { metric: '5x', label: 'Faster Campaign Execution Time' }
    ],
    integrationPillars: ['SAP Commerce Cloud', 'SAP S/4HANA', 'SAP CDP'],
    targetIndustries: ['Retail & E-commerce', 'Wholesale & B2B', 'Travel & Hospitality', 'Sports & Entertainment']
  },

  // 9. SAP SuccessFactors HXM
  {
    slug: 'successfactors',
    title: 'SAP SuccessFactors Human Experience Management (HXM)',
    category: 'people-experience',
    categoryLabel: 'People Experience & HR',
    tagline: 'Transform traditional Human Resources into engaging, employee-first Human Experience Management.',
    description: 'Empower your global workforce with integrated recruiting, automated onboarding, continuous performance feedback, and payroll.',
    longDescription: 'The modern workplace requires an employee experience that rivals consumer-grade digital platforms. SAP SuccessFactors HXM suite elevates HR beyond administrative recordkeeping to nurture employee potential. INK IT Solutions delivers specialized implementations across Core HR (Employee Central), Recruiting, Onboarding, Learning, and Talent Management, tightly integrated with our proprietary ChatINK recruitment messaging technology.',
    highlights: [
      'Unified global HR system for multi-country, multi-currency workforces',
      'Seamless integration with ChatINK 2-way SMS recruitment automation',
      'Continuous learning and skill-based career development paths',
      'Compliant employee lifecycle management from hire to retirement'
    ],
    capabilities: [
      { title: 'Employee Central', desc: 'Single source of employee truth supporting complex organizational hierarchies and leave policies.' },
      { title: 'Recruiting & Onboarding', desc: 'Attracting high-caliber talent with streamlined applicant tracking and paperless digital onboarding.' },
      { title: 'Performance & Goals', desc: 'Continuous alignment between individual employee deliverables and corporate strategic objectives.' },
      { title: 'Compensation & Benefits', desc: 'Transparent reward structures, merit matrices, and equity incentive modeling.' }
    ],
    businessImpact: [
      { metric: '50%', label: 'Shorter Time-to-Hire for Critical Roles' },
      { metric: '90%', label: 'Digital Onboarding Completion on Day One' },
      { metric: '35%', label: 'Improvement in Annual Employee Retention' }
    ],
    integrationPillars: ['ChatINK', 'HR Imprint', 'SAP S/4HANA Finance'],
    targetIndustries: ['Education', 'Healthcare', 'Corporate Enterprise', 'Financial Services']
  },

  // 10. Oracle PeopleSoft HCM & Campus Solutions
  {
    slug: 'peoplesoft',
    title: 'Oracle PeopleSoft HCM & Campus Solutions CoE',
    category: 'people-experience',
    categoryLabel: 'People Experience & HR',
    tagline: 'Dedicated Center of Excellence for enterprise PeopleSoft modernization, STP Phase 2, and student lifecycles.',
    description: 'Maximize your PeopleSoft investment with continuous delivery updates, Single Touch Payroll Phase 2 compliance, and Campus fluid experiences.',
    longDescription: 'With over a decade of deep expertise, INK IT Solutions runs a world-class PeopleSoft Center of Excellence. We support major Australian universities (such as Deakin University and University of the Sunshine Coast) and enterprise employers, delivering selective adoption update images, Single Touch Payroll (STP) Phase 2 compliance, and Fluid UI modernizations that keep legacy investments performing with contemporary agility.',
    highlights: [
      'STP Phase 2 certified implementation frameworks for Australian employers',
      'Campus Solutions optimization supporting 100,000+ active university students',
      'PeopleSoft Fluid User Interface transformation for mobile self-service',
      'Continuous Delivery and PeopleSoft Test Framework (PTF) automation'
    ],
    capabilities: [
      { title: 'Campus Solutions Transformation', desc: 'End-to-end student administration, enrollment portals, financial aid, and academic advising.' },
      { title: 'PeopleSoft HCM & Payroll', desc: 'Complex enterprise payroll, enterprise agreement rule engines, and superannuation reporting.' },
      { title: 'Automated Test Framework', desc: 'Deploying PTF scripts to reduce regression testing cycles from weeks to hours during image updates.' },
      { title: 'Hybrid Cloud Integration', desc: 'Building secure REST/SOAP APIs bridging PeopleSoft with modern cloud platforms and SAP systems.' }
    ],
    businessImpact: [
      { metric: '100%', label: 'Australian ATO STP2 Compliance Record' },
      { metric: '65%', label: 'Reduction in Upgrade Testing Cycle Duration' },
      { metric: '12+', label: 'Years of PeopleSoft CoE Leadership' }
    ],
    integrationPillars: ['PeopleSoft Fluid', 'PTF Automation', 'Oracle Cloud Infrastructure'],
    targetIndustries: ['Higher Education', 'State & Federal Government', 'Large Scale Commercial Employers'],
    featured: true
  },

  // 11. SAP Signavio & Process Mining
  {
    slug: 'sap-signavio',
    title: 'SAP Signavio Process Intelligence & Mining',
    category: 'cloud-erp',
    categoryLabel: 'SAP Cloud ERP & Clean Core',
    tagline: 'Data-driven visibility into actual business execution to uncover bottlenecks, reduce waste, and guide transformation.',
    description: 'Transform subjective workflow assumptions into objective, mathematically backed process insights derived from event logs.',
    longDescription: 'Transforming enterprise business processes without objective data is a gamble. SAP Signavio Process Intelligence mines system event logs across SAP and non-SAP systems to reveal how business processes actually execute in reality. INK IT Solutions utilizes Signavio to pinpoint hidden compliance deviations, identify invoice cycle delays, and simulate optimization impacts before committing development resources.',
    highlights: [
      'Automated process discovery from SAP S/4HANA and legacy ERP event logs',
      'Conformity checking against corporate standard operating procedures',
      'Interactive bottleneck simulation and ROI calculation before change implementation',
      'Continuous process conformance monitoring and automated anomaly alerts'
    ],
    capabilities: [
      { title: 'Process Mining & Log Analysis', desc: 'Ingesting millions of transactional event logs to automatically generate process journey flowcharts.' },
      { title: 'Process Manager & Collaboration Hub', desc: 'Centralized repository of corporate business process documentation with role-based governance.' },
      { title: 'Journey Modeler', desc: 'Connecting customer experience sentiment data with operational ERP execution points.' },
      { title: 'Automated Recommendations', desc: 'AI-driven suggestions for automation opportunities that generate immediate cost savings.' }
    ],
    businessImpact: [
      { metric: '50%', label: 'Faster Business Transformation Scoping' },
      { metric: '30%', label: 'Reduction in Process Cycle Times' },
      { metric: '100%', label: 'Process Audit Visibility' }
    ],
    integrationPillars: ['SAP S/4HANA', 'SAP Cloud ALM', 'SAP Build Process Automation'],
    targetIndustries: ['Manufacturing', 'Healthcare', 'Banking & Finance', 'Utilities']
  },

  // 12. SAP Cloud ALM
  {
    slug: 'sap-cloud-alm-service',
    title: 'SAP Cloud ALM (Application Lifecycle Management)',
    category: 'cloud-erp',
    categoryLabel: 'SAP Cloud ERP & Clean Core',
    tagline: 'Modern, cloud-native lifecycle management for seamless implementations and continuous operations.',
    description: 'Eliminate on-premise Solution Manager overhead. Manage project deliverables, automated test scripts, and system health in the cloud.',
    longDescription: 'SAP Cloud ALM is SAP’s modern, cloud-native Application Lifecycle Management tool, engineered from the ground up for cloud and hybrid enterprises. INK IT Solutions uses Cloud ALM to orchestrate end-to-end implementation sprints, manage requirements traceability, automate manual test execution, and monitor real-time integration exceptions across your entire SAP landscape.',
    highlights: [
      'Zero maintenance overhead — fully hosted and maintained by SAP',
      'Out-of-the-box support for SAP Activate agile implementation methodology',
      'Automated integration monitoring alerting on failed API payloads in real time',
      'Built-in test management and task assignment for global project teams'
    ],
    capabilities: [
      { title: 'Implementation Management', desc: 'Tracking requirements, user stories, sprint tasks, and milestone sign-offs against SAP Activate templates.' },
      { title: 'Real-Time Operations Monitoring', desc: 'Centralized dashboard tracking integration message throughput, user response times, and background jobs.' },
      { title: 'Automated Test Management', desc: 'Orchestrating manual and automated test suites with instant defect logging and re-test workflows.' },
      { title: 'Service Delivery Governance', desc: 'Tracking SAP support interactions and continuous quality check recommendations in one workspace.' }
    ],
    businessImpact: [
      { metric: '40%', label: 'Faster Project Kickoff & Deployment' },
      { metric: '0', label: 'Infrastructure Maintenance Cost' },
      { metric: '90%', label: 'Faster Identification of Integration Failures' }
    ],
    integrationPillars: ['SAP S/4HANA', 'SAP BTP', 'SAP SuccessFactors', 'SAP Signavio'],
    targetIndustries: ['All Enterprises migrating to SAP Cloud']
  },

  // 13. SAP Integrated Business Planning (IBP)
  {
    slug: 'sap-ibp',
    title: 'SAP Integrated Business Planning (IBP) for Supply Chain',
    category: 'supply-chain',
    categoryLabel: 'Supply Chain & Procurement',
    tagline: 'Real-time supply chain visibility, predictive demand sensing, and synchronized S&OP.',
    description: 'Anticipate disruptions before they impact customers. Unify demand, inventory, supply, and financial planning in real-time.',
    longDescription: 'Global supply chain volatility requires agile, data-driven synchronization. SAP Integrated Business Planning (IBP) combines state-of-the-art predictive algorithms with high-speed in-memory computing to deliver real-time supply chain agility. INK IT Solutions helps global manufacturing and retail organizations align sales and operations planning (S&OP), optimize multi-echelon safety stocks, and simulate "what-if" disruption scenarios.',
    highlights: [
      'Machine learning demand sensing factoring in weather, economic indicators, and promotion uplift',
      'Multi-echelon inventory optimization balancing holding costs against service level targets',
      'Interactive what-if scenario simulations assessing supplier delays or route closures',
      'Unified S&OP linking operational supply allocations directly to financial revenue plans'
    ],
    capabilities: [
      { title: 'Demand Planning & Sensing', desc: 'Statistical forecasting and machine learning algorithms that detect short-term demand shifts.' },
      { title: 'Inventory Optimization', desc: 'Determining exact safety stock allocations across global distribution centers and local hubs.' },
      { title: 'Response & Supply Planning', desc: 'Rough-cut capacity planning, production allocations, and constrained supply scheduling.' },
      { title: 'Supply Chain Control Tower', desc: 'End-to-end visibility across purchase orders, inbound shipments, and stock-out alerts.' }
    ],
    businessImpact: [
      { metric: '25%', label: 'Reduction in Safety Stock Carrying Costs' },
      { metric: '30%', label: 'Improvement in Forecast Accuracy' },
      { metric: '50%', label: 'Faster Response to Global Logistics Disruptions' }
    ],
    integrationPillars: ['SAP S/4HANA', 'SAP Ariba', 'SAP Analytics Cloud'],
    targetIndustries: ['Automotive & Manufacturing', 'Consumer Packaged Goods', 'Food & Beverage', 'Pharmaceuticals']
  },

  // 14. SAP Ariba & Fieldglass
  {
    slug: 'sap-ariba-service',
    title: 'SAP Ariba & SAP Fieldglass Procurement',
    category: 'supply-chain',
    categoryLabel: 'Supply Chain & Procurement',
    tagline: 'Strategic sourcing, contract lifecycles, and external contingent workforce management.',
    description: 'Transform indirect and direct procurement into a competitive advantage. Automate vendor onboarding, catalogue compliance, and contingent labor governance.',
    longDescription: 'Controlling corporate expenditure requires both transparent sourcing workflows and comprehensive contingent workforce visibility. SAP Ariba connects millions of global suppliers to negotiate best pricing and enforce contract compliance. Paired with SAP Fieldglass, enterprises gain complete transparency over statement-of-work (SOW) contractors and external talent. INK IT Solutions manages full source-to-pay lifecycle integrations.',
    highlights: [
      'Access to the worldwide SAP Business Network connecting millions of trading partners',
      'Automated guided buying experiences directing employees to contracted preferred vendors',
      'Complete visibility into contingent workforce rates, background compliance, and timesheets',
      'Touchless e-invoicing eliminating paper friction and duplicate invoice fraud'
    ],
    capabilities: [
      { title: 'Strategic Sourcing & Contracts', desc: 'Conducting dynamic supplier e-auctions, scoring bids, and digitizing contract lifecycles.' },
      { title: 'Guided Buying & Catalogues', desc: 'Consumer-like purchasing portal for employees ensuring 100% adherence to procurement policies.' },
      { title: 'Contingent Workforce Management', desc: 'Managing external contractors, specialized consultants, and staff augmentation agencies via Fieldglass.' },
      { title: 'Supplier Risk Management', desc: 'Continuous monitoring of supplier financial health, environmental ratings, and sanctions compliance.' }
    ],
    businessImpact: [
      { metric: '12%', label: 'Average Sourcing Cost Savings' },
      { metric: '80%', label: 'Touchless Invoice Processing Rate' },
      { metric: '100%', label: 'Compliance Visibility on External Contractors' }
    ],
    integrationPillars: ['SAP S/4HANA', 'SAP SuccessFactors', 'SAP Business Network'],
    targetIndustries: ['Aerospace & Defense', 'Energy & Mining', 'Financial Services', 'Large Conglomerates']
  },

  // 15. RISE with SAP
  {
    slug: 'rise-with-sap',
    title: 'RISE with SAP — Business Transformation as a Service',
    category: 'cloud-erp',
    categoryLabel: 'SAP Cloud ERP & Clean Core',
    tagline: 'A comprehensive bundle for enterprise cloud transition: software, infrastructure, and technical managed services.',
    description: 'Accelerate your cloud modernization journey with a single contract, guaranteed SLAs, and INK IT Solutions’ advisory integration.',
    longDescription: 'RISE with SAP is SAP’s flagship offering designed to take the friction out of moving mission-critical ERP landscapes to the hyperscaler cloud (AWS, Azure, GCP). It bundles cloud ERP software, infrastructure, SAP BTP consumption credits, and business process intelligence into one simplified subscription. INK IT Solutions acts as your qualified partner-led integration architect, guiding you through architecture design, data migration, and post-go-live value optimization.',
    highlights: [
      'Single commercial agreement covering cloud ERP licenses and hyperscaler infrastructure',
      'Guaranteed 99.9% uptime SLA across all critical enterprise cloud tiers',
      'Included SAP BTP credits and SAP Signavio process discovery starter packs',
      'Structured path away from technical debt toward modular Clean Core architecture'
    ],
    capabilities: [
      { title: 'Cloud Transformation Advisory', desc: 'Assessing custom code readiness, database sizing, and formulating hyperscaler migration roadmaps.' },
      { title: 'Technical Migration Execution', desc: 'Selective data transfer, custom code remediation, and zero-loss cutover management.' },
      { title: 'Application Management Services (AMS)', desc: '24/7 proactive system monitoring, performance tuning, and release update adoption.' },
      { title: 'Value Engineering', desc: 'Tracking business outcomes against initial transformation business cases to guarantee ROI.' }
    ],
    businessImpact: [
      { metric: '30%', label: 'Lower Migration Risk & Faster Execution' },
      { metric: '20%', label: 'Reduction in Infrastructure Operating Costs' },
      { metric: '100%', label: 'Modern Cloud Architecture Compliance' }
    ],
    integrationPillars: ['SAP S/4HANA Cloud', 'Hyperscalers (AWS/Azure/GCP)', 'SAP BTP', 'SAP Signavio'],
    targetIndustries: ['Enterprise Transformations across all vertical sectors']
  },

  // 16. SAP Analytics Cloud & Business Data Cloud
  {
    slug: 'sap-analytics-cloud',
    title: 'SAP Analytics Cloud & Business Data Cloud (BDC)',
    category: 'cloud-erp',
    categoryLabel: 'SAP Cloud ERP & Clean Core',
    tagline: 'Connect data, people, and plans with real-time enterprise business intelligence and predictive modeling.',
    description: 'Unify corporate planning, predictive analytics, and executive business intelligence in a single collaborative cloud environment.',
    longDescription: 'Siloed data prevents effective strategic leadership. SAP Analytics Cloud (SAC) unifies business intelligence (BI), augmented analytics, and enterprise planning into a single intuitive cloud platform. Connected to SAP Business Data Cloud (BDC) and SAP Datasphere, organizations achieve an authoritative single version of truth, eliminating conflicting spreadsheet reporting across business units.',
    highlights: [
      'Direct live data connections to SAP S/4HANA and SAP BW without data replication',
      'Machine learning Smart Predict algorithms forecasting revenue and cash flow',
      'Collaborative enterprise planning linking HR, sales, and capital expenditure forecasts',
      'Executive Digital Boardroom interactive visual touch displays'
    ],
    capabilities: [
      { title: 'Executive Dashboards & BI', desc: 'Interactive real-time visualizations tailored for executive committee and operational oversight.' },
      { title: 'Integrated Financial Planning', desc: 'Driver-based financial models uniting top-down strategic targets with bottom-up departmental budgets.' },
      { title: 'Augmented Predictive Insights', desc: 'Automated natural language explanations of variance drivers and anomaly detection.' },
      { title: 'Datasphere Semantic Modeling', desc: 'Harmonizing multi-cloud data sources into business-ready semantic data models.' }
    ],
    businessImpact: [
      { metric: '80%', label: 'Reduction in Monthly Reporting Preparation Time' },
      { metric: '100%', label: 'Data Consistency across Financial and Operational Reports' },
      { metric: '2x', label: 'Faster Scenario Planning Iterations' }
    ],
    integrationPillars: ['SAP Datasphere', 'SAP S/4HANA', 'SAP SuccessFactors', 'SAP IBP'],
    targetIndustries: ['Banking & Finance', 'Higher Education', 'Retail', 'Government']
  },

  // 17. Premium Packaged Solutions (HR Imprint, E3 CX, HR360)
  {
    slug: 'premium-packaged-solutions',
    title: 'Ink Premium Packaged Solutions',
    category: 'people-experience',
    categoryLabel: 'People Experience & HR',
    tagline: 'Pre-configured, SAP-qualified accelerators that reduce implementation timelines by up to 60%.',
    description: 'Proprietary accelerators including HR Imprint, E3 CX Suite, and HR360 built to deliver rapid enterprise value at predictable fixed pricing.',
    longDescription: 'Traditional enterprise software implementations often suffer from scope creep and lengthy delivery cycles. INK IT Solutions engineered our Premium Packaged Solutions—including HR Imprint and E3 CX—to provide pre-configured, tested industry best practices out of the box. Qualified by SAP, these turnkey accelerators eliminate months of redundant configuration, ensuring predictable go-lives and immediate return on investment.',
    highlights: [
      'SAP-Qualified Partner-Packaged Solutions backed by proven methodologies',
      'Fixed-scope, fixed-price deployment reducing budget overrun risks to zero',
      'Pre-configured Australian and regional compliance, tax, and reporting frameworks',
      'Up to 60% faster go-live compared to ground-up custom implementations'
    ],
    capabilities: [
      { title: 'HR Imprint Accelerator', desc: 'Pre-packaged SuccessFactors deployment with ready-to-run Australian payroll and awards engines.' },
      { title: 'E3 CX Suite', desc: 'Turnkey Customer Experience framework connecting lead capture, quotation, and service management in weeks.' },
      { title: 'HR360 Analytics Pack', desc: 'Pre-built executive workforce analytics dashboards tracking turnover, diversity, and talent pipelines.' },
      { title: 'Jobkeeper & STP2 Modules', desc: 'Compliance modules specifically built for Australian legislative reporting requirements.' }
    ],
    businessImpact: [
      { metric: '60%', label: 'Faster Implementation Timeline' },
      { metric: 'Fixed', label: 'Predictable Investment Structure' },
      { metric: 'Zero', label: 'Custom Architecture Risk' }
    ],
    integrationPillars: ['SAP SuccessFactors', 'SAP CX', 'PeopleSoft', 'ATO STP2'],
    targetIndustries: ['Mid-Market Enterprises', 'Local Councils', 'Higher Ed', 'Healthcare']
  },

  // 18. Council Management Software & Local Government Solutions
  {
    slug: 'council-management-software',
    title: 'Council Management Software & Local Government',
    category: 'cloud-erp',
    categoryLabel: 'SAP Cloud ERP & Clean Core',
    tagline: 'Empower municipal councils and local government authorities with digital citizen services and asset management.',
    description: 'Modernize municipal operations with cloud citizen request portals, ratepayer management, mobile field inspections, and infrastructure asset tracking.',
    longDescription: 'Local government authorities face increasing citizen expectations for responsive digital services alongside tight municipal budgets. INK IT Solutions has partnered with councils across Australia to deliver integrated digital transformation. Our council solutions streamline rates and property management, citizen service requests (roads, waste, parks), building approvals, and mobile council worker dispatching.',
    highlights: [
      'Intuitive citizen self-service portal for rates payments, permits, and defect reporting',
      'Automated dispatching of council maintenance crews with GPS geo-fencing',
      'Comprehensive municipal asset management tracking roads, playgrounds, and stormwater networks',
      'Seamless compliance with state local government acts and public privacy standards'
    ],
    capabilities: [
      { title: 'Citizen Engagement Portal', desc: 'Mobile-first portal allowing residents to report potholes, reserve sports grounds, and track permits.' },
      { title: 'Municipal Asset Lifecycle', desc: 'Predictive maintenance and depreciation scheduling for civil infrastructure assets.' },
      { title: 'Rates & Property Billing', desc: 'Integrated land valuation, rating models, water meter billing, and direct debit orchestration.' },
      { title: 'Council Field Inspections', desc: 'Offline mobile inspection checklists for health inspectors, building surveyors, and ranger services.' }
    ],
    businessImpact: [
      { metric: '70%', label: 'Shift to Online Citizen Self-Service' },
      { metric: '45%', label: 'Faster Resolution of Municipal Service Requests' },
      { metric: '100%', label: 'Asset Lifecycle Audit Compliance' }
    ],
    integrationPillars: ['SAP S/4HANA Public Sector', 'SAP FSM', 'SAP Customer Data Cloud'],
    targetIndustries: ['City Councils', 'Regional Shires', 'Municipal Utilities', 'Government Agencies']
  }
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((s) => s.slug === slug);
}

