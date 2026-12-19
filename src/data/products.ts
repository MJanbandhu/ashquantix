import { SITE_CONFIG } from './site';

export type ProductStatus = 'Coming Soon' | 'Beta' | 'Available' | 'Live';

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  description: string;
  status: ProductStatus;
  enquiryUrl: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'resalloc',
    name: 'ResAlloc',
    category: 'Workforce & Resource Intelligence',
    description:
      'An AI-powered resource allocation and workforce intelligence platform designed to support task prioritisation, skills matching, resource allocation and organisational coordination.',
    status: 'Coming Soon',
    enquiryUrl: SITE_CONFIG.linkedInUrl,
  },
  {
    id: 'cipherdeepsense',
    name: 'CipherDeepSense',
    category: 'Market & Forecasting Intelligence',
    description:
      'An AI-powered trading intelligence concept exploring machine-learning-based market analysis, forecasting and decision-support workflows.',
    status: 'Coming Soon',
    enquiryUrl: SITE_CONFIG.linkedInUrl,
  },
  {
    id: 'ai-exam-system',
    name: 'AI Exam System',
    category: 'Educational Technology',
    description:
      'An online examination and practice platform designed around configurable assessments, question generation, difficulty levels, timed tests and learning feedback.',
    status: 'Coming Soon',
    enquiryUrl: SITE_CONFIG.linkedInUrl,
  },
  {
    id: 'cyberithm',
    name: 'Cyberithm',
    category: 'Cybersecurity & Assessment',
    description:
      'A planned cybersecurity platform focused on threat detection, security monitoring, vulnerability discovery and security assessment workflows.',
    status: 'Coming Soon',
    enquiryUrl: SITE_CONFIG.linkedInUrl,
  },
  {
    id: 'discov',
    name: 'DisCov',
    category: 'Talent & Recruitment',
    description:
      'A planned job-seeker and recruiter platform designed to support job discovery, job posting and application management.',
    status: 'Coming Soon',
    enquiryUrl: SITE_CONFIG.linkedInUrl,
  },
  {
    id: 'softest',
    name: 'Softest',
    category: 'Software Testing & QA',
    description:
      'A planned software testing and quality assurance platform focused on testing workflows, defect discovery and bug tracking.',
    status: 'Coming Soon',
    enquiryUrl: SITE_CONFIG.linkedInUrl,
  },
];

export function getProductStatusBadgeClasses(status: ProductStatus): string {
  switch (status) {
    case 'Live':
    case 'Available':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'Beta':
      return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'Coming Soon':
    default:
      return 'bg-cyan-50 text-cyan-800 border-cyan-200';
  }
}
