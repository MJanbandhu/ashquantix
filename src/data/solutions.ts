export interface TargetSegment {
  title: string;
  summary: string;
  possibleUseCases: string[];
}

export interface SolutionArea {
  id: string;
  title: string;
  category: string;
  businessProblem: string;
  proposedApproach: string;
  potentialOutcome: string;
  relatedServices: string[];
}

export const TARGET_SEGMENTS: TargetSegment[] = [
  {
    title: 'Startups',
    summary:
      'Helping early-stage teams move from concept to structured software and AI-enabled MVPs without over-engineering.',
    possibleUseCases: [
      'MVP web application and REST API development',
      'AI/LLM feature prototyping and RAG integration',
      'Technical scoping and architecture planning',
    ],
  },
  {
    title: 'Small and Medium Businesses',
    summary:
      'Modernising daily operations through practical automation, clear MIS reporting, and tailored web systems.',
    possibleUseCases: [
      'Power BI dashboards and automated sales/operations reporting',
      'Document processing and repetitive spreadsheet workflow automation',
      'Custom business portals and backend integrations',
    ],
  },
  {
    title: 'Enterprises',
    summary:
      'Supporting structured integration, knowledge management, and workforce intelligence across complex workflows.',
    possibleUseCases: [
      'Enterprise knowledge assistants grounded in internal documentation',
      'Workforce analytics and cross-system ERP/API integration',
      'Predictive analytics and forecasting support',
    ],
  },
  {
    title: 'NGOs and Social Impact Organisations',
    summary:
      'Enabling transparent programme tracking, volunteer coordination, and data-backed resource allocation.',
    possibleUseCases: [
      'Volunteer management and skill-based task allocation',
      'Impact and operational reporting dashboards',
      'Automated intake and document processing workflows',
    ],
  },
  {
    title: 'Educational Organisations',
    summary:
      'Building assessment workflows, learning analytics, and digital tools that support structured learning.',
    possibleUseCases: [
      'Configurable online assessment and practice workflows',
      'Student engagement and academic data analysis',
      'AI-assisted study and knowledge-retrieval tools',
    ],
  },
  {
    title: 'Technology Companies',
    summary:
      'Extending engineering capacity across machine learning pipelines, agentic AI workflows, and backend services.',
    possibleUseCases: [
      'Custom FastAPI microservices and model deployment',
      'Multi-agent automation and RAG evaluation pipelines',
      'Exploratory data analysis and QA workflow tooling',
    ],
  },
];

export const SOLUTION_AREAS: SolutionArea[] = [
  {
    id: 'startup-mvp-development',
    title: 'Startup MVP Development',
    category: 'Product Engineering',
    businessProblem:
      'Founders often need to validate a product concept quickly while avoiding fragile throwaway prototypes that require complete rewrites later.',
    proposedApproach:
      'Scope the core user journey first, build a clean API-first backend (such as FastAPI) paired with a responsive web frontend, and deploy with version control and modular components.',
    potentialOutcome:
      'A functional, testable product foundation ready for early user feedback and iterative feature expansion.',
    relatedServices: ['Web & Software Development', 'IT Consulting & Technology Strategy'],
  },
  {
    id: 'business-reporting-mis',
    title: 'Business Reporting and MIS',
    category: 'Analytics & BI',
    businessProblem:
      'Teams frequently rely on manual spreadsheet consolidation across departments, causing reporting delays and inconsistent definitions of key metrics.',
    proposedApproach:
      'Standardise data cleaning and preprocessing scripts, define shared metric logic, and publish interactive Power BI dashboards or automated reporting views.',
    potentialOutcome:
      'Clearer operational visibility, reduced manual report preparation time, and consistent data-backed management reviews.',
    relatedServices: ['Data Analytics & Business Intelligence', 'Business & Workflow Automation'],
  },
  {
    id: 'enterprise-automation',
    title: 'Enterprise Automation',
    category: 'Operations & Process',
    businessProblem:
      'High-volume document handling, manual data entry, and disconnected internal tools create operational bottlenecks and avoidable human errors.',
    proposedApproach:
      'Map repeatable workflows, implement automated document parsing and data extraction pipelines, and connect systems through reliable REST APIs with logging and error handling.',
    potentialOutcome:
      'Faster turnaround on routine operational workflows and reduced manual copy-paste effort across teams.',
    relatedServices: ['Business & Workflow Automation', 'Cloud Engineering & Integration'],
  },
  {
    id: 'ai-integration',
    title: 'AI Integration',
    category: 'Applied AI & GenAI',
    businessProblem:
      'Organisations want to leverage generative AI or machine learning inside existing tools without exposing sensitive data or relying on ungrounded responses.',
    proposedApproach:
      'Introduce privacy-conscious Retrieval-Augmented Generation (RAG), structured tool-calling agents, or task-specific ML models integrated directly behind existing application APIs.',
    potentialOutcome:
      'Practical AI assistance embedded within day-to-day workflows with clearer accuracy boundaries and human oversight.',
    relatedServices: ['Agentic AI & Generative AI', 'AI & Machine Learning Development'],
  },
  {
    id: 'ngo-resource-allocation',
    title: 'NGO Resource Allocation',
    category: 'Social Impact Operations',
    businessProblem:
      'Social impact teams coordinating volunteers, field activities, and limited resources often struggle with spreadsheet-based scheduling and uneven workload visibility.',
    proposedApproach:
      'Build structured resource and volunteer coordination workflows combining role-based portals, skill-to-task matching logic, and clear programme tracking reports.',
    potentialOutcome:
      'Better alignment of volunteer skills with field needs and clearer operational visibility for programme coordinators.',
    relatedServices: ['Enterprise & Workforce Solutions', 'Web & Software Development'],
  },
  {
    id: 'workforce-intelligence',
    title: 'Workforce Intelligence',
    category: 'People & Operations',
    businessProblem:
      'Growing teams lack a consolidated view of skill coverage, task priorities, capacity constraints, and project allocation across units.',
    proposedApproach:
      'Combine structured workforce data models, skills-matching algorithms, and operational dashboards to support planning and resource allocation decisions.',
    potentialOutcome:
      'Improved task prioritisation, balanced team utilisation, and more informed capacity planning.',
    relatedServices: ['Enterprise & Workforce Solutions', 'Data Analytics & Business Intelligence'],
  },
  {
    id: 'educational-technology',
    title: 'Educational Technology',
    category: 'Learning & Assessment',
    businessProblem:
      'Institutions and training programmes need structured ways to administer configurable assessments, manage difficulty levels, and provide timely learning feedback.',
    proposedApproach:
      'Design web-based assessment portals supporting timed tests, structured question banks, automated evaluation workflows, and learner performance analytics.',
    potentialOutcome:
      'Consistent assessment delivery, structured practice experiences, and actionable feedback for learners and educators.',
    relatedServices: ['Web & Software Development', 'Agentic AI & Generative AI'],
  },
  {
    id: 'data-analytics-decision-support',
    title: 'Data Analytics and Decision Support',
    category: 'Data Science',
    businessProblem:
      'Decision-makers often hold substantial operational data without statistical clarity on trends, forecasts, or underlying patterns.',
    proposedApproach:
      'Perform exploratory data analysis, apply appropriate statistical or machine learning models (forecasting, classification, segmentation), and present interpretable insights.',
    potentialOutcome:
      'Better-informed planning grounded in empirical patterns rather than intuition alone.',
    relatedServices: ['Data Analytics & Business Intelligence', 'AI & Machine Learning Development'],
  },
];
