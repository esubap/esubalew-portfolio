/**
 * EDITABLE PROJECTS DATA
 * Update GitHub URLs, contributions, and future project slots as your work grows.
 */

export const flagshipProject = {
  id: 'house-rental-management-system',
  title: 'House Rental Management System',
  subtitle: 'Web-Based Property Rental Management Platform',
  category: 'Flagship • University Software Engineering Project',
  previewBadge: 'Illustrative UI Preview — Conceptual Academic Model',
  status: 'University Project',
  overview:
    'A web-based platform concept designed to simplify the process of renting houses by connecting property owners, brokers, and tenants in one organized system. It aims to make property listing, searching, rental coordination, and payment record tracking clearer and more structured.',
  disclaimer:
    'Presented honestly as a university software engineering project. The interactive preview below illustrates planned roles, screens, and payment record scenarios — it does not claim a live commercial launch or integrated online payment gateway.',
  objectives: [
    'Centralize house listings so tenants can browse, search, and filter available properties more efficiently.',
    'Coordinate interactions clearly among administrators, house owners, brokers, and tenants.',
    'Organize rental requests, property information, and tenancy status inside a structured workflow.',
    'Model clear record-keeping for both owner listing payments and tenant rental payments.',
  ],
  roles: [
    {
      id: 'admin',
      name: 'Admin',
      tagline: 'Platform Oversight & Governance',
      color: 'from-violet-500 to-purple-600',
      responsibilities: [
        'Manage registered user accounts across roles.',
        'Monitor property listings for completeness and accuracy.',
        'Manage system activities and operational records.',
        'Oversee overall platform operations.',
      ],
    },
    {
      id: 'owner',
      name: 'House Owner',
      tagline: 'Property & Rental Management',
      color: 'from-blue-500 to-cyan-500',
      responsibilities: [
        'Register and manage an owner account.',
        'Upload houses for rent with organized details.',
        'Manage and update property information.',
        'View and review incoming rental requests.',
        'Manage rental payment information and records.',
      ],
    },
    {
      id: 'broker',
      name: 'Broker',
      tagline: 'Listing & Connection Support',
      color: 'from-indigo-500 to-blue-500',
      responsibilities: [
        'Help property owners list and manage available houses.',
        'Connect prospective tenants with property owners.',
        'Manage brokerage coordination activities.',
      ],
    },
    {
      id: 'tenant',
      name: 'Tenant',
      tagline: 'Discovery & Rental Tracking',
      color: 'from-sky-500 to-indigo-500',
      responsibilities: [
        'Register and log in to a tenant account.',
        'Browse available houses and view full house details.',
        'Search and filter properties based on preferences.',
        'Submit rental requests for desired houses.',
        'Manage personal rental information and payment records.',
      ],
    },
  ],
  paymentModelNote: {
    title: 'Conceptual Payment Scenarios (Owner, Broker & Tenant)',
    description:
      'As part of the software engineering analysis, the system explores how rental platforms can organize and record payment scenarios rather than claiming live third-party gateway integration.',
    flows: [
      {
        label: 'Owner Listing Payment',
        parties: 'House Owner → Platform Records',
        detail:
          'Explores recording fees or listing authorizations associated with publishing rental properties on the platform.',
      },
      {
        label: 'Tenant Rental Payment',
        parties: 'Tenant → House Owner / Recorded Log',
        detail:
          'Explores tracking agreed rent amounts, payment status, and reference records tied to a tenant rental agreement.',
      },
      {
        label: 'Brokerage Coordination',
        parties: 'Broker ↔ Owner & Tenant',
        detail:
          'Considers how broker involvement between owners and tenants can be documented transparently within the platform workflow.',
      },
    ],
  },
  functionalities: [
    'Role-based access concept for Admin, House Owner, Broker, and Tenant.',
    'Structured property listing creation, editing, and monitoring workflows.',
    'Property browsing with search, filter, and detail inspection views.',
    'Rental request submission and owner review flow.',
    'Organized rental information and payment record tracking concepts.',
    'Conceptual separation between listing management, brokerage, and tenancy records.',
  ],
  technologies: [
    'HTML5',
    'CSS3',
    'JavaScript',
    'React (Planned / UI Layer)',
    'PostgreSQL / SQL',
    'PHP / Python (Editable Backend)',
    'Git & GitHub',
  ],
  contributions: [
    'Replace with your specific module contributions (e.g., requirements analysis & role workflow design).',
    'Database schema modeling concepts for users, properties, rental requests, and payment records.',
    'Frontend layout planning and interactive interface prototyping for multi-role navigation.',
    'Documentation of user roles, objectives, and payment scenario flows as part of university coursework.',
  ],
  githubUrl: 'https://github.com/esubap/chiro-house-rental-management-system-demo',
  githubPlaceholderLabel: 'View on GitHub',
};

