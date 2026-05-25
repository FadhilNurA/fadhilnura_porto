export interface Project {
  id: string;
  title: string;
  category: 'web3' | 'ai-iot' | 'fullstack' | 'mobile' | 'all';
  description: string;
  brief: string;
  tags: string[];
  featured?: boolean;
  achievement?: string;
  imageUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  visualType: 'browser' | 'mobile' | 'code' | 'dashboard';
  stats?: { label: string; value: string }[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  tags: string[];
  type: 'professional' | 'organization';
}

export interface Skill {
  name: string;
  category: 'language' | 'frontend' | 'backend' | 'blockchain' | 'devops' | 'database';
  iconName: string;
  proficiencyLevel: number; // 1 to 5
}

export interface ContactSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}
