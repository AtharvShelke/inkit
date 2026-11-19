export interface Testimonial {
  id: string;
  quoteTitle: string;
  quote: string;
  client: string;
  role: string;
  logoSrc?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'bapcor',
    quoteTitle: '“We all work as one”',
    quote:
      'We work in close partnership with the experts from SAP-INK partnership, who we’ve embedded into our continuous innovation processes. We see these experts as part of our team for SAP Service Cloud, and we all work as one with business stakeholders, partners, and on projects.',
    client: 'Bapcor',
    role: 'Digital Transformation Head',
  },
  {
    id: 'renaissance',
    quoteTitle: '“Excellent”',
    quote:
      'Renaissance has completed the HR transformation journey with SAP SuccessFactors implementation and running payroll for 8500++ employees. We are very proud to have gone with INK IT Solutions as our implementation partner for this project, who did an excellent job. Kudos to our cross functional project team from HR, Finance, IT and operations who worked really hard along with the INK IT Team.',
    client: 'Renaissance Services',
    role: 'Chief People Officer',
  },
  {
    id: 'titan-ict',
    quoteTitle: '“Simple, Collaborative & Cost Effective”',
    quote:
      'INK IT’s E3 CX Cloud is a great SAP solution which allows our Sales & Service teams to have a unified customer experience. We selected E3 CX Cloud, as we needed a simple to use, collaborative and cost effective solution to help solve three core problems – Have single source of truth for Customer Data, avoid multiple systems and connect Sales & Service as one.',
    client: 'Titan ICT',
    role: 'Sales Head',
    logoSrc: '/brand/logos/titan-ict.png',
  },
  {
    id: 'deakin',
    quoteTitle: '“Highly skilled, tremendous support”',
    quote:
      'INK IT Solutions has helped us in a spectrum of PeopleSoft services such as ad-hoc staffing, application support, enhancements, technical and functional consulting. Their team is highly skilled in HCM Global payroll and their support over the last year has been tremendous. We are glad to have them as our support partners. Their professionalism and pricing models are very competitive and hard to match.',
    client: 'Deakin University',
    role: 'Lead, HR System',
    logoSrc: '/brand/logos/deakin-university.png',
  },
  {
    id: 'discoverr',
    quoteTitle: '“Helped us from day one”',
    quote:
      'INK IT Solutions has helped us from day one as our implementation partner. Our product Brang required integration between the website, our mobile application and our route optimization application. 3 different systems and all needed to talk to each other for a seamless operation. INK IT came on board and created phased implementation approach and guided us through out to complete a successful end-to-end implementation.',
    client: 'Discoverr.AI (BrangChain)',
    role: 'Chief Executive Officer',
  },
  {
    id: 'essity',
    quoteTitle: '“Practical excellence”',
    quote:
      'The collaboration with the INK CAS Team has also been significant for us, providing valuable practical excellence and expertise for upfront project delivery and platform operation, and Lenovo has also honed a team with vision and digital mindset',
    client: 'Essity',
    role: 'CIO',
    logoSrc: '/brand/logos/essity.png',
  },
  {
    id: 'electrolux',
    quoteTitle: '“Strong commitment”',
    quote:
      'It’s fantastic to hear about the close partnership between our experts and INK. Embedding INK experts into your continuous innovation processes shows a strong commitment to collaboration and leveraging expertise for the success of SAP CX Stack.',
    client: 'Electrolux',
    role: 'Technology Head',
    logoSrc: '/brand/logos/electroluxgroup.png',
  },
  {
    id: 'mitre10',
    quoteTitle: '“Expert guidance”',
    quote:
      'SAP technologies, along with expert guidance from INK CAS allowed us to quickly and effectively roll out the app with overall buy-in from everyone involved. We couldn’t ask for a better partner.',
    client: 'Mitre10',
    role: 'Senior Vice President of Development and Innovation',
  },
  {
    id: 'zespri',
    quoteTitle: '“Professional team”',
    quote:
      'Thanks to INK IT CAS, we had a professional team to safeguard our transformation and digitalization journey based on SAP CX cloud',
    client: 'Zespri',
    role: 'Principal Client Delivery Manager',
  },
];