export const secondaryProjects = [
  {
    id: 'personal-developer-portfolio',
    title: 'Personal Developer Portfolio',
    subtitle: 'Interactive Modern Portfolio Website',
    category: 'Frontend Engineering',
    status: 'Live Build',
    isPlaceholder: false,
    previewLabel: 'Active Project — This Website',
    accent: 'from-blue-500/20 via-indigo-500/15 to-purple-500/20',
    description:
      'Designed and built a responsive personal portfolio from scratch to present my Computer Science background, technical toolkit, education, and flagship university project with clean modular data files.',
    highlights: [
      'Modular editable data architecture separating content from UI components.',
      'Interactive multi-role showcase preview for the House Rental Management System.',
      'Light/dark theme toggle, responsive mobile navigation, and reduced-motion friendly animations.',
      'Validated contact form designed with honest client-side state (no fake submission).',
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Lucide Icons', 'JavaScript'],
    githubUrl: 'https://github.com/esubap/esubalew-portfolio',
    githubPlaceholderLabel: 'github.com/esubap/esubalew-portfolio',
    liveActionLabel: 'Viewing Live',
  },
  {
    id: 'future-fullstack-slot',
    title: 'Full-Stack Web Application',
    subtitle: 'Upcoming Practical Project Slot',
    category: 'Editable Template Slot',
    status: 'Planned / Future',
    isPlaceholder: true,
    previewLabel: 'Editable Placeholder Card',
    accent: 'from-cyan-500/15 via-blue-500/10 to-violet-500/15',
    description:
      'Reserved slot for an upcoming end-to-end web application connecting a modern JavaScript frontend, structured backend API, and PostgreSQL relational database.',
    highlights: [
      'Ready to replace directly inside src/data/projects.js once built.',
      'Can showcase live screenshots, architecture diagrams, and repository links.',
      'Focus area: authentication, CRUD operations, and clean API communication.',
    ],
    technologies: ['React', 'Node.js / Python', 'PostgreSQL', 'SQL'],
    githubUrl: '',
    githubPlaceholderLabel: 'Repository Link Pending',
  },
  {
    id: 'future-systems-slot',
    title: 'Software Engineering & CS Lab',
    subtitle: 'Algorithms, Systems or Security Slot',
    category: 'Editable Template Slot',
    status: 'Planned / Future',
    isPlaceholder: true,
    previewLabel: 'Editable Placeholder Card',
    accent: 'from-purple-500/15 via-indigo-500/10 to-blue-500/15',
    description:
      'Reserved slot for future university lab highlights, cryptography experiments, data structure visualizations, or C/C++ and Java systems projects.',
    highlights: [
      'Easily customized with project overview, objectives, and screenshots.',
      'Keeps the portfolio honest today while ready to scale as new projects ship.',
    ],
    technologies: ['C / C++', 'Java', 'Python', 'Cryptography'],
    githubUrl: '',
    githubPlaceholderLabel: 'Repository Link Pending',
  },
];
