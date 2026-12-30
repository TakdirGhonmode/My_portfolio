export type SocialPlatform = 'GitHub' | 'LinkedIn' | 'LeetCode' | 'Instagram';

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  handle: string;
  url: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  role: string;
  headline: string;
  tagline: string;
  location: string;
  email: string;
  resumeUrl: string; // Place resume PDF at /public/resume.pdf and set '/resume.pdf'
  photoUrl: string;
  githubUsername: string;
  leetcodeUsername: string;
  careerInterests: string[];
  about: {
    intro: string;
    educationSummary: string;
    backendInterest: string;
    problemSolvingApproach: string;
    careerGoal: string;
  };
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  status: string;
  scoreLabel: string;
  scoreValue: string;
  highlights: string[];
}

export type SkillCategoryId =
  | 'Programming'
  | 'Backend'
  | 'Database'
  | 'Frontend'
  | 'Tools'
  | 'Concepts';

export interface SkillGroup {
  category: SkillCategoryId;
  summary: string;
  items: string[];
}

export type ProjectTier = 'primary' | 'featured' | 'additional';

export type ProjectStatus = 'Completed · Live' | 'Completed' | 'In Progress' | 'Planned';

export interface ApiEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  tier: ProjectTier;
  category: 'Full-Stack' | 'Backend' | 'Android';
  status: ProjectStatus;
  problemStatement: string;
  description: string;
  features: string[];
  contribution: string;
  stack: string[];
  architecture: string[];
  screenshots: { src: string; alt: string; variant?: 'phone' | 'landscape' }[];
  repoUrl?: string; // Add exact GitHub repository URL when available
  liveUrl?: string;
  endpoints?: ApiEndpoint[];
}

export interface EngineeringPillar {
  id: string;
  icon: 'server' | 'route' | 'database' | 'shield' | 'cpu' | 'code';
  title: string;
  description: string;
  exampleProject: string;
  exampleDetail: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  credentialId?: string;
  category?: string;
  fileUrl: string; // Path under /public/certificates/
  type: 'image' | 'pdf';
}

export interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

export interface GitHubProfile {
  login: string;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}
