export type ServiceIconKey =
  | 'brain'
  | 'sparkles'
  | 'chart'
  | 'code'
  | 'workflow'
  | 'cloud'
  | 'users'
  | 'compass';

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  shortDescription: string;
  icon: ServiceIconKey;
  whatItIs: string;
  problemsAddressed: string[];
  capabilities: string[];
  useCases: string[];
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-machine-learning',
    code: 'A',
    title: 'AI & Machine Learning Development',
    shortDescription:
      'Custom predictive models, forecasting systems, and production-ready machine learning pipelines tailored to business data.',
    icon: 'brain',
    whatItIs:
      'Design, training, evaluation, and integration of applied machine learning systems that turn historical and operational data into structured predictions and decision support.',
    problemsAddressed: [
      'Manual estimation and inconsistent forecasting across operations or demand.',
      'Underutilised historical datasets that lack structured predictive insights.',
      'Difficulty moving prototype notebooks into reliable, integrated application endpoints.',
    ],
    capabilities: [
      'Predictive modelling',
      'Classification',
      'Regression',
      'Recommendation systems',
      'Time-series forecasting',
      'Custom ML applications',
      'Model evaluation',
      'Model integration and deployment',
    ],
    useCases: [
      'Demand, workload, or resource forecasting from historical records.',
      'Automated categorisation, risk scoring, and anomaly screening.',
      'Content, learning-resource, or task recommendation workflows.',
    ],
    deliverables: [
      'Data preparation and feature engineering pipeline',
      'Trained models with documented evaluation metrics and validation methodology',
      'API service or batch inference integration with monitoring hooks',
    ],
  },
  {
    id: 'agentic-generative-ai',
    code: 'B',
    title: 'Agentic AI & Generative AI',
    shortDescription:
      'Intelligent AI agents, RAG-powered knowledge assistants, and multi-agent workflows grounded in your organisational context.',
    icon: 'sparkles',
    whatItIs:
      'Development of controlled Large Language Model (LLM) applications, Retrieval-Augmented Generation (RAG) systems, and multi-agent workflows that assist teams with search, synthesis, and structured task execution.',
    problemsAddressed: [
      'Time lost searching across fragmented internal documents, manuals, and knowledge bases.',
      'Repetitive drafting, summarisation, and triage tasks across support and operations.',
      'Unreliable generic AI outputs that lack grounding in verified organisational data.',
    ],
    capabilities: [
      'Intelligent AI agents',
      'Multi-agent systems',
      'LLM applications',
      'AI chatbots',
      'Retrieval-Augmented Generation (RAG)',
      'Enterprise knowledge assistants',
      'AI workflow integration',
    ],
    useCases: [
      'Internal document Q&A and policy/SOP knowledge assistants with source citations.',
      'Multi-step research, summarisation, and task-routing productivity assistants.',
      'Context-aware conversational interfaces connected to approved business APIs.',
    ],
    deliverables: [
      'Document ingestion, chunking, and vector/hybrid retrieval pipeline',
      'Prompt, tool-calling, and guardrail architecture with human-in-the-loop controls',
      'Integrated chat or workflow interface with evaluation test cases',
    ],
  },
  {
    id: 'data-analytics-bi',
    code: 'C',
    title: 'Data Analytics & Business Intelligence',
    shortDescription:
      'Exploratory analysis, statistical insight generation, and interactive Power BI dashboards for clearer decision-making.',
    icon: 'chart',
    whatItIs:
      'End-to-end analytical workflows that clean raw operational datasets, uncover meaningful trends, and deliver clear reporting layers for leadership and operational teams.',
    problemsAddressed: [
      'Scattered spreadsheets and inconsistent reporting definitions across departments.',
      'Lack of visibility into operational bottlenecks, trends, and performance drivers.',
      'Slow manual preparation of recurring weekly or monthly management reports.',
    ],
    capabilities: [
      'Exploratory Data Analysis',
      'Statistical analysis',
      'Data cleaning and preprocessing',
      'Business insights',
      'Data visualisation',
      'Power BI dashboards',
      'Business reporting',
    ],
    useCases: [
      'Executive KPI and MIS reporting dashboards.',
      'Customer, workforce, or operational cohort and trend analysis.',
      'Automated data validation and clean reporting datasets from raw exports.',
    ],
    deliverables: [
      'Cleaned, documented analytical datasets and transformation scripts',
      'Interactive Power BI dashboards or structured reporting templates',
      'Executive findings summary highlighting key patterns and data caveats',
    ],
  },
  {
    id: 'web-software-development',
    code: 'D',
    title: 'Web & Software Development',
    shortDescription:
      'Reliable business websites, custom web applications, MVPs, and well-structured REST API backends.',
    icon: 'code',
    whatItIs:
      'Full-lifecycle web and backend software engineering focused on clean architecture, responsive user experience, and maintainable codebases for growing organisations.',
    problemsAddressed: [
      'Outdated web presence or disjointed manual tools that slow down operations.',
      'Need to validate a new software product idea through a structured, functional MVP.',
      'Legacy or fragile backend services that struggle to integrate with modern interfaces.',
    ],
    capabilities: [
      'Business websites',
      'Custom web applications',
      'Web portals',
      'MVP development',
      'Backend development',
      'REST API development',
      'Software integration',
    ],
    useCases: [
      'Corporate websites, client/partner portals, and internal management consoles.',
      'Minimum Viable Products (MVPs) built with clean foundations for iteration.',
      'FastAPI or modern backend services connecting databases, frontends, and AI modules.',
    ],
    deliverables: [
      'Responsive frontend application or static web platform',
      'Documented REST APIs, database schema, and authentication/access controls',
      'Source repository, setup documentation, and deployment configuration',
    ],
  },
  {
    id: 'business-workflow-automation',
    code: 'E',
    title: 'Business & Workflow Automation',
    shortDescription:
      'Automated document processing, data extraction, and repeatable workflow pipelines that reduce manual overhead.',
    icon: 'workflow',
    whatItIs:
      'Engineering of automated scripts, extraction pipelines, and system-to-system workflows that eliminate repetitive manual data handling and speed up routine business processes.',
    problemsAddressed: [
      'High staff hours spent copying data across forms, documents, emails, and spreadsheets.',
      'Human transcription errors in recurring data collection and reporting tasks.',
      'Delayed handoffs between disconnected software tools.',
    ],
    capabilities: [
      'Document processing',
      'Web scraping',
      'Data extraction',
      'Repetitive-task automation',
      'Workflow automation',
      'Business process automation',
    ],
    useCases: [
      'Automated parsing and structuring of PDFs, invoices, forms, or reports.',
      'Scheduled data collection and normalisation from authorised web sources.',
      'Multi-step operational triggers connecting forms, databases, and notifications.',
    ],
    deliverables: [
      'Automated extraction or workflow orchestration scripts and services',
      'Error handling, retry logic, and execution logging',
      'Runbooks and scheduling configuration for ongoing operation',
    ],
  },
  {
    id: 'cloud-engineering-integration',
    code: 'F',
    title: 'Cloud Engineering & Integration',
    shortDescription:
      'Dependable cloud hosting, backend infrastructure setup, database integration, and cross-system API connectivity.',
    icon: 'cloud',
    whatItIs:
      'Practical cloud architecture, application deployment, and third-party system integration designed for reliability, clear cost awareness, and smooth operational scaling.',
    problemsAddressed: [
      'Applications running locally or on fragile manual servers without repeatable deployment.',
      'Siloed databases and third-party tools that lack unified API synchronisation.',
      'Unclear hosting setups with missing environment isolation or backup routines.',
    ],
    capabilities: [
      'Cloud deployment',
      'API integration',
      'Backend services',
      'Database integration',
      'Application hosting',
      'Cloud infrastructure',
    ],
    useCases: [
      'Deploying web applications, FastAPI services, and static sites cleanly.',
      'Integrating payment, messaging, storage, or analytics APIs into existing systems.',
      'Setting up structured PostgreSQL/cloud databases and CI/CD deployment workflows.',
    ],
    deliverables: [
      'Configured cloud hosting and environment management setup',
      'Database connectivity and API integration modules',
      'CI/CD deployment workflow and operational documentation',
    ],
  },
  {
    id: 'enterprise-workforce-solutions',
    code: 'G',
    title: 'Enterprise & Workforce Solutions',
    shortDescription:
      'Resource allocation systems, workforce analytics, ERP integrations, and operational coordination platforms.',
    icon: 'users',
    whatItIs:
      'Software and analytical systems designed to help organisations coordinate people, tasks, skills, and operational reporting across teams and programmes.',
    problemsAddressed: [
      'Difficulty matching available team members or volunteers to tasks based on skills and capacity.',
      'Limited visibility into workload distribution, utilisation, and operational bottlenecks.',
      'Disconnected ERP, HR, and project tracking data across growing teams.',
    ],
    capabilities: [
      'ERP integrations',
      'Resource allocation',
      'Workforce analytics',
      'Operational reporting',
      'Volunteer management',
      'Business process support',
    ],
    useCases: [
      'Skill-based task assignment and capacity planning dashboards.',
      'Volunteer coordination and programme tracking for social-impact organisations.',
      'Unified operational reporting pulling data from existing ERP or tracking tools.',
    ],
    deliverables: [
      'Custom workforce/resource coordination portal or integration layer',
      'Operational and utilisation reporting views',
      'Role-based access structure aligned to organisational teams',
    ],
  },
  {
    id: 'it-consulting-strategy',
    code: 'H',
    title: 'IT Consulting & Technology Strategy',
    shortDescription:
      'Requirements analysis, pragmatic technology selection, and structured AI and digital transformation planning.',
    icon: 'compass',
    whatItIs:
      'Advisory engagement that helps decision-makers clarify business requirements, evaluate realistic technology options, and plan phased software or AI adoption without unnecessary complexity.',
    problemsAddressed: [
      'Uncertainty around where AI or automation creates genuine value versus hype.',
      'Risk of investing in mismatched tools, over-engineered stacks, or unclear scope.',
      'Gap between business goals and technical implementation specifications.',
    ],
    capabilities: [
      'Business analysis',
      'Requirements gathering',
      'Technology selection',
      'AI adoption planning',
      'Digital transformation planning',
      'Software solution consulting',
    ],
    useCases: [
      'Scoping an MVP or internal software modernisation roadmap.',
      'Evaluating build-versus-buy options and data readiness before an AI initiative.',
      'Translating stakeholder needs into clear architecture and delivery milestones.',
    ],
    deliverables: [
      'Structured requirements specification and system scope document',
      'Recommended technology stack and architecture blueprint',
      'Phased implementation roadmap highlighting dependencies and risks',
    ],
  },
];
