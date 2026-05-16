import type { Project, Skill, Experience, NavLink } from '@/types';

export const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const skills: Skill[] = [
  { name: 'React', level: 95, category: 'frontend' },
  { name: 'TypeScript', level: 90, category: 'frontend' },
  { name: 'Next.js', level: 88, category: 'frontend' },
  { name: 'CSS / Sass', level: 92, category: 'frontend' },
  { name: 'Node.js', level: 85, category: 'backend' },
  { name: 'PostgreSQL', level: 78, category: 'backend' },
  { name: 'GraphQL', level: 75, category: 'backend' },
  { name: 'Python', level: 70, category: 'backend' },
  { name: 'Figma', level: 88, category: 'design' },
  { name: 'UI/UX Design', level: 82, category: 'design' },
  { name: 'Docker', level: 72, category: 'tools' },
  { name: 'Git & CI/CD', level: 85, category: 'tools' },
];

export const projects: Project[] = [
  {
    id: 1,
    title: 'Nebula Dashboard',
    description: 'A real-time analytics platform with interactive charts, dark UI, and customizable widgets for data-driven teams.',
    tags: ['React', 'TypeScript', 'D3.js', 'Node.js'],
    image: 'nebula',
    liveUrl: '#',
    repoUrl: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'Artisan Market',
    description: 'Full-stack e-commerce marketplace connecting independent artisans with buyers worldwide. Features real-time inventory.',
    tags: ['Next.js', 'PostgreSQL', 'Stripe', 'Tailwind'],
    image: 'artisan',
    liveUrl: '#',
    repoUrl: '#',
    featured: true,
  },
  {
    id: 3,
    title: 'Mindful — Wellness App',
    description: 'Meditation and journaling app with mood tracking, guided sessions, and personalized recommendations.',
    tags: ['React Native', 'GraphQL', 'Firebase'],
    image: 'mindful',
    liveUrl: '#',
    repoUrl: '#',
    featured: true,
  },
  {
    id: 4,
    title: 'CodeCollab',
    description: 'Real-time collaborative code editor with syntax highlighting, live cursors, and video chat integration.',
    tags: ['React', 'WebRTC', 'Socket.io', 'Monaco'],
    image: 'codecollab',
    liveUrl: '#',
    repoUrl: '#',
    featured: false,
  },
  {
    id: 5,
    title: 'Finance Tracker',
    description: 'Personal finance management tool with bank sync, spending analysis, budgeting goals, and smart insights.',
    tags: ['Vue.js', 'Python', 'FastAPI', 'Charts'],
    image: 'finance',
    liveUrl: '#',
    repoUrl: '#',
    featured: false,
  },
  {
    id: 6,
    title: 'DevBlog CMS',
    description: 'Headless CMS designed for developer blogs with MDX support, syntax highlighting, and SEO optimization.',
    tags: ['Next.js', 'MDX', 'Prisma', 'Vercel'],
    image: 'devblog',
    liveUrl: '#',
    repoUrl: '#',
    featured: false,
  },
];

export const experiences: Experience[] = [
  {
    id: 1,
    company: 'Luminary Tech',
    role: 'Senior Frontend Engineer',
    period: '2022 — Present',
    description: 'Led the redesign of the core product dashboard, improving user engagement by 40%. Built a design system used across 6 product teams and mentored 4 junior developers.',
    skills: ['React', 'TypeScript', 'Design Systems', 'GraphQL'],
  },
  {
    id: 2,
    company: 'Orbit Digital Agency',
    role: 'Full-Stack Developer',
    period: '2020 — 2022',
    description: 'Delivered 20+ client projects from concept to deployment. Specialized in React/Node.js applications and built internal tooling that reduced project delivery time by 30%.',
    skills: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
  },
  {
    id: 3,
    company: 'Spark Startups',
    role: 'Frontend Developer',
    period: '2018 — 2020',
    description: 'Joined as the first frontend hire and helped grow the engineering team. Built the MVP that secured Series A funding and implemented CI/CD pipelines from scratch.',
    skills: ['JavaScript', 'Vue.js', 'CSS', 'AWS'],
  },
];
