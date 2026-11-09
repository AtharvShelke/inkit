export interface CaseStudyItem {
  slug: string;
  client: string;
  industry: string;
  category: 'peoplesoft' | 'sap-fsm' | 'successfactors' | 'ink-it-products' | 's4hana';
  categoryLabel: string;
  title: string;
  tagline: string;
  summary: string;
  challenge: string;
  solution: string;
  results: { metric: string; label: string }[];
  technologies: string[];
  duration: string;
  location: string;
  featured?: boolean;
}

export const caseStudiesData: CaseStudyItem[] = [
  {
    slug: 'deakin-university-case-study',
    client: 'Deakin University',
    industry: 'Higher Education',
    category: 'peoplesoft',
    categoryLabel: 'Oracle PeopleSoft CoE',
    title: 'Deakin University: Continuous Modernization & Student Lifecycle Optimization',
    tagline: 'Modernizing student experience and administrative lifecycle management for over 60,000 active scholars.',
    summary: 'Deakin University partnered with INK IT Solutions’ dedicated PeopleSoft Center of Excellence to optimize their Campus Solutions landscape, accelerate Continuous Delivery image updates, and deploy automated test frameworks.',
    challenge: 'As one of Australia’s top research universities, Deakin University operates complex student administration and curriculum management systems. Upgrading PeopleSoft Campus Solutions images required extensive manual regression testing, putting critical enrollment windows at risk and consuming thousands of IT consulting hours annually.',
    solution: 'INK IT Solutions deployed a comprehensive PeopleSoft Test Framework (PTF) automation suite combined with selective adoption methodology. Our team restructured enrollment workflows, modernized the student self-service fluid interface, and integrated real-time student advisement APIs.',
    results: [
      { metric: '70%', label: 'Reduction in Regression Testing Cycles' },
      { metric: '60,000+', label: 'Active Students Supported with Zero Outages' },
      { metric: '100%', label: 'On-Time Enrollment Period Go-Lives' }
    ],
    technologies: ['Oracle PeopleSoft Campus Solutions', 'PeopleSoft Test Framework (PTF)', 'Fluid User Interface', 'Oracle Cloud Infrastructure'],
    duration: 'Multi-Year Continuous Engagement',
    location: 'Melbourne, Victoria, Australia',
    featured: true
  },
  {
    slug: 'maxitrans-case-study',
    client: 'MaxiTRANS',
    industry: 'Heavy Commercial Transport & Manufacturing',
    category: 's4hana',
    categoryLabel: 'SAP Cloud ERP',
    title: 'MaxiTRANS: Enterprise Operations & Field Service Transformation',
    tagline: 'Streamlining heavy road transport manufacturing, parts distribution, and nationwide service support.',
    summary: 'Australia’s largest manufacturer of semi-trailers engaged INK IT Solutions to unify their manufacturing parts logistics, warranty tracking, and authorized service network under a high-performance SAP architecture.',
    challenge: 'Operating a nationwide network of trailer service centers and dealerships, MaxiTRANS struggled with fragmented inventory visibility, paper-heavy workshop work orders, and delays in processing warranty claims with international suppliers.',
    solution: 'INK IT Solutions architected and implemented an integrated SAP ERP and Service Cloud solution. Workshop technicians were equipped with tablet-based digital work orders, real-time parts availability checks directly tied to regional distribution hubs, and automated warranty claim submissions.',
    results: [
      { metric: '40%', label: 'Faster Workshop Turnaround Times' },
      { metric: '98%', label: 'Parts Availability Accuracy Across Hubs' },
      { metric: '3.2x', label: 'Faster Warranty Claim Reimbursement Cycle' }
    ],
    technologies: ['SAP S/4HANA', 'SAP Service Cloud', 'SAP Field Service Management', 'SAP BTP'],
    duration: '14 Months',
    location: 'Australia Nationwide',
    featured: true
  },
  {
    slug: 'mediclinic-case-study',
    client: 'Mediclinic Middle East',
    industry: 'Healthcare & Private Hospitals',
    category: 'sap-fsm',
    categoryLabel: 'SAP Field Service & Operations',
    title: 'Mediclinic Middle East: Biomedical Equipment Maintenance & FSM',
    tagline: 'Mission-critical medical equipment maintenance and responsive clinical engineering support.',
    summary: 'Mediclinic transformed hospital biomedical equipment maintenance across multiple tertiary hospitals using SAP Field Service Management implemented by INK IT Solutions.',
    challenge: 'Clinical engineers responsible for life-saving medical devices (MRI machines, ventilators, dialysis units) required instantaneous dispatching, rigorous preventative maintenance scheduling, and strict regulatory compliance tracking across hospital campuses.',
    solution: 'INK IT Solutions configured SAP Field Service Management with intelligent skill-based dispatching, automated preventative maintenance triggers based on runtime telemetry, and barcoded asset tracking ensuring biomedical compliance.',
    results: [
      { metric: '99.98%', label: 'Critical Biomedical Equipment Uptime' },
      { metric: '55%', label: 'Reduction in Emergency Breakdown Response Time' },
      { metric: '100%', label: 'Healthcare Regulatory Compliance Audit Pass' }
    ],
    technologies: ['SAP Field Service Management', 'SAP Service Cloud', 'SAP Analytics Cloud', 'Barcoded IoT Tracking'],
    duration: '9 Months',
    location: 'UAE & Middle East',
    featured: true
  },
  {
    slug: 'rennaissance-services-case-study',
    client: 'Renaissance Services',
    industry: 'Facilities Management & Oil & Gas Logistics',
    category: 'sap-fsm',
    categoryLabel: 'Enterprise Facilities Operations',
    title: 'Renaissance Services: Facilities Operations & Remote Maintenance',
    tagline: 'Transforming industrial facilities management and workforce accommodation across complex energy installations.',
    summary: 'A leading facilities management and defense logistics provider automated work order dispatching and asset maintenance for remote accommodation villages and industrial complexes.',
    challenge: 'Managing massive remote accommodation facilities and energy operations required coordinating hundreds of maintenance contractors across geographically dispersed, low-connectivity desert locations.',
    solution: 'INK IT Solutions implemented SAP Field Service Management with offline mobile capabilities, enabling technicians to capture work logs and safety sign-offs without cellular connection, synchronizing automatically when back in network coverage.',
    results: [
      { metric: '35%', label: 'Improvement in Technician Utilization' },
      { metric: '0', label: 'Data Loss During Offline Remote Operations' },
      { metric: '48%', label: 'Reduction in Preventive Maintenance Backlog' }
    ],
    technologies: ['SAP FSM Mobile Offline', 'SAP S/4HANA', 'SAP BTP'],
    duration: '11 Months',
    location: 'Oman & UAE',
    featured: true
  },
  {
    slug: 'sunshine-coast-university-case-study',
    client: 'University of the Sunshine Coast (UniSC)',
    industry: 'Higher Education',
    category: 'peoplesoft',
    categoryLabel: 'Oracle PeopleSoft CoE',
    title: 'University of the Sunshine Coast: PeopleSoft & Single Touch Payroll Phase 2',
    tagline: 'Modernizing student management and Single Touch Payroll Phase 2 compliance.',
    summary: 'UniSC partnered with INK IT Solutions for comprehensive PeopleSoft Campus Solutions modernization and Single Touch Payroll compliance.',
    challenge: 'Meeting stringent Australian Taxation Office (ATO) Single Touch Payroll Phase 2 deadlines across complex academic casual employee awards while modernizing student registration journeys.',
    solution: 'INK IT Solutions implemented STP Phase 2 on schedule with zero tax penalties, configured automated award rule calculation engines, and streamlined online student admission processing.',
    results: [
      { metric: '100%', label: 'ATO STP2 Legislative Compliance Delivered Ahead of Deadline' },
      { metric: '4,000+', label: 'Staff and Casual Tutors Seamlessly Processed' },
      { metric: '50%', label: 'Reduction in Academic Timetable Scheduling Errors' }
    ],
    technologies: ['PeopleSoft HCM', 'Single Touch Payroll Phase 2 (STP2)', 'Campus Solutions', 'Oracle SQL'],
    duration: '8 Months',
    location: 'Queensland, Australia'
  },
  {
    slug: 'transforming-emirati-airline',
    client: 'Leading UAE Global Airline',
    industry: 'Aviation & Aerospace',
    category: 'successfactors',
    categoryLabel: 'People Experience & CX',
    title: 'UAE Global Airline: Crew Experience & Conversational Talent Modernization',
    tagline: 'Empowering multinational cabin crew and ground staff with mobile-first HR and conversational intelligence.',
    summary: 'A world-class UAE airline partnered with INK IT Solutions to modernize global crew onboarding and internal talent mobility for over 25,000 international aviation personnel.',
    challenge: 'Coordinating rapid recruitment, visa clearances, and specialized flight training for thousands of multicultural applicants across 80+ destination countries created severe administrative delays.',
    solution: 'INK IT Solutions integrated SAP SuccessFactors with automated conversational messaging and pre-boarding document verification, reducing the gap between initial interview and first flight.',
    results: [
      { metric: '50%', label: 'Faster International Crew Onboarding' },
      { metric: '94%', label: 'Candidate Onboarding Satisfaction Score' },
      { metric: '25,000+', label: 'Global Crew Members Supported' }
    ],
    technologies: ['SAP SuccessFactors HXM', 'ChatINK Multichannel API', 'SAP BTP', 'Enterprise Identity Governance'],
    duration: '16 Months',
    location: 'Dubai, UAE'
  },
  {
    slug: 'abunayyan-group-case-study',
    client: 'Abunayyan Group',
    industry: 'Water, Power & Heavy Industrial Infrastructure',
    category: 's4hana',
    categoryLabel: 'SAP Cloud ERP',
    title: 'Abunayyan Group: Industrial Conglomerate S/4HANA Transformation',
    tagline: 'Unifying multi-subsidiary industrial manufacturing and EPC project execution.',
    summary: 'A strategic Saudi industrial conglomerate unified multi-business entity financials, supply chains, and procurement on SAP S/4HANA.',
    challenge: 'Siloed regional subsidiaries with legacy financial databases led to protracted quarterly consolidations, duplicate vendor records, and inventory visibility gaps.',
    solution: 'INK IT Solutions executed a centralized SAP S/4HANA Clean Core consolidation, establishing unified chart of accounts, master data governance, and automated intercompany reconciliations.',
    results: [
      { metric: '12 Days', label: 'Faster Financial Month-End Close' },
      { metric: '100%', label: 'Real-Time Intercompany Reconciliation' },
      { metric: '22%', label: 'Working Capital Efficiency Gain' }
    ],
    technologies: ['SAP S/4HANA Enterprise', 'SAP Ariba', 'SAP Analytics Cloud', 'SAP Master Data Governance'],
    duration: '18 Months',
    location: 'Riyadh, Kingdom of Saudi Arabia'
  },
  {
    slug: 'alfanar-case-study',
    client: 'Alfanar Global Development',
    industry: 'Electrical Manufacturing & Renewable Energy',
    category: 's4hana',
    categoryLabel: 'SAP Cloud ERP',
    title: 'Alfanar Global Development: Energy & Manufacturing Digital Core',
    tagline: 'End-to-end supply chain synchronization and engineering project lifecycle management.',
    summary: 'Alfanar partnered with INK IT Solutions to streamline global transformer manufacturing, high-voltage equipment supply, and EPC project accounting.',
    challenge: 'Massive engineering-to-order manufacturing contracts required precise milestone billing, real-time bill of materials (BOM) changes, and synchronized supplier deliveries.',
    solution: 'Integrated SAP S/4HANA project systems and supply chain execution with real-time shop floor scheduling and automated vendor delivery milestone verifications.',
    results: [
      { metric: '18%', label: 'Reduction in Project Cost Overruns' },
      { metric: '30%', label: 'Faster Engineering Change Order Processing' },
      { metric: '99%', label: 'On-Time EPC Milestone Delivery' }
    ],
    technologies: ['SAP S/4HANA', 'SAP IBP', 'SAP BTP Integration', 'Shop Floor IoT'],
    duration: '15 Months',
    location: 'Saudi Arabia & Global'
  },
  {
    slug: 'al-tasnim-case-study',
    client: 'Al Tasnim Group',
    industry: 'Construction & Civil Infrastructure',
    category: 's4hana',
    categoryLabel: 'SAP Cloud ERP',
    title: 'Al Tasnim Group: Civil Infrastructure & Heavy Equipment Telematics',
    tagline: 'Civil infrastructure project tracking, heavy equipment telematics, and workforce management.',
    summary: 'A premier infrastructure contractor transformed plant equipment utilization and material tracking across civil construction mega-projects.',
    challenge: 'Managing thousands of heavy construction vehicles, concrete batching plants, and sub-contractor allocations across concurrent highway and building projects.',
    solution: 'INK IT Solutions connected SAP equipment maintenance with telematics IoT tracking and mobile field requisitioning for concrete and steel deliveries.',
    results: [
      { metric: '24%', label: 'Increase in Heavy Equipment Utilization' },
      { metric: '40%', label: 'Reduction in Unscheduled Plant Equipment Downtime' },
      { metric: '100%', label: 'Material Traceability to Specific Project Milestones' }
    ],
    technologies: ['SAP S/4HANA', 'SAP Plant Maintenance', 'Telematics IoT Gateways'],
    duration: '12 Months',
    location: 'Oman & Middle East'
  },
  {
    slug: 'chatink-gateway-to-start-conversation',
    client: 'Enterprise Retail & Logistics Consortium',
    industry: 'Retail & Quick Service Logistics',
    category: 'ink-it-products',
    categoryLabel: 'Proprietary Products',
    title: 'Enterprise Retail Consortium: Conversational Hiring Automation with ChatINK',
    tagline: 'Eliminating interview ghosting and accelerating seasonal hiring by 400%.',
    summary: 'A high-volume retail network deployed ChatINK to automate candidate communication during nationwide peak holiday hiring surges.',
    challenge: 'Over 15,000 seasonal retail applicants were dropping out of hiring funnels due to unread email invitations and delayed interview scheduling.',
    solution: 'Deployed ChatINK bi-directional 2-way SMS directly inside SAP SuccessFactors Recruiting. Candidates received automated SMS interview booking links within minutes of submitting applications.',
    results: [
      { metric: '82%', label: 'Interview Confirmation Rate within 4 Hours' },
      { metric: '4x', label: 'Faster Candidate Onboarding Turnaround' },
      { metric: '91%', label: 'Candidate CSAT Rating' }
    ],
    technologies: ['ChatINK', 'SAP SuccessFactors Recruiting', 'SAP BTP', 'Global SMS Gateways'],
    duration: '3 Weeks Implementation',
    location: 'Australia Nationwide',
    featured: true
  }
];

export function getCaseStudyBySlug(slug: string): CaseStudyItem | undefined {
  return caseStudiesData.find((c) => c.slug === slug);
}
