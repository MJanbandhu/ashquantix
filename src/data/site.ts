export interface CoreValue {
  title: string;
  description: string;
}

export interface EngineeringPrinciple {
  number: string;
  title: string;
  description: string;
}

export const SITE_CONFIG = {
  brandName: 'ASHQUANTIX',
  descriptor: 'Technologies & Consulting',
  tagline: 'Engineering Intelligence. Empowering Innovation.',
  shortDescription:
    'Ashquantix is a technology-focused business working across artificial intelligence, machine learning, software development, data analytics, business intelligence, automation, cloud engineering and IT consulting.',
  extendedDescription:
    'The company aims to help organisations solve business problems through intelligent software, data-driven decision-making, automation and scalable technology solutions.',
  vision:
    'To build intelligent, reliable and scalable technology solutions that empower businesses and organisations to innovate, automate and grow.',
  mission:
    'To combine software engineering, artificial intelligence and data intelligence to develop practical solutions that address real-world business challenges.',

  /**
   * Configurable deployment & contact settings.
   * Update `contactEmail` and `formEndpoint` before production launch.
   * Leave empty ('') when not yet configured so the UI avoids false claims.
   */
  contactEmail: '',
  contactEmailPlaceholder: 'Official company email — to be configured',
  formEndpoint: '',
  linkedInUrl: 'https://linkedin.com/in/mohitjanbandhu',

  /**
   * Official logo asset path relative to `public/` (e.g. 'images/logo/ashquantix-logo.svg').
   * Leave empty ('') when using the clean typographic wordmark until an official logo file is added.
   */
  logoPath: '',
  founderPhotoPath: '',
} as const;

export const FOUNDER_PROFILE = {
  name: 'Mohit Ashok Janbandhu',
  role: 'Founder',
  linkedInUrl: 'https://linkedin.com/in/mohitjanbandhu',
  shortBio:
    'Mohit Ashok Janbandhu is a technology professional with an educational background in Information Technology and Business Analytics and a focus on data science, AI/ML, software development and business-oriented technology solutions.',
  credentials: [
    'BE in Information Technology',
    'MBA in Business Analytics',
    'Certified Data Scientist',
  ],
  backgroundPoints: [
    'Experience and project work involving data science, business analytics, software development and AI solutions.',
    'Hands-on technical experience with Python, SQL, machine learning, deep learning, generative AI, FastAPI, cloud technologies and automation.',
  ],
  technicalFocus: [
    'Python',
    'SQL',
    'Machine Learning',
    'Deep Learning',
    'Generative AI',
    'FastAPI',
    'Cloud Technologies',
    'Automation',
  ],
} as const;

export const CORE_VALUES: CoreValue[] = [
  {
    title: 'Innovation',
    description:
      'Applying modern software, data, and AI capabilities thoughtfully to create practical value rather than complexity.',
  },
  {
    title: 'Integrity',
    description:
      'Communicating transparently about capabilities, timelines, limitations, and technical trade-offs.',
  },
  {
    title: 'Quality Engineering',
    description:
      'Designing maintainable codebases, clear interfaces, and reliable system architectures built to last.',
  },
  {
    title: 'Continuous Learning',
    description:
      'Keeping pace with evolving tools, research, and engineering standards to deliver relevant solutions.',
  },
  {
    title: 'Customer-Centric Thinking',
    description:
      'Starting from real operational problems and measurable business needs before choosing technologies.',
  },
  {
    title: 'Responsible AI',
    description:
      'Building AI workflows with human oversight, clear boundaries, and realistic expectations around model behaviour.',
  },
  {
    title: 'Security and Privacy',
    description:
      'Treating data protection, access boundaries, and secure coding practices as foundational design concerns.',
  },
  {
    title: 'Long-Term Reliability',
    description:
      'Prioritising stability, observability, and clean documentation so systems remain dependable as organisations grow.',
  },
];

export const ENGINEERING_PRINCIPLES: EngineeringPrinciple[] = [
  {
    number: '01',
    title: 'Secure Software Development',
    description:
      'Applying secure coding practices, input validation, and dependency hygiene across application layers.',
  },
  {
    number: '02',
    title: 'API-First Architecture',
    description:
      'Designing well-structured, documented interfaces so services and frontends integrate cleanly and evolve independently.',
  },
  {
    number: '03',
    title: 'Reusable Components',
    description:
      'Structuring UI and backend modules for consistency, maintainability, and reduced duplication.',
  },
  {
    number: '04',
    title: 'Automated Testing',
    description:
      'Supporting code changes with unit, integration, and regression checks appropriate to system criticality.',
  },
  {
    number: '05',
    title: 'Version Control and Code Reviews',
    description:
      'Maintaining traceable history, structured branching, and disciplined review before changes reach production.',
  },
  {
    number: '06',
    title: 'CI/CD Pipelines',
    description:
      'Automating builds, checks, and deployments to reduce manual errors and improve release consistency.',
  },
  {
    number: '07',
    title: 'Database Backups',
    description:
      'Planning structured backup and recovery practices for stateful applications where persistent data is managed.',
  },
  {
    number: '08',
    title: 'Role-Based Access Control',
    description:
      'Enforcing least-privilege permissions and clear user roles in multi-user applications and internal tools.',
  },
  {
    number: '09',
    title: 'Privacy-Conscious AI Development',
    description:
      'Minimising unnecessary data exposure and keeping sensitive information boundaries clear in AI pipelines.',
  },
  {
    number: '10',
    title: 'Production Monitoring and Incident Management',
    description:
      'Incorporating logging, health visibility, and structured troubleshooting practices for deployed systems.',
  },
];

/**
 * Builds a base-aware URL that works both at root ('/') and on GitHub Pages subpaths ('/repo/').
 */
export function withBase(path: string): string {
  if (!path || path.startsWith('http://') || path.startsWith('https://') || path.startsWith('mailto:') || path.startsWith('#')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${normalizedPath}`;
}
