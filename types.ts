export enum ProjectType {
  LANDING_PAGE = 'Landing Page',
  ECOMMERCE = 'E-Commerce',
  SAAS = 'SaaS Dashboard',
  PORTFOLIO = 'Portfolio',
  BLOG = 'Blog/News',
  SOCIAL = 'Social Network',
  CUSTOM = 'Custom Application'
}

export enum DesignStyle {
  MINIMALIST = 'Minimalist & Clean',
  BRUTALIST = 'Neo-Brutalist',
  CORPORATE = 'Corporate & Professional',
  PLAYFUL = 'Playful & Colorful',
  DARK_MODE = 'Dark Mode / Cyberpunk',
  MATERIAL = 'Material Design',
  GLASSMORPHISM = 'Glassmorphism & Blur',
  LUXURY = 'Luxury & High-End'
}

export enum AnimationLevel {
  NONE = 'No Animations (Static)',
  SUBTLE = 'Subtle (Fade-ins, Hover states)',
  BALANCED = 'Balanced (Page transitions, Staggered lists)',
  HIGH = 'High End (Scroll triggers, Parallax, 3D elements)'
}

export interface ColorPalette {
  id: string;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
}

export interface TechStackItem {
  id: string;
  name: string;
  category: string;
}

export interface CodeRequirements {
  imageSource: 'placeholders' | 'local' | 'unsplash';
  dataSource: 'hardcoded' | 'mock-api' | 'local-storage';
  commentsStyle: 'minimal' | 'explained' | 'jsdoc';
  stateManagement: 'simple' | 'context' | 'redux-pattern';
}

export interface PromptData {
  projectType: ProjectType;
  siteLanguage: 'ar' | 'en';
  description: string;
  techStack: string[];
  features: string[];
  designStyle: DesignStyle;
  targetAudience: string;
  animationLevel: AnimationLevel;
  colorThemeId: string;
  maxCodeLines: number;
  requirements: CodeRequirements; // New Advanced Requirements
}

export interface GeneratedResult {
  markdown: string;
  complexity: 'Low' | 'Medium' | 'High';
  estimatedFiles: number;
}