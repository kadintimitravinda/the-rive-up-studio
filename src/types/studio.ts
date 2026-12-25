export interface NavItem {
  label: string;
  href: string;
  id: string;
  badge?: string;
}

export interface StudioMeta {
  name: string;
  shortName: string;
  tagline: string;
  subline: string;
  location: string;
  availability: string;
  email: string;
  edition: string;
  responseTime: string;
}

export interface StudioPillar {
  index: string;
  title: string;
  description: string;
  dotColor: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  accentColor: string;
}

export interface WorkProject {
  id: string;
  title: string;
  typeLabel: 'Concept Study' | 'Studio Exploration';
  year: string;
  category: 'Branding' | '3D Art' | 'Packaging' | 'Editorial';
  summary: string;
  image: string;
  alt: string;
  accentColor: string;
  layout: 'featured' | 'wide' | 'narrow';
}

export interface ProcessStep {
  index: string;
  phase: string;
  tagline?: string;
  title: string;
  description: string;
  duration: string;
  output: string;
}
