export interface CaseStudyItem {
  slug: string;
  client: string;
  industry: string;
  region?: string;
  category: 'peoplesoft' | 'sap-fsm' | 'successfactors' | 'ink-it-products' | 's4hana' | string;
  categoryLabel: string;
  title: string;
  tagline: string;
  summary: string;
  challenge: string;
  solution: string;
  modulesDeployed?: string[];
  outcomes?: string[];
  results: { metric: string; label: string }[];
  technologies: string[];
  duration: string;
  location: string;
  featured?: boolean;
  mainImage?: string | null;
  thumbnailImage?: string | null;
  remotePdfUrl?: string | null;
}

import { CONTENT_SOURCES, CONTENT_VERIFICATION_DATE } from './content-sources';

export const caseStudiesContentMetadata = {
  sourceUrl: CONTENT_SOURCES.caseStudies,
  verifiedAt: CONTENT_VERIFICATION_DATE,
};

export const caseStudiesData: CaseStudyItem[] = [
  {
    "slug": "sunshine-coast-university-case-study",
    "client": "University of the Sunshine Coast (UniSC)",
    "industry": "Higher Education",
    "region": "Australia",
    "category": "peoplesoft",
    "categoryLabel": "PeopleSoft",
    "title": "Sunshine Coast University Case Study",
    "tagline": "The University of the Sunshine Coast (UniSC) sought to improve payroll reporting accuracy, streamline compliance process...",
    "summary": "The University of the Sunshine Coast (UniSC) sought to improve payroll reporting accuracy, streamline compliance processes, and enhance operational efficiency within its PeopleSoft environment. INK IT Solutions partnered with the University to implement the UniSuper SAFF File Solution while providing expert Application Managed Services, continuous improvements, and long-term technical and functional support.",
    "challenge": "Improve payroll reporting accuracy and regulatory compliance. Reduce manual effort in payroll reporting activities. Enhance data quality across PeopleSoft Payroll processes Ensure ongoing support for critical PeopleSoft applications.",
    "solution": "Implemented the UniSuper SAFF File Solution. Optimised PeopleSoft Payroll reporting and business processes Delivered AMS, testing, deployment, and enhancement services. Provided continuous functional and technical consulting.",
    "modulesDeployed": [
      "1. Employee Central",
      "2. Payroll Integration",
      "3. Recruiting",
      "4. Onboarding",
      "5. Learning Management",
      "6. Performance & Goals"
    ],
    "outcomes": [
      "Improved compliance and reporting accuracy",
      "Reduced manual processing and operational effort.",
      "Enhanced payroll efficiency and data reliability.",
      "Delivered a stable, future-ready PeopleSoft environment supported by INK IT Solutions."
    ],
    "results": [
      {
        "metric": "Verified",
        "label": "Improved compliance and reporting accuracy"
      },
      {
        "metric": "Verified",
        "label": "Reduced manual processing and operational effort."
      },
      {
        "metric": "Verified",
        "label": "Enhanced payroll efficiency and data reliability."
      }
    ],
    "technologies": [
      "Employee Central",
      "Payroll Integration",
      "Recruiting",
      "Onboarding",
      "Learning Management",
      "Performance & Goals"
    ],
    "duration": "Multi-month rollout",
    "location": "Australia",
    "featured": true,
    "mainImage": "/images/case-studies/sunshine-coast-university-case-study-main.png",
    "thumbnailImage": "/images/case-studies/sunshine-coast-university-case-study-thumb.png",
    "remotePdfUrl": "https://careers.inkitsolutions.com.au/media/case_studies/pdfs/UniSC_Case_study.pdf"
  },
  {
    "slug": "deakin-university-case-study",
    "client": "Deakin University",
    "industry": "Higher Education",
    "region": "Australia",
    "category": "peoplesoft",
    "categoryLabel": "PeopleSoft",
    "title": "Deakin University Case Study",
    "tagline": "Deakin University partnered with INK IT Solutions to deliver PeopleSoft Application Managed Services across its HR and P...",
    "summary": "Deakin University partnered with INK IT Solutions to deliver PeopleSoft Application Managed Services across its HR and Payroll environment. Through expert functional and technical support, we helped maintain system stability, support compliance, and drive continuous improvements across critical business operations.",
    "challenge": "Support critical HR and Payroll operations Maintain a stable PeopleSoft environment. Meet ongoing business and compliance requirements. Deliver continuous improvements alongside BAU support.",
    "solution": "Delivered PeopleSoft HCM Application Managed Services. Provided support for Core HR, Payroll, Time & Labour, and ePerformance Managed incidents, problems, and change requests. Delivered payroll support, enhancements, and technical & functional consulting",
    "modulesDeployed": [
      "Employee Central",
      "EC Payroll",
      "Recruiting",
      "Onboarding",
      "Learning Management",
      "Performance & Goals",
      "Succession and development",
      "Recruitment Marketing",
      "Integration with CESAR"
    ],
    "outcomes": [
      "Maintained a stable and reliable PeopleSoft environment.",
      "Supported critical HR and Payroll business functions.",
      "Enabled ongoing compliance and continuous improvements.",
      "Built a trusted partnership spanning 7+ years with multiple contract renewals."
    ],
    "results": [
      {
        "metric": "Verified",
        "label": "Maintained a stable and reliable PeopleSoft environment."
      },
      {
        "metric": "Verified",
        "label": "Supported critical HR and Payroll business functions."
      },
      {
        "metric": "Verified",
        "label": "Enabled ongoing compliance and continuous improvements."
      }
    ],
    "technologies": [
      "Employee Central",
      "EC Payroll",
      "Recruiting",
      "Onboarding",
      "Learning Management",
      "Performance & Goals",
      "Succession and development",
      "Recruitment Marketing",
      "Integration with CESAR"
    ],
    "duration": "Multi-month rollout",
    "location": "Australia",
    "featured": true,
    "mainImage": "/images/case-studies/deakin-university-case-study-main.png",
    "thumbnailImage": "/images/case-studies/deakin-university-case-study-thumb.png",
    "remotePdfUrl": "https://careers.inkitsolutions.com.au/media/case_studies/pdfs/Deakin_Case_Study__2.pdf"
  },
  {
    "slug": "mediclinic-case-study",
    "client": "Mediclinic",
    "industry": "Healthcare",
    "region": "South Africa, Namibia, UAE, Switzerland",
    "category": "successfactors",
    "categoryLabel": "SuccessFactors",
    "title": "Mediclinic case study",
    "tagline": "MEDICLINIC is a renowned healthcare organization dedicated to providing high-quality medical services and advanced treat...",
    "summary": "MEDICLINIC is a renowned healthcare organization dedicated to providing high-quality medical services and advanced treatment options, ensuring the well-being of patients across various specialties.",
    "challenge": "The HR processes across different countries (South Africa, Namibia, UAE, Switzerland) were complex and varied, leading to inefficiencies, inconsistencies, and difficulties in managing them uniformly. The integration of country-specific systems and processes was complex, resulting in a lack of streamlined data flow and hindrances in decision-making.",
    "solution": "The complex and disparate HR processes were unified into a standardized and streamlined process that could be followed consistently across all countries. Implementing a standardized process using SuccessFactors allowed for efficient integration and alignment of HR operations, reducing complexities associated with different systems. Meticulously crafted the system adoption through comprehensive change management process with use of Global Template approach and later rolling out to individual countries. Used Rapid Deployment Solutions (RDS) for integration of SuccessFactors with SAP HCM and users were empowered through video assisted training for quick adoption.",
    "modulesDeployed": [
      "1. Employee Central",
      "2. Payroll",
      "3. Recruiting",
      "4. Onboarding",
      "5. Learning Management",
      "6. Performance & Goals",
      "7. Succession Planning and Career Development",
      "8. OpenText",
      "9. JAM",
      "10. Recruitment Marketing",
      "11. ECSC"
    ],
    "outcomes": [
      "A new tool with world-class best practices has been made available to work in each of the healthcare facilities across continents.",
      "Outstanding healthcare services have been made possible as all the necessary information is now readily available for scheduling nursing staff, reducing dependency on manual human intervention.",
      "The centralization of the HR ticketing system has helped in tracking the tickets, and the centrally available knowledge base has helped reduce the resolution time up to 30%.",
      "Our well-crafted user manuals have become HR policy documents."
    ],
    "results": [
      {
        "metric": "Verified",
        "label": "A new tool with world-class best practices has been made available to work in each of the healthcare facilities across continents."
      },
      {
        "metric": "Verified",
        "label": "Outstanding healthcare services have been made possible as all the necessary information is now readily available for scheduling nursing staff, reducing dependency on manual human intervention."
      },
      {
        "metric": "Verified",
        "label": "The centralization of the HR ticketing system has helped in tracking the tickets, and the centrally available knowledge base has helped reduce the resolution time up to 30%."
      }
    ],
    "technologies": [
      "Employee Central",
      "Payroll",
      "Recruiting",
      "Onboarding",
      "Learning Management",
      "Performance & Goals",
      "Succession Planning and Career Development",
      "OpenText",
      "JAM",
      "Recruitment Marketing",
      "ECSC"
    ],
    "duration": "Multi-month rollout",
    "location": "South Africa, Namibia, UAE, Switzerland",
    "featured": true,
    "mainImage": "/images/case-studies/mediclinic-case-study-main.png",
    "thumbnailImage": "/images/case-studies/mediclinic-case-study-thumb.png",
    "remotePdfUrl": "https://careers.inkitsolutions.com.au/media/case_studies/pdfs/Mediclinic_case_study_KKDgwSl.pdf"
  },
  {
    "slug": "transforming-emirati-airline",
    "client": "UAE Low-Cost Airline",
    "industry": "Aviation & Travel",
    "region": "UAE",
    "category": "successfactors",
    "categoryLabel": "SuccessFactors",
    "title": "Transforming Emirati Airline",
    "tagline": "One of the largest operators of low-cost airlines in the United Arab Emirates, with its main base located in the emirate...",
    "summary": "One of the largest operators of low-cost airlines in the United Arab Emirates, with its main base located in the emirate of Sharjah. They aimed to achieve streamlined and efficient operations across highly localized business practices.",
    "challenge": "Establishing localized process flows that could effectively accommodate regional nuances Managing diverse business processes across various geographical regions Centralizing and optimizing HR shared services Managing complex business processes across seven legal entities Aligning business users with Salesforce (SF) standard processes Navigating a complex third-party ecosystem",
    "solution": "Customized Salesforce to meet the complex requirements Supported a custom Fiori-based timesheet application Aligned the recruitment process with HR to break down silos Developed custom solutions to connect the hire-to-retire lifecycle Created dashboards for key personnel and management to facilitate faster decision-making Enabled Arabic language with right-to-left translations Handled complex country-specific salary and allowance computations using rules",
    "modulesDeployed": [
      "Employee Central",
      "EC Payroll",
      "Recruiting",
      "Onboarding",
      "Learning Management",
      "Performance & Goals",
      "Succession and development",
      "BTP APP: Flexible Timesheet",
      "Recruitment Marketing",
      "Integration with CESAR"
    ],
    "outcomes": [
      "Automation: Automated employee replication from Employee Central to Employee Central Payroll (ECP) every 15 minutes",
      "Workflow Efficiency: Reduced transaction time by enabling workflows",
      "Streamlined Recruitment: Streamlined recruitment processes with system-defined process strategies",
      "Personalized Dashboards: Personalized dashboards helped key stakeholders and regional leads make quicker decisions",
      "Reporting: Easy, quick and accurate reports for informed decision-making",
      "Cost Reduction: Yearly service costs were substantially reduced"
    ],
    "results": [
      {
        "metric": "Automation",
        "label": "Automated employee replication from Employee Central to Employee Central Payroll (ECP) every 15 minutes"
      },
      {
        "metric": "Workflow Efficiency",
        "label": "Reduced transaction time by enabling workflows"
      },
      {
        "metric": "Streamlined Recruitment",
        "label": "Streamlined recruitment processes with system-defined process strategies"
      }
    ],
    "technologies": [
      "Employee Central",
      "EC Payroll",
      "Recruiting",
      "Onboarding",
      "Learning Management",
      "Performance & Goals",
      "Succession and development",
      "BTP APP: Flexible Timesheet",
      "Recruitment Marketing",
      "Integration with CESAR"
    ],
    "duration": "Multi-month rollout",
    "location": "UAE",
    "featured": true,
    "mainImage": "/images/case-studies/transforming-emirati-airline-main.png",
    "thumbnailImage": "/images/case-studies/transforming-emirati-airline-thumb.png",
    "remotePdfUrl": "https://careers.inkitsolutions.com.au/media/case_studies/pdfs/Transforming_Emirati_Airline_NqMWOEy.pdf"
  },
  {
    "slug": "rennaissance-services-case-study",
    "client": "Renaissance Services",
    "industry": "Facilities Management & Services",
    "region": "Oman",
    "category": "successfactors",
    "categoryLabel": "SuccessFactors",
    "title": "Renaissance Services case study",
    "tagline": "Renaissance is a leading international facilities management and service solutions company, listed in Oman on the Muscat...",
    "summary": "Renaissance is a leading international facilities management and service solutions company, listed in Oman on the Muscat Stock Exchange. They offer world-class hard and soft facilities management, fully integrated IFM solutions and operate the Renaissance Villages.",
    "challenge": "Facility Management (FMS) faced challenges in efficiently managing its diverse departments and organizational complexities. FMS had unique operational requirements that the standard SuccessFactors (SF) application couldn't fully address. The need for Arabic language support with right-to-left translations and complex country-specific salary and allowance calculations posed linguistic and localization challenges.",
    "solution": "SuccessFactors was implemented across the entire organization, accommodating the complexities of all departments. Custom solutions were developed, leveraging various MDF objects, to meet FMS's unique operational needs. Arabic language support with right-to-left translations was enabled, and complex country-specific salary and allowance calculations were integrated using a Rules engine.",
    "modulesDeployed": [
      "1. Employee Central",
      "2. Payroll Integration",
      "3. Employee Central Payroll (ECP)"
    ],
    "outcomes": [
      "SuccessFactors enabled the automation of the Employee replication program from Employee Central to Employee Central Payroll (ECP) every 15 minutes, significantly reducing manual effort and transaction times.",
      "Recruitment processes were streamlined through the implementation of system-defined process strategies.",
      "Consolidating all legal entities into a single system reduced maintenance costs, leading to substantial yearly service cost reductions.",
      "Manual interventions were eliminated, making leave settlement applications more convenient.",
      "Tailor-made reports (Canvas - pivot) provided accurate and effective decision-making support for this large, human-intensive organization, enabling timely and accurate decisions."
    ],
    "results": [
      {
        "metric": "Verified",
        "label": "SuccessFactors enabled the automation of the Employee replication program from Employee Central to Employee Central Payroll (ECP) every 15 minutes, significantly reducing manual effort and transaction times."
      },
      {
        "metric": "Verified",
        "label": "Recruitment processes were streamlined through the implementation of system-defined process strategies."
      },
      {
        "metric": "Verified",
        "label": "Consolidating all legal entities into a single system reduced maintenance costs, leading to substantial yearly service cost reductions."
      }
    ],
    "technologies": [
      "Employee Central",
      "Payroll Integration",
      "Employee Central Payroll (ECP)"
    ],
    "duration": "Multi-month rollout",
    "location": "Oman",
    "featured": true,
    "mainImage": "/images/case-studies/rennaissance-services-case-study-main.png",
    "thumbnailImage": "/images/case-studies/rennaissance-services-case-study-thumb.png",
    "remotePdfUrl": "https://careers.inkitsolutions.com.au/media/case_studies/pdfs/Rennaissance_Services_case_study_A05Eqec.pdf"
  },
  {
    "slug": "al-tasnim-case-study",
    "client": "Al Tasnim",
    "industry": "Construction, Infrastructure & Engineering",
    "region": "Oman",
    "category": "successfactors",
    "categoryLabel": "SuccessFactors",
    "title": "Al Tasnim case study",
    "tagline": "AL Tasnim is a prominent and diversified company, known for its exceptional contributions in construction, infrastructur...",
    "summary": "AL Tasnim is a prominent and diversified company, known for its exceptional contributions in construction, infrastructure, and engineering projects.",
    "challenge": "Absence of standardized processes within the organization Resource Planning and Allocation Process Configuration for Diverse Workforce Grading vs Pay Structure Alignment",
    "solution": "Provided customized Human Experience Management solutions to fit the organization's unique requirements. Employed adept consultative skills to ease the organizational change process and foster smooth transitions. Streamlined resource planning and allocation by centralizing employee data, skills information, and availability details. Facilitated process customization by offering configurable workflows, allowing them to tailor distinct processes for blue-collar and white-collar employees. Established standardized compensation frameworks, ensuring equitable pay practices and industry-aligned grading across the workforce.",
    "modulesDeployed": [
      "Employee Central",
      "Recruitment Marketing",
      "Payroll",
      "Onboarding",
      "Recruiting",
      "SAP Cloud Platform"
    ],
    "outcomes": [
      "The organization is now able to efficiently utilize workers' billable utilization while minimizing idle hours.",
      "Time to hire, whether directly or through third-party suppliers, has improved by 60% due to structured and streamlined processes.",
      "Increased employee engagement is achieved through a consistent self-service model, empowering and providing visibility to end users about employees working on different projects and sites.",
      "Highly informative management dashboards are made accessible to key stakeholders and decision-makers, enabling access to various success metrics for organizational or project profitability."
    ],
    "results": [
      {
        "metric": "Verified",
        "label": "The organization is now able to efficiently utilize workers' billable utilization while minimizing idle hours."
      },
      {
        "metric": "Verified",
        "label": "Time to hire, whether directly or through third-party suppliers, has improved by 60% due to structured and streamlined processes."
      },
      {
        "metric": "Verified",
        "label": "Increased employee engagement is achieved through a consistent self-service model, empowering and providing visibility to end users about employees working on different projects and sites."
      }
    ],
    "technologies": [
      "Employee Central",
      "Recruitment Marketing",
      "Payroll",
      "Onboarding",
      "Recruiting",
      "SAP Cloud Platform"
    ],
    "duration": "Multi-month rollout",
    "location": "Oman",
    "featured": true,
    "mainImage": "/images/case-studies/al-tasnim-case-study-main.png",
    "thumbnailImage": "/images/case-studies/al-tasnim-case-study-thumb.png",
    "remotePdfUrl": "https://careers.inkitsolutions.com.au/media/case_studies/pdfs/Al_Tasnim_case_study_ieNsa55.pdf"
  },
  {
    "slug": "abunayyan-group-case-study",
    "client": "Abunayyan Group",
    "industry": "Industrial & Infrastructure Conglomerate",
    "region": "Saudi Arabia",
    "category": "successfactors",
    "categoryLabel": "SuccessFactors",
    "title": "Abunayyan Group case study",
    "tagline": "The Abunayyan Group is a prominent Saudi Arabian conglomerate with diverse business interests spanning sectors like wate...",
    "summary": "The Abunayyan Group is a prominent Saudi Arabian conglomerate with diverse business interests spanning sectors like water, power, oil, and industrial services. Founded in 1950, it has grown to become a leading player in the region's infrastructure and industrial development.",
    "challenge": "Disparate operating model within legacy HCM system across 19 legal entities Complex HR business processes affected by the disparate systems Ensuring common business processes across all legal entities Incorporating country-specific localization processes, including annual leaves, gratuities, and taxes Fragmented Travel Management Disconnected Systems and Data Silos Inefficient and Inflexible Compensation Management Fragmented and Disconnected IT Ecosystem",
    "solution": "Implemented a comprehensive Change Management process to drive common business processes across all legal entities. Successfully transitioned from the disparate systems to a unified standard process using SuccessFactors. Incorporated country-specific localization processes into the HR system. Developed a cloud-based travel solution for use by all employees in the 19 entities. Ensured tight integration between the travel solution and SuccessFactors. Created a flexible and configurable sales incentive plan calculator for variable pay disbursement. Achieved tight integration between key applications, including SuccessFactors, AD, and OpenText.",
    "modulesDeployed": [
      "Employee Central",
      "Compensation",
      "Recruiting",
      "JAM",
      "Onboarding",
      "Recruitment Marketing",
      "Travel Management",
      "Performance & Goals"
    ],
    "outcomes": [
      "With SuccessFactors in place, the management dashboard helped the CEO, COO, and regional leads monitor employee data on a day-to-day basis.",
      "Having one system for all legal entities reduced maintenance costs, substantially reducing yearly service expenses.",
      "Self Service options helped reduce HR queries by 70%.",
      "There is a quantifiable measurement of a 30% reduction in transaction time with the enablement of workflows.",
      "Sales incentive plans become more structured by linking incentives with variable pays to well-defined KRAs."
    ],
    "results": [
      {
        "metric": "Verified",
        "label": "With SuccessFactors in place, the management dashboard helped the CEO, COO, and regional leads monitor employee data on a day-to-day basis."
      },
      {
        "metric": "Verified",
        "label": "Having one system for all legal entities reduced maintenance costs, substantially reducing yearly service expenses."
      },
      {
        "metric": "Verified",
        "label": "Self Service options helped reduce HR queries by 70%."
      }
    ],
    "technologies": [
      "Employee Central",
      "Compensation",
      "Recruiting",
      "JAM",
      "Onboarding",
      "Recruitment Marketing",
      "Travel Management",
      "Performance & Goals"
    ],
    "duration": "Multi-month rollout",
    "location": "Saudi Arabia",
    "featured": true,
    "mainImage": "/images/case-studies/abunayyan-group-case-study-main.png",
    "thumbnailImage": "/images/case-studies/abunayyan-group-case-study-thumb.png",
    "remotePdfUrl": "https://careers.inkitsolutions.com.au/media/case_studies/pdfs/Abunayyan_Group_case_study_j0S9BMh.pdf"
  },
  {
    "slug": "alfanar-case-study",
    "client": "Alfanar",
    "industry": "Electrical Manufacturing & EPC",
    "region": "Saudi Arabia",
    "category": "successfactors",
    "categoryLabel": "SuccessFactors",
    "title": "Alfanar case study",
    "tagline": "Alfanar specializes in manufacturing electrical construction products and EPC solutions for both conventional and renewa...",
    "summary": "Alfanar specializes in manufacturing electrical construction products and EPC solutions for both conventional and renewable power plants. They also provide engineering services and design engineering.",
    "challenge": "Managing HR processes across 26 legal entities with diverse locations, processes, and policies. Addressing unique, nonstandard processes not covered by standard HR solutions. Meeting bilingual needs, including Arabic language support, right-to-left translations, and complex country-specific salary calculations. Adapting to each business entity's distinct incentive parameter configurations, necessitating HR system flexibility.",
    "solution": "Implemented SuccessFactors across 26 legal entities, encompassing 16,000 employees. Utilized extensive solutioning expertise to create tailored enhancements for SuccessFactors, accommodating nonstandard processes. Developed a highly responsive, adaptable, and bilingual career site to streamline talent acquisition and facilitate complex talent tracking through analytical processes. Configured a variable pay calculator with the flexibility to adapt to the unique incentive parameter configurations of each business entity. Automated custom SuccessFactors MDF portlets through SAP Cloud Platform Integration (CPI). Enabled Arabic language support with full right-to-left translations and incorporated complex country-specific salary and allowance calculations using a Rules engine.",
    "modulesDeployed": [
      "1. Employee Central",
      "2. Payroll Integration",
      "3. Recruiting",
      "4. Onboarding",
      "5. Learning Management",
      "6. Performance & Goals",
      "7. Compensation",
      "8. Succession & Development",
      "9. Workforce Analytics",
      "10. Variable Pay",
      "11. Workforce Planning",
      "12. JAM",
      "13. Recruitment Marketing",
      "14. Travel Management",
      "15. ECSC"
    ],
    "outcomes": [
      "SuccessFactors implementation resulted in a 75% reduction in manual effort for",
      "Compensation and Variable Pay calculation.",
      "Recruitment processes were streamlined with system-defined process strategies.",
      "The bilingual Career Site played a pivotal role in sourcing candidates for various frontline",
      "and back office jobs, leading to a 25% reduction in recruitment expenses.",
      "Rich analytical dashboards with predefined Key Performance Indicators (KPIs)",
      "empowered key stakeholders to make timely and accurate decisions, significantly",
      "improving the corporation's bottom-line."
    ],
    "results": [
      {
        "metric": "Verified",
        "label": "SuccessFactors implementation resulted in a 75% reduction in manual effort for"
      },
      {
        "metric": "Verified",
        "label": "Compensation and Variable Pay calculation."
      },
      {
        "metric": "Verified",
        "label": "Recruitment processes were streamlined with system-defined process strategies."
      }
    ],
    "technologies": [
      "Employee Central",
      "Payroll Integration",
      "Recruiting",
      "Onboarding",
      "Learning Management",
      "Performance & Goals",
      "Compensation",
      "Succession & Development",
      "Workforce Analytics",
      "Variable Pay",
      "Workforce Planning",
      "JAM",
      "Recruitment Marketing",
      "Travel Management",
      "ECSC"
    ],
    "duration": "Multi-month rollout",
    "location": "Saudi Arabia",
    "featured": true,
    "mainImage": "/images/case-studies/alfanar-case-study-main.png",
    "thumbnailImage": "/images/case-studies/alfanar-case-study-thumb.png",
    "remotePdfUrl": "https://careers.inkitsolutions.com.au/media/case_studies/pdfs/Alfanar_case_study_2F9k8IY.pdf"
  },
  {
    "slug": "maxitrans-case-study",
    "client": "MaxiTRANS",
    "industry": "Transport & Manufacturing",
    "region": "Australia",
    "category": "sap-fsm",
    "categoryLabel": "SAP FSM",
    "title": "MaxiTRANS Case Study",
    "tagline": "By implementing SAP FSM, MaxiTRANS transformed its field service operations, resulting in higher technician productivity...",
    "summary": "By implementing SAP FSM, MaxiTRANS transformed its field service operations, resulting in higher technician productivity, improved customer satisfaction, and streamlined end to end service processes. The success of the implementation also provided MaxiTRANS with a scalable solution to manage its growing field service demands in the future.",
    "challenge": "MaxiTRANS faced a challenge of efficiently managing its field service operations. Their existing processes were highly manual and decentralised, leading to inefficiencies such as: Difficulty scheduling the right technicians with the necessary skills. Lack of real-time visibility into field operations. Disconnected Systems Inconsistent service delivery with limited mobility Limited insights into technician productivity and customer satisfaction",
    "solution": "Smart Scheduling and Dispatching Mobile Field Service App Analytics and Reporting Knowledge Management Contract Management Inventory and Parts Management Integration with SAP S/4HANA and other SAP CX solutions Predictive Maintenance",
    "modulesDeployed": [],
    "outcomes": [
      "Improvement in First-Time Fix Rate",
      "Increase in Technician Utilisation",
      "Faster Response Times",
      "Reduction in Service Delivery Costs",
      "Real-Time Insights for Better DecisionMaking",
      "Scalable Platform for Future Growth"
    ],
    "results": [
      {
        "metric": "Verified",
        "label": "Improvement in First-Time Fix Rate"
      },
      {
        "metric": "Verified",
        "label": "Increase in Technician Utilisation"
      },
      {
        "metric": "Verified",
        "label": "Faster Response Times"
      }
    ],
    "technologies": [],
    "duration": "Multi-month rollout",
    "location": "Australia",
    "featured": true,
    "mainImage": "/images/case-studies/maxitrans-case-study-main.png",
    "thumbnailImage": "/images/case-studies/maxitrans-case-study-thumb.png",
    "remotePdfUrl": "https://careers.inkitsolutions.com.au/media/case_studies/pdfs/MaxiTRANS_case_study_TrRv4r2.pdf"
  },
  {
    "slug": "chatink-gateway-to-start-conversation",
    "client": "ChatINK (INK IT Product)",
    "industry": "Enterprise Recruitment & HR Tech",
    "region": "Global",
    "category": "ink-it-products",
    "categoryLabel": "INK IT Products",
    "title": "ChatINK: Gateway to start conversation",
    "tagline": "ChatINK bridges a critical gap in recruitment by streamlining two-way communication between recruiters and candidates. W...",
    "summary": "ChatINK bridges a critical gap in recruitment by streamlining two-way communication between recruiters and candidates. With real-time messaging, automated reminders, and centralised communication, it accelerates hiring, cuts costs, and boosts candidate satisfaction.",
    "challenge": "Recruiters often struggle with keeping candidates engaged throughout the recruitment process. Inefficient communication channels lead to delayed responses, missed opportunities, and lower candidate satisfaction. INK IT Solutions identified the need for a streamlined, centralised messaging platform to facilitate real-time communication between recruiters and candidates, ensuring faster job closures and a more engaging experience.",
    "solution": "ChatINK’s bi-directional messaging platform empowers recruiters with direct, real-time communication. Through integration with the SuccessFactors platform, ChatINK enables: Centralised text messaging for easy tracking and management of candidate interactions. Automated reminders to reduce interview no-shows. Real-time scheduling flexibility to better accommodate candidates. Multichannel communication, guiding candidates to critical emails and updates.",
    "modulesDeployed": [],
    "outcomes": [
      "Higher Job Closure Rates:",
      "Faster responses from candidates lead to quicker hiring decisions.",
      "Reduced Interview No-Shows:",
      "Automatic scheduling reminders increase interview attendance.",
      "Streamlined Recruitment:",
      "Recruiters handle all communications from a single platform, reducing administrative burdens.",
      "Improved Candidate Experience:",
      "Personal, timely communication makes candidates feel valued, enhancing the overall recruitment experience."
    ],
    "results": [
      {
        "metric": "Higher Job Closure Rates",
        "label": ""
      },
      {
        "metric": "Verified",
        "label": "Faster responses from candidates lead to quicker hiring decisions."
      },
      {
        "metric": "Reduced Interview No-Shows",
        "label": ""
      }
    ],
    "technologies": [],
    "duration": "Multi-month rollout",
    "location": "Global",
    "featured": true,
    "mainImage": "/images/case-studies/chatink-gateway-to-start-conversation-main.png",
    "thumbnailImage": "/images/case-studies/chatink-gateway-to-start-conversation-thumb.png",
    "remotePdfUrl": "https://careers.inkitsolutions.com.au/media/case_studies/pdfs/ChatINK_Case_study_Agymr2a.pdf"
  },
  {
    "slug": "charting-success-together",
    "client": "Freighter Group Australia",
    "industry": "Transport Equipment Manufacturing",
    "region": "Australia",
    "category": "successfactors",
    "categoryLabel": "SuccessFactors",
    "title": "CHARTING SUCCESS TOGETHER",
    "tagline": "Freighter Group Australia decided to implement SAP Sales Cloud Version 2 to digitalize and centralize its sales force ma...",
    "summary": "Freighter Group Australia decided to implement SAP Sales Cloud Version 2 to digitalize and centralize its sales force management.",
    "challenge": "Freighter Group Australia a faced challenges with outdated manufacturing processes, high operational costs, and increased competition, which prompted a digital transformation strategy to ensure business sustainability and innovation. The challenges they were facing: Inefficient Sales Operations: Manual processes and disparate systems resulted in sales inefficiency. Limited Real-Time Visibility: : A lack of real-time data on field operations can hinder decision-making, further impacting customer relationships and sales performance Disconnected Customer Data: : Without a unified CRM system, customer information may be fragmented across departments. This led to inconsistent customer insights, missed sales opportunities, and a lack of personalized customer engagement. Scalability Challenges: As companies grow, existing systems may struggle to handle increased workloads, leading to bottlenecks and reduced efficiency.",
    "solution": "Enhanced visibility into customer insights, driving more informed decision-making. Enabling more accurate sales forecasts and proactive measures to meet sales targets. Improve sales productivity by enabling process automation and collaboration. Streamline the sales process to improved sales efficiency",
    "modulesDeployed": [
      "Account & Contact Management",
      "Guided Selling",
      "Pipeline and Forecast Management",
      "Real-Time Analytics & Reporting",
      "Mobile Accessibility",
      "Sales Activity Management with outlook integration",
      "Lead and opportunity management",
      "Collaboration selling with Microsoft Team integration"
    ],
    "outcomes": [
      "Employee Central",
      "Improved Sales Efficiency",
      "Streamlined and automated sales processes improve sales productivity.",
      "Enhanced customer insight and engagement",
      "Scalable Platform for Future Growth",
      "Real-Time Visibility and DataDriven Decision Making"
    ],
    "results": [
      {
        "metric": "Verified",
        "label": "Employee Central"
      },
      {
        "metric": "Verified",
        "label": "Improved Sales Efficiency"
      },
      {
        "metric": "Verified",
        "label": "Streamlined and automated sales processes improve sales productivity."
      }
    ],
    "technologies": [
      "Account & Contact Management",
      "Guided Selling",
      "Pipeline and Forecast Management",
      "Real-Time Analytics & Reporting",
      "Mobile Accessibility",
      "Sales Activity Management with outlook integration",
      "Lead and opportunity management",
      "Collaboration selling with Microsoft Team integration"
    ],
    "duration": "Multi-month rollout",
    "location": "Australia",
    "featured": true,
    "mainImage": "/images/case-studies/charting-success-together-main.png",
    "thumbnailImage": "/images/case-studies/charting-success-together-thumb.png",
    "remotePdfUrl": "https://careers.inkitsolutions.com.au/media/case_studies/pdfs/Freighter_X_INK_IT_SAP_Sales_Cloud_V-2.0_Case_Study_2.pdf"
  }
];

export function getCaseStudyBySlug(slug: string): CaseStudyItem | undefined {
  return caseStudiesData.find((study) => study.slug === slug);
}
