export interface Metric {
  label: string;
  value: string;
  change?: string;
  description: string;
  iconName: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  badgeCount?: number;
  skills: SkillItem[];
}

export interface SkillItem {
  name: string;
  level?: 'Core Expertise' | 'Production Ready' | 'Specialized';
  featured?: boolean;
  tag?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current: boolean;
  domain: string;
  summary: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
  metricsBadge?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  period: string;
  category: 'Fintech & Banking' | 'Microservices & Gateway' | 'Enterprise Systems';
  role: string;
  technologies: string[];
  overview: string;
  keyFeatures: string[];
  architectureHighlights: string[];
  businessImpact: string;
  githubUrl?: string;
  liveUrl?: string;
  diagramType: 'fastag' | 'lender' | 'moiter' | 'dealer' | 'asset' | 'order';
}

export interface EducationItem {
  degree: string;
  specialization: string;
  institution: string;
  score: string;
  year: string;
}

export interface ArchitectureNode {
  id: string;
  title: string;
  subtitle: string;
  tech: string;
  type: 'client' | 'gateway' | 'middleware' | 'service' | 'data';
  description: string;
  metrics: string;
  codeSnippet?: string;
}
