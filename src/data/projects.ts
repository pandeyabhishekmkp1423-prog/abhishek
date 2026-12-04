export type ProjectCategory = 'Applications' | 'Websites' | 'Other Projects';

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  featured?: boolean;
  shortDescription: string;
  url: string | null;
  image?: string;
  imageAlt?: string;
  overview: string;
  problem?: string;
  solution?: string;
  functionality?: string[];
  technologies?: string[];
  notes?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'garage-management-system',
    title: 'Garage Management System',
    category: 'Applications',
    featured: true,
    shortDescription:
      'Multi-branch automotive workshop ERP covering job cards, inventory, GST billing, and vehicle delivery.',
    url: 'https://early-olivedrab-sandpiper-32.hostingersite.com/branch/login',
    image: '/images/optimized/garage-management-system.webp',
    imageAlt:
      'Garage Management System workspace selection and login interface for multi-branch automotive operations',
    overview:
      'A workshop management platform built for multi-branch automotive operations (Brotherrs Automobiles GMS), organizing customer intake through billing and final vehicle delivery.',
    problem:
      'Multi-branch workshops need strict separation between branch operations, staff roles, spare-parts inventory, and billing approvals to prevent errors and unauthorized overrides.',
    solution:
      'Built a role-isolated workshop ERP with dedicated workspaces for Business Admin, Garage Manager, Branch Operations, Service Desk, Workshop Floor, Technician Bay, Inventory & Spares, Accounts & Finance, HR & Payroll, CRM & Retention, and Pickup & Delivery.',
    functionality: [
      'Digital job cards and workshop bay scheduling',
      'Double-entry stock ledger and spare-parts inventory management',
      'GST billing and maker-checker approval controls for refunds and overrides',
      'Strict branch scoping and role-based workspace isolation',
    ],
    technologies: ['Web Application', 'Role-Based Access Control', 'Multi-Branch ERP Architecture'],
  },
  {
    slug: 'babas-pk-dedu-school-erp',
    title: 'Babas PK Dedu — School ERP',
    category: 'Applications',
    featured: true,
    shortDescription:
      'Institution website and school ERP for student records, fee administration, academic operations, and reports.',
    url: 'https://babaspkdedu.in/admin',
    image: '/images/optimized/babas-pk-dedu-school-erp.webp',
    imageAlt:
      'Babas PK Dedu college website and School ERP admin login dashboard preview',
    overview:
      'A combined public institution website and administrative School ERP built for Baba Sudama Pandey Kalawati Devi Inter College in Kushinagar, Uttar Pradesh.',
    problem:
      'Educational institutions need both an accessible public-facing site for parents and prospective students and a structured internal system to handle admissions, fees, and student records.',
    solution:
      'Developed the public college portal alongside an authenticated administrative panel with role-based access for day-to-day school operations.',
    functionality: [
      'Public college website covering admissions, curriculum, visionaries, and gallery',
      'Student management and academic operations tracking',
      'Fee administration and institutional reporting',
      'Role-based access control for administrative staff',
    ],
    technologies: ['Web Platform', 'Admin ERP Dashboard', 'Role-Based Authentication'],
  },
  {
    slug: 'vibemerger-crm',
    title: 'Vibemerger CRM',
    category: 'Applications',
    featured: true,
    shortDescription:
      'Unified operations and CRM platform for employee roles, attendance, client tracking, and internal workflows.',
    url: 'https://portal.vibemergers.com/',
    image: '/images/optimized/vibemerger-crm.webp',
    imageAlt:
      'Vibemerger Operations CRM employee workspace login and portal interface',
    overview:
      'An internal business operations and CRM workspace built to centralize client coordination, staff self-service, and operational governance.',
    problem:
      'Growing service teams struggle when attendance, role permissions, client credentials, and project tasks live across disconnected spreadsheets and tools.',
    solution:
      'Created a unified operational portal with distinct workspaces for employees, managers, admins, and IT teams under cookie-based SPA authentication.',
    functionality: [
      'Employee and role-based access control & permissions',
      'Timezone-aware attendance tracking (Asia/Kolkata)',
      'Operations, project tasks, and performance tracking',
      'Encrypted client credentials vault and confidential reporting workflows',
    ],
    technologies: ['SPA Frontend', 'Laravel Sanctum Auth', 'Role-Based Permissions'],
  },
  {
    slug: 'scentrun',
    title: 'Scentrun',
    category: 'Websites',
    featured: true,
    shortDescription:
      'Perfume e-commerce storefront and business management dashboard covering orders, inventory, CRM, and offers.',
    url: 'https://scentrun.com/',
    image: '/images/optimized/scentrun.webp',
    imageAlt:
      'Scentrun perfume e-commerce storefront and admin sales dashboard showcase',
    overview:
      'A complete perfume e-commerce platform pairing a luxury storefront experience with an integrated store management dashboard.',
    problem:
      'Direct-to-consumer fragrance brands need an inviting browsing and gifting experience on the front end while keeping stock, orders, offers, and customer retention easy to manage.',
    solution:
      'Built both the customer-facing storefront—with search, curated gifting, scent discovery, and loyalty points—and the backend admin dashboard for orders, inventory, and sales reports.',
    functionality: [
      'Online storefront with product search, gifting categories, and checkout',
      'Inventory, product catalog, and order lifecycle management',
      'Customer CRM, loyalty points, and promotional offers & coupons',
      'Admin analytics for orders, sales overview, and reporting',
    ],
    technologies: ['E-Commerce Storefront', 'Admin Dashboard', 'CRM & Inventory System'],
  },
  {
    slug: 'vibemergers',
    title: 'Vibemergers',
    category: 'Websites',
    shortDescription: 'Corporate website and digital presence for an IT services and digital marketing company.',
    url: 'https://vibemergers.com/',
    overview:
      'Corporate website representing Vibemergers across web development, SEO, paid advertising, and digital services.',
    problem:
      'An IT and digital services company needed a clear online presence to communicate its capabilities, showcase work, and convert service inquiries.',
    solution:
      'Designed and built a structured corporate website featuring service breakdowns, portfolio highlights, and consultation booking pathways.',
    functionality: [
      'Service overview pages and structured navigation',
      'Portfolio and case-study presentation',
      'Strategy call and lead inquiry entry points',
    ],
    notes: 'Screenshots for this project are not archived locally; the live website can be viewed directly.',
  },
  {
    slug: 'swapnil-pandey-portfolio',
    title: 'Swapnil Pandey — Personal Portfolio',
    category: 'Websites',
    shortDescription: 'Personal portfolio website and online presence.',
    url: 'https://swapnilpandeyg.com/',
    overview: 'A focused personal portfolio website presenting profile details, background, and contact options online.',
    functionality: ['Personal introduction and profile structure', 'Responsive layout across mobile and desktop'],
    notes: 'Extended technical details and screenshots are available on request or via the live website.',
  },
  {
    slug: 'metawaves-lms',
    title: 'Metawaves LMS',
    category: 'Applications',
    shortDescription: 'Learning management platform for students and instructors.',
    url: 'https://metawaves.ai/',
    overview:
      'A web-based learning management system designed to organize courses, student access, and instructor workflows.',
    functionality: [
      'Structured learning workflows for students and instructors',
      'Web application interface accessible across devices',
    ],
    notes: 'Detailed internal screens and module documentation are available on request.',
  },
  {
    slug: 'sarvjan-hit-party',
    title: 'Sarvjan Hit Party',
    category: 'Websites',
    shortDescription: 'Political party website with public information and membership workflows.',
    url: 'https://sarvjanhitparty.org/',
    overview:
      'Official web platform built for public outreach, organizational updates, and online membership registration workflows.',
    functionality: [
      'Public information and organizational pages',
      'Online membership registration workflow',
    ],
  },
  {
    slug: 'aakaar-digital',
    title: 'Aakaar Digital',
    category: 'Websites',
    shortDescription: 'Digital marketing and IT solutions company website.',
    url: 'https://aakaardigital.com/',
    overview: 'Business website built to present digital marketing and IT service offerings clearly to prospective clients.',
    functionality: ['Service presentation and inquiry structure', 'Responsive multi-section layout'],
  },
  {
    slug: 'vyom-media',
    title: 'Vyom Media',
    category: 'Websites',
    shortDescription: 'Digital agency website with SEO-focused business positioning.',
    url: 'https://vyommedia.com/',
    overview:
      'Agency website structured around search visibility, clear service messaging, and responsive performance.',
    functionality: ['SEO-conscious page structure and metadata', 'Service overview and client contact flow'],
  },
  {
    slug: 'pavaki-infra',
    title: 'Pavaki Infra',
    category: 'Websites',
    shortDescription: 'Construction and infrastructure company website project.',
    url: 'https://pavakiinfra.com/',
    overview:
      'Corporate website presenting construction and infrastructure capabilities, company profile, and business contact information.',
    functionality: ['Company profile and project capability pages', 'Responsive web presentation'],
  },
  {
    slug: 'canada-digital-tech',
    title: 'Canada Digital Tech',
    category: 'Websites',
    shortDescription: 'Corporate website and digital presence project.',
    url: 'https://canadadigitaltech.ca/',
    overview: 'Business website built to establish a clean digital presence for technical and consulting services.',
  },
  {
    slug: 'maple-tech-solutions',
    title: 'Maple Tech Solutions',
    category: 'Websites',
    shortDescription: 'Corporate website and digital presence project.',
    url: 'https://mapletechsolution.ca/',
    overview: 'Company website presenting technology services and business contact pathways.',
  },
  {
    slug: 'techvora-inc',
    title: 'TechVora Inc.',
    category: 'Websites',
    shortDescription: 'Business website and digital presence project.',
    url: 'https://techvorainc.ca/',
    overview: 'Corporate web presence built for clarity, responsiveness, and service discovery.',
  },
  {
    slug: 'my-cosmetic-surgery',
    title: 'My Cosmetic Surgery',
    category: 'Websites',
    shortDescription: 'Healthcare clinic website and digital presence project.',
    url: 'https://mycosmeticsurgery.in/',
    overview: 'Informational website structured around treatment discovery, clinic details, and patient inquiries.',
  },
  {
    slug: 'cigna-uspills',
    title: 'Cigna USPills',
    category: 'Websites',
    shortDescription: 'E-commerce and web storefront project.',
    url: 'https://cignauspills.com/',
    overview: 'Web storefront project built for online catalog browsing and customer inquiries.',
  },
  {
    slug: 'dv-kids-castle',
    title: 'DV Kids Castle',
    category: 'Other Projects',
    shortDescription: 'Shopify e-commerce store setup and customization.',
    url: null,
    overview: 'An e-commerce project built on Shopify for children’s products and online retail.',
    technologies: ['Shopify'],
    notes: 'Public URL and screenshots are not currently linked; details can be shared on request.',
  },
  {
    slug: 'gaonmitra',
    title: 'GaonMitra',
    category: 'Applications',
    shortDescription: 'Bilingual village marketplace application.',
    url: null,
    overview:
      'A bilingual marketplace application designed to make local commerce accessible across language preferences.',
    notes: 'Private/internal project—screenshots and walkthroughs are available on request.',
  },
  {
    slug: 'tempfixapp-roadking',
    title: 'TempFixApp / Roadking',
    category: 'Applications',
    shortDescription: 'Mobile application development project.',
    url: null,
    overview: 'Mobile application development work focused on on-demand service workflows.',
    notes: 'Project details and demonstrations are available on request.',
  },
  {
    slug: 'ugo-platform',
    title: 'UGO Platform',
    category: 'Applications',
    shortDescription: 'Multi-component digital platform.',
    url: null,
    overview: 'A multi-component digital application integrating connected user and operational interfaces.',
    notes: 'Additional implementation details are available on request.',
  },
  {
    slug: 'vote-vaani',
    title: 'Vote Vaani',
    category: 'Other Projects',
    shortDescription: 'Digital initiative and public engagement project.',
    url: null,
    overview: 'A civic and public engagement digital initiative focused on accessible communication.',
    notes: 'Project overview and materials are available on request.',
  },
  {
    slug: 'wallgreenus',
    title: 'Wallgreenus',
    category: 'Websites',
    shortDescription: 'Website and digital presence project.',
    url: null,
    overview: 'Website development project focused on brand presentation and structured web pages.',
    notes: 'Screenshots and details are available on request.',
  },
  {
    slug: 'branding-and-creative-projects',
    title: 'Branding & Creative Projects',
    category: 'Other Projects',
    shortDescription: 'Logo design, visual identity, and marketing creative work.',
    url: null,
    overview: 'Selected visual identity, logo systems, and digital marketing creative work supporting web launches.',
    notes: 'Samples can be shared directly upon request.',
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);

export function getProjectBySlug(slug: string | undefined): ProjectItem | undefined {
  if (!slug) return undefined;
  return PROJECTS.find((project) => project.slug === slug);
}
