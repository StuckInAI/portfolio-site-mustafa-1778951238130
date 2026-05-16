export type NavLink = {
  label: string;
  href: string;
};

export type Skill = {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'design' | 'tools';
};

export type Project = {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  liveUrl: string;
  repoUrl: string;
  featured: boolean;
};

export type Experience = {
  id: number;
  company: string;
  role: string;
  period: string;
  description: string;
  skills: string[];
};

export type ContactForm = {
  name: string;
  email: string;
  message: string;
};
