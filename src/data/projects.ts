export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  featured: boolean;
  statusNote: string;
  overview: string;
  problemStatement: string;
  solution: string;
  keyFeatures: string[];
  technologies: string[];
  architecture?: string;
  screenshotPath?: string;
  repositoryUrl?: string;
  liveDemoUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'resalloc',
    title: 'ResAlloc',
    category: 'AI & Workforce Intelligence',
    featured: true,
    statusNote: 'Active R&D / Platform Concept',
    overview:
      'An intelligent resource allocation and workforce coordination system focused on matching tasks and organisational priorities with team member skills and availability.',
    problemStatement:
      'Organisations and volunteer-driven groups often manage task assignments manually, making it difficult to balance skills, workload, and shifting priorities.',
    solution:
      'Structures skills, task requirements, and priority metadata into a unified workflow to assist coordinators with matching, allocation visibility, and structured planning.',
    keyFeatures: [
      'Skill-to-task matching logic',
      'Task prioritisation and allocation support',
      'Structured workforce and coordination views',
    ],
    technologies: ['Python', 'Machine Learning', 'FastAPI', 'SQL', 'Web Application'],
  },
  {
    id: 'cipherdeepsense',
    title: 'CipherDeepSense',
    category: 'Machine Learning & Time-Series Research',
    featured: true,
    statusNote: 'Exploratory Research Project',
    overview:
      'An exploratory machine-learning and deep-learning project investigating market data analysis, time-series forecasting pipelines, and analytical decision-support workflows.',
    problemStatement:
      'Financial and market time-series data exhibit high noise and shifting regimes, requiring disciplined preprocessing, feature engineering, and backtesting workflows for research.',
    solution:
      'Combines structured historical data preprocessing, sequence/ML modelling experiments, and analytical evaluation views for studying market patterns without making return guarantees.',
    keyFeatures: [
      'Historical market data preprocessing and feature engineering',
      'Time-series forecasting and pattern analysis experiments',
      'Decision-support analytical workflow design',
    ],
    technologies: ['Python', 'Deep Learning', 'Machine Learning', 'Time-Series Analysis', 'Data Visualisation'],
  },
  {
    id: 'multi-agent-productivity-assistant',
    title: 'Multi-Agent Productivity Assistant',
    category: 'Agentic AI & Generative AI',
    featured: true,
    statusNote: 'Technical AI Project',
    overview:
      'A multi-agent generative AI system designed to coordinate specialised AI agents for planning, information synthesis, and structured productivity workflows.',
    problemStatement:
      'Single-prompt LLM interactions often struggle when tasks require multiple distinct steps such as research, decomposition, drafting, and structured verification.',
    solution:
      'Decomposes complex productivity tasks across specialised agent roles with structured orchestration, context passing, and modular tool integration.',
    keyFeatures: [
      'Role-based multi-agent task decomposition',
      'Structured prompt and context orchestration',
      'Modular workflow integration',
    ],
    technologies: ['Python', 'Generative AI', 'Multi-Agent Systems', 'LLMs', 'API Integration'],
  },
  {
    id: 'energybae',
    title: 'EnergyBae',
    category: 'Data & Intelligent Software',
    featured: true,
    statusNote: 'Project Work (Details Expandable)',
    overview:
      'A technology project focused on energy-related data analysis and intelligent software workflows. Detailed architecture notes and public repository links will be added once verified assets are published.',
    problemStatement:
      'Tracking and interpreting energy consumption or operational energy patterns requires clean data aggregation and accessible analytical views.',
    solution:
      'Applies structured data processing and software workflows to organise energy-related metrics and support clearer operational interpretation.',
    keyFeatures: [
      'Structured energy data processing',
      'Analytical insight workflows',
      'Modular software foundation',
    ],
    technologies: ['Python', 'Data Analytics', 'Software Development'],
  },
  {
    id: 'selected-bi-analytics',
    title: 'Selected Data Analytics & Business Intelligence Projects',
    category: 'Data Analytics & BI',
    featured: false,
    statusNote: 'Portfolio Category',
    overview:
      'A collection of analytical and business intelligence work spanning exploratory data analysis (EDA), data cleaning, statistical evaluation, and interactive Power BI dashboard design.',
    problemStatement:
      'Raw operational datasets frequently contain missing values, inconsistent formatting, and dispersed metrics that hinder timely business decisions.',
    solution:
      'Applies systematic Python and SQL preprocessing paired with structured KPI modelling and Power BI visualisations to surface clear, decision-ready reporting.',
    keyFeatures: [
      'Exploratory data analysis and statistical summaries',
      'Automated data cleaning and SQL/Python transformation',
      'Interactive Power BI dashboards and MIS reporting layouts',
    ],
    technologies: ['Python', 'SQL', 'Power BI', 'Exploratory Data Analysis', 'Statistical Analysis'],
  },
];
