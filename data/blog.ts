export interface BlogPostItem {
  slug: string;
  title: string;
  date: string;
  author: string;
  readTime: string;
  category: string;
  tags: string[];
  summary: string;
  content: string;
  featured?: boolean;
}

export const blogCategories = [
  'All',
  'Customer Experience',
  'Digital Transformation',
  'SAP Enterprise',
  'Intelligent Automation',
  'PeopleSoft & Payroll',
  'Awards & News'
];

export const blogPostsData: BlogPostItem[] = [
  {
    slug: 'partner-maturity-award-sap-pkom-2025',
    title: 'Ink IT Solutions Honored with the Partner Maturity Award at SAP PKOM 2025',
    date: 'February 12, 2025',
    author: 'INK IT Corporate Office',
    readTime: '4 min read',
    category: 'Awards & News',
    tags: ['SAP PKOM', 'Partner Maturity Award', 'SAP Gold Partner', 'Cloud Transformation'],
    summary: 'Recognizing our sustained commitment to delivery excellence, customer retention, and cloud architecture maturity across Australia and New Zealand.',
    content: `We are thrilled to announce that INK IT Solutions has been honored with the prestigious Partner Maturity Award at the SAP Partner Kick-Off Meeting (PKOM) 2025 in Sydney.

This recognition reflects over a decade of disciplined focus on delivering authentic value, maintaining Clean Core architectural standards, and building enduring relationships with tier-1 enterprise clients across APAC.

"Receiving the Partner Maturity Award from SAP validates our philosophy," said the leadership team. "We have never focused on being the biggest systems integrator; our focus has always been on being the most reliable, technically rigorous, and customer-aligned partner in the room."

As enterprises accelerate their migrations from legacy on-premise ERP to SAP S/4HANA Cloud and activate embedded SAP Joule Generative AI capabilities, INK IT Solutions remains positioned at the forefront of enterprise innovation.`,
    featured: true
  },
  {
    slug: '5-ways-to-create-a-wow-customer-experience',
    title: '5 Ways to Create a "WOW!" Customer Experience in the Enterprise Era',
    date: 'January 28, 2025',
    author: 'CX Strategy Practice',
    readTime: '6 min read',
    category: 'Customer Experience',
    tags: ['Customer Experience', 'SAP CX', 'Personalization', 'Omnichannel'],
    summary: 'Modern enterprise buyers expect frictionless B2C-grade digital experiences. Here are five foundational shifts required to delight modern business customers.',
    content: `Customer expectations have irrevocably transformed. Today, B2B buyers and consumers alike demand the immediacy of Amazon, the simplicity of Apple, and the personalization of Netflix.

When dealing with complex enterprise procurement or service interactions, disconnected systems create friction that alienates valuable accounts.

### 1. Unify Your Front-Office and Back-Office
A "wow" experience cannot exist when your customer service representative cannot see real-time warehouse inventory or current order fulfillment status. By bridging SAP Sales and Service Cloud natively into SAP S/4HANA, every customer interaction is informed by real-time facts.

### 2. Move From Reactive Support to Predictive Resolution
Equipping field technicians with predictive IoT telemetry and intelligent dispatching (via SAP Field Service Management) allows organizations to service machinery before critical failures occur.

### 3. Respect Privacy While Delivering 1-to-1 Personalization
Through SAP Customer Data Cloud, organizations empower customers to control their own communication preferences while leveraging first-party data to craft tailored recommendations.

### 4. Provide Effortless Multi-Channel Connectivity
Integrate communication channels into a unified conversational flow. Whether an enterprise customer reaches out via email, phone, portal, or SMS, their context must follow them seamlessly.

### 5. Empower Frontline Staff with Embedded AI
With SAP Joule and contextual generative AI assistants, customer service agents can generate accurate, empathetic resolution summaries in seconds, dramatically reducing customer wait times.`,
    featured: true
  },
  {
    slug: 'build-trusted-customer-relationships-with-sap-customer-data-cloud',
    title: 'Building Trusted Customer Relationships with SAP Customer Data Cloud',
    date: 'December 15, 2024',
    author: 'Data & Privacy Practice',
    readTime: '5 min read',
    category: 'SAP Enterprise',
    tags: ['Customer Data Cloud', 'Privacy Act', 'Identity Management', 'Data Governance'],
    summary: 'Navigating evolving Australian Privacy Principles (APPs) while driving personalized engagement through transparent consent governance.',
    content: `Trust is the ultimate enterprise currency. In an era where data breaches headline news cycles daily and privacy regulators enforce stringent penalties under the Privacy Act, businesses can no longer treat customer data carelessly.

SAP Customer Data Cloud (CDC) establishes an architectural framework built upon three pillars:

- **Customer Identity (CIAM):** Streamlined registration, passwordless authentication, and progressive profiling that respects user convenience.
- **Customer Consent:** Centralized audit-ready consent lifecycles giving customers clear control over their marketing preferences.
- **Customer Profile:** Unified 360-degree customer truth consolidating behavioral touchpoints across web, mobile apps, and physical terminals.

By placing customer transparency at the core of your digital strategy, compliance shifts from an administrative burden into a competitive differentiator.`,
    featured: true
  },
  {
    slug: 'digital-transformation-a-councils-pathway-to-success',
    title: 'Digital Transformation: A Council’s Practical Pathway to Success',
    date: 'November 10, 2024',
    author: 'Public Sector Practice',
    readTime: '7 min read',
    category: 'Digital Transformation',
    tags: ['Local Government', 'Council Management', 'Smart Cities', 'Citizen Portals'],
    summary: 'How municipal councils and shires across Australia are replacing legacy paperwork with modern cloud platforms to delight ratepayers.',
    content: `Local councils face an intricate balancing act: escalating community expectations for digital service delivery alongside constrained ratepayer revenue and stringent regulatory oversight.

Legacy council systems are frequently characterized by isolated databases: property valuation in one system, waste management in another, and planning approvals on physical paper.

### The Modern Municipal Blueprint
INK IT Solutions has partnered with leading local government authorities to implement integrated digital council architectures:
- **Ratepayer Digital Wallets:** Frictionless online payment of municipal rates, animal registrations, and facility bookings.
- **Citizen Request Tracking:** Native mobile apps enabling residents to snap photos of damaged roads, automatically assigning GPS-tagged work orders to council maintenance crews.
- **Field Inspector Mobility:** Providing building inspectors and environmental rangers with offline mobile tablets to submit compliance approvals on-site.`,
    featured: false
  },
  {
    slug: 'single-touch-payroll-stp-phase-2-peoplesoft-hcm',
    title: 'Single Touch Payroll (STP) Phase 2: Lessons Learned for PeopleSoft HCM',
    date: 'September 22, 2024',
    author: 'PeopleSoft Center of Excellence',
    readTime: '5 min read',
    category: 'PeopleSoft & Payroll',
    tags: ['PeopleSoft', 'STP Phase 2', 'ATO Compliance', 'Australian Payroll'],
    summary: 'A technical retrospective on disaggregating gross payroll reporting for enterprise and university employers running Oracle PeopleSoft.',
    content: `The Australian Taxation Office's Single Touch Payroll (STP) Phase 2 expanded reporting requirements significantly, demanding granular disaggregation of gross pay into discrete buckets (allowances, paid leave, overtime, bonuses, directors' fees).

For large employers and higher education institutions with thousands of casual academic staff, configuring these mapping rules inside PeopleSoft HCM was a formidable challenge.

INK IT Solutions’ PeopleSoft CoE delivered 100% compliant go-lives for major Australian institutions by executing:
- Automated payroll code mapping reconciliations.
- Comprehensive regression testing using PeopleSoft Test Framework (PTF).
- Zero-error transmission payloads verified against ATO machine-to-machine gateways.`,
    featured: false
  },
  {
    slug: 'revamp-for-field-service-from-a-cost-centre-to-a-profit-centre',
    title: 'Revamping Field Service: From a Cost Center to a High-Margin Profit Center',
    date: 'August 14, 2024',
    author: 'Field Service Operations',
    readTime: '6 min read',
    category: 'Customer Experience',
    tags: ['Field Service Management', 'FSM', 'Uptime', 'Service Revenue'],
    summary: 'How leading equipment manufacturers use AI dispatching and mobile apps to monetize preventative maintenance and spare parts.',
    content: `For decades, field service was viewed by corporate leadership as an inevitable expense: sending technicians in vans to repair broken industrial assets under fixed warranty agreements.

Forward-thinking organizations have turned this paradigm on its head. By deploying SAP Field Service Management (FSM), service operations are transformed into recurring revenue engines:
- **Subscription Maintenance Contracts:** Guaranteeing asset uptime rather than billing solely for emergency repairs.
- **Mobile Point-of-Sale:** Allowing technicians in the field to recommend consumable replacements and generate instant invoices on their tablets.
- **Dynamic Route Optimization:** Reducing fuel expenditure by 28% and ensuring high-value contract customers receive priority technician dispatching.`,
    featured: false
  }
];

export function getBlogPostBySlug(slug: string): BlogPostItem | undefined {
  return blogPostsData.find((b) => b.slug === slug);
}

