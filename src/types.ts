export type PageRoute =
  | 'home'
  | 'digital-marketing'
  | 'graphic-designing'
  | 'video-editing'
  | 'social-media-management'
  | 'portfolio'
  | 'about'
  | 'calculator'
  | 'seo-audit'
  | 'contact'
  | 'inquiries';

export interface ServiceDetail {
  id: PageRoute;
  title: string;
  shortTitle: string;
  tagline: string;
  iconName: string;
  heroImage: string;
  accentColor: string;
  description: string;
  keyFeatures: {
    title: string;
    description: string;
    icon: string;
  }[];
  subServices: {
    name: string;
    desc: string;
    metrics: string;
  }[];
  processSteps: {
    step: string;
    title: string;
    description: string;
  }[];
  packages: {
    name: string;
    price: string;
    billing: string;
    description: string;
    popular?: boolean;
    features: string[];
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: 'digital-marketing' | 'graphic-designing' | 'video-editing' | 'social-media-management';
  categoryLabel: string;
  image: string;
  videoUrl?: string;
  metrics: { label: string; value: string }[];
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
    avatar: string;
  };
  tags: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  services: string[];
  budget: string;
  timeline: string;
  message: string;
  preferredContact: 'email' | 'phone' | 'whatsapp';
}

export interface InquiryRecord extends ContactFormData {
  id: string;
  createdAt: string;
  status: 'New' | 'In Review' | 'Contacted';
}

export interface SeoMetaData {
  title: string;
  description: string;
  keywords: string[];
  canonicalUrl: string;
  ogType: string;
  ogImage: string;
  jsonLdSchema: object;
}

export interface SeoAuditResult {
  domain: string;
  cleanUrl: string;
  scores: {
    overall: number;
    seo: number;
    performance: number;
    accessibility: number;
    bestPractices: number;
  };
  checks: {
    name: string;
    passed: boolean;
    details: string;
  }[];
  recommendations: string[];
}
