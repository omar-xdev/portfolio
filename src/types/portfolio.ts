export type Lang = 'en' | 'ar';

export type RouteId = 'home' | 'work' | 'services' | 'about' | 'contact';

export type ProjectCategory = 'all' | 'mobile' | 'ai' | 'fullstack' | 'identity';

export interface BilingualText {
  en: string;
  ar: string;
}

export interface ProjectHighlight {
  title: BilingualText;
  description: BilingualText;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: BilingualText;
  subtitle: BilingualText;
  tagline: BilingualText;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: BilingualText;
  statusLabel: BilingualText;
  role: BilingualText;
  overview: BilingualText;
  challenge: BilingualText;
  architectureSummary: BilingualText;
  features: BilingualText[];
  technologies: string[];
  image: string;
  secondaryImages: string[];
  accentTint: string;
  highlights: ProjectHighlight[];
}

export interface ServiceItem {
  index: string;
  slug: string;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  detailedScope: BilingualText;
  capabilities: BilingualText[];
  deliverables: BilingualText[];
  featuredTag?: BilingualText;
}

export interface ProcessStep {
  index: string;
  title: BilingualText;
  description: BilingualText;
  iconKey: 'idea' | 'architecture' | 'code' | 'ai' | 'security' | 'launch';
}

export interface PillarItem {
  id: string;
  label: BilingualText;
  roleLine: BilingualText;
  quote: BilingualText;
  linkedProjectSlug: string;
  linkedProjectLabel: BilingualText;
}

export interface FaqItem {
  index: string;
  question: BilingualText;
  answer: BilingualText;
}

export interface ContactFormData {
  name: string;
  email: string;
  organization: string;
  projectType: string;
  message: string;
  preferredContact: 'email' | 'whatsapp';
  consent: boolean;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

export interface RouteState {
  route: RouteId;
  projectSlug?: string;
  section?: string;
}
