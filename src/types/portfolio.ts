export type SectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'education'
  | 'certifications'
  | 'contact';

export interface SectionMeta {
  id: SectionId;
  code: string;
  label: string;
  shortLabel: string;
  subtitle: string;
}

export interface ProfileInfo {
  name: string;
  brandHandle: string;
  positioning: string[];
  headlineTitle: string;
  aboutShort: string;
  aboutExtended: string;
  location: string;
  phone: string;
  email: string;
  availability: string;
  profileImage: string;
  profileAlt: string;
  cvUrl: string;
  cvOriginalUrl: string;
  originalPortfolioUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  languages: { name: string; level: string }[];
  softSkills: string[];
  highlights: { label: string; value: string; detail: string }[];
}

export interface SkillGroup {
  id: string;
  number: string;
  category: string;
  subtitle: string;
  description: string;
  accent: 'cyan' | 'blue' | 'violet';
  skills: string[];
  source: 'Original Site' | 'CV Profile';
}

export type ProjectCategory = 'ALL' | 'NETWORKING' | 'CYBERSECURITY' | 'DEVELOPMENT';

export interface CaseStudyStep {
  number: string;
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'ALL'>;
  featured?: boolean;
  description: string;
  technologies: string[];
  githubUrl?: string;
  caseStudy?: CaseStudyStep[];
  sourceNote?: string;
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  faculty?: string;
  specialization?: string;
  metric?: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  category: string;
  role: string;
  organization: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  type: 'Certification' | 'Workshop';
  description: string;
  verificationUrl?: string;
  verificationNote: string;
  source: string;
}

export interface ReferenceItem {
  name: string;
  role: string;
  department: string;
  phone: string;
  email: string;
}
