// 个人技术作品集类型定义

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl?: string;
  demoUrl?: string;
  repoUrl?: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
}

export interface TechStack {
  name: string;
  icon: string;
  category: 'frontend' | 'backend' | 'tools' | 'other';
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

// 组件 Props 接口
export interface HeaderProps {
  onNavClick?: (sectionId: string) => void;
}

export interface HeroProps {
  name: string;
  title: string;
  summary: string;
}

export interface TechStackProps {
  technologies: TechStack[];
}

export interface ProjectsProps {
  projects: Project[];
}

export interface ArticlesProps {
  articles?: Article[];
}

export interface AboutProps {
  bio: string;
  avatarUrl?: string;
}

export interface ContactProps {
  onSubmit?: (data: ContactFormData) => void;
}

export interface FooterProps {
  socialLinks?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
}
