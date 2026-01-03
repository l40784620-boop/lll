import { ProjectType, DesignStyle, TechStackItem, AnimationLevel, ColorPalette } from './types';
import { 
  Layout, ShoppingCart, BarChart, User, FileText, Share2, Box,
  Palette, Briefcase, Smile, Moon, Layers, Sparkles, Gem
} from 'lucide-react';

export const SITE_LANGUAGES = [
  { id: 'ar', label: 'العربية (RTL)', code: 'ar' },
  { id: 'en', label: 'English (LTR)', code: 'en' },
];

export const PROJECT_TYPES_DATA = [
  { value: ProjectType.LANDING_PAGE, label: 'صفحة هبوط (Landing Page)', icon: Layout },
  { value: ProjectType.ECOMMERCE, label: 'متجر إلكتروني (E-Commerce)', icon: ShoppingCart },
  { value: ProjectType.SAAS, label: 'لوحة تحكم (SaaS Dashboard)', icon: BarChart },
  { value: ProjectType.PORTFOLIO, label: 'معرض أعمال (Portfolio)', icon: User },
  { value: ProjectType.BLOG, label: 'مدونة / أخبار (Blog)', icon: FileText },
  { value: ProjectType.SOCIAL, label: 'شبكة اجتماعية (Social)', icon: Share2 },
  { value: ProjectType.CUSTOM, label: 'تطبيق مخصص (Custom)', icon: Box },
];

export const DESIGN_STYLES_DATA = [
  { value: DesignStyle.MINIMALIST, label: 'بسيط ونظيف (Minimalist)', icon: Layers },
  { value: DesignStyle.BRUTALIST, label: 'خشن وعصري (Neo-Brutalist)', icon: Box },
  { value: DesignStyle.CORPORATE, label: 'رسمي للشركات (Corporate)', icon: Briefcase },
  { value: DesignStyle.GLASSMORPHISM, label: 'زجاجي حديث (Glassmorphism)', icon: Sparkles },
  { value: DesignStyle.LUXURY, label: 'فاخر وراقي (Luxury)', icon: Gem },
  { value: DesignStyle.PLAYFUL, label: 'مرح وملون (Playful)', icon: Smile },
  { value: DesignStyle.DARK_MODE, label: 'داكن / سايبر بانك (Dark Mode)', icon: Moon },
];

export const ANIMATION_LEVELS_DATA = [
  { value: AnimationLevel.NONE, label: 'بدون حركة (Static)' },
  { value: AnimationLevel.SUBTLE, label: 'حركة خفيفة (Subtle)' },
  { value: AnimationLevel.BALANCED, label: 'حركة متوازنة (Balanced)' },
  { value: AnimationLevel.HIGH, label: 'متقدم وتفاعلي (High End)' },
];

export const CODE_REQUIREMENT_OPTIONS = {
  images: [
    { id: 'placeholders', label: 'مربعات ملونة (Placeholders)' },
    { id: 'local', label: 'صور محلية (Local Assets)' },
    { id: 'unsplash', label: 'صور عشوائية (Unsplash API)' },
  ],
  data: [
    { id: 'hardcoded', label: 'بيانات ثابتة (JSON Array)' },
    { id: 'mock-api', label: 'محاكاة API (Mock Fetch)' },
    { id: 'local-storage', label: 'تخزين محلي (LocalStorage)' },
  ],
  comments: [
    { id: 'minimal', label: 'تعليقات قليلة (Minimal)' },
    { id: 'explained', label: 'شرح المنطق (Educational)' },
    { id: 'jsdoc', label: 'توثيق شامل (JSDoc)' },
  ]
};

// Enhanced Professional Palettes
export const COLOR_PALETTES: ColorPalette[] = [
  { 
    id: 'executive-navy', 
    name: 'أزرق تنفيذي (Navy)', 
    colors: { primary: '#0f172a', secondary: '#334155', accent: '#3b82f6', background: '#f8fafc', text: '#1e293b' } 
  },
  { 
    id: 'fintech-green', 
    name: 'أخضر مالي (Fintech)', 
    colors: { primary: '#064e3b', secondary: '#065f46', accent: '#10b981', background: '#ffffff', text: '#022c22' } 
  },
  { 
    id: 'modern-purple', 
    name: 'بمفسجي حديث (SaaS)', 
    colors: { primary: '#6366f1', secondary: '#4f46e5', accent: '#a5b4fc', background: '#f9fafb', text: '#111827' } 
  },
  { 
    id: 'luxury-gold', 
    name: 'ذهبي فاخر (Luxury)', 
    colors: { primary: '#1c1917', secondary: '#292524', accent: '#d4af37', background: '#0c0a09', text: '#fafaf9' } 
  },
  { 
    id: 'clean-slate', 
    name: 'رمادي نظيف (Slate)', 
    colors: { primary: '#2563eb', secondary: '#64748b', accent: '#94a3b8', background: '#ffffff', text: '#334155' } 
  },
  { 
    id: 'warm-startup', 
    name: 'برتقالي دافئ (Startup)', 
    colors: { primary: '#ea580c', secondary: '#c2410c', accent: '#fb923c', background: '#fff7ed', text: '#431407' } 
  },
  { 
    id: 'cyber-dark', 
    name: 'سايبر بانك (Cyberpunk)', 
    colors: { primary: '#d946ef', secondary: '#8b5cf6', accent: '#22d3ee', background: '#0f172a', text: '#f1f5f9' } 
  },
];

export const TECH_STACK_OPTIONS: TechStackItem[] = [
  // Core/Vanilla
  { id: 'html', name: 'HTML5', category: 'الواجهة الأمامية (Frontend)' },
  { id: 'css', name: 'CSS3', category: 'التنسيق (Styling)' },
  { id: 'javascript', name: 'JavaScript (Vanilla)', category: 'الواجهة الأمامية (Frontend)' },
  // Frameworks/Libs
  { id: 'react', name: 'React', category: 'الواجهة الأمامية (Frontend)' },
  { id: 'nextjs', name: 'Next.js', category: 'الواجهة الأمامية (Frontend)' },
  { id: 'vue', name: 'Vue.js', category: 'الواجهة الأمامية (Frontend)' },
  { id: 'typescript', name: 'TypeScript', category: 'أدوات (Tooling)' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'التنسيق (Styling)' },
  { id: 'framer-motion', name: 'Framer Motion', category: 'التنسيق (Styling)' },
  { id: 'threejs', name: 'Three.js/R3F', category: 'التنسيق (Styling)' },
  { id: 'gsap', name: 'GSAP', category: 'التنسيق (Styling)' },
  { id: 'node', name: 'Node.js', category: 'الخلفية (Backend)' },
  { id: 'python', name: 'Python/FastAPI', category: 'الخلفية (Backend)' },
  { id: 'supabase', name: 'Supabase', category: 'قواعد البيانات (Database)' },
  { id: 'firebase', name: 'Firebase', category: 'قواعد البيانات (Database)' },
  { id: 'prisma', name: 'Prisma', category: 'قواعد البيانات (Database)' },
  { id: 'shadcn', name: 'Shadcn UI', category: 'التنسيق (Styling)' },
  { id: 'stripe', name: 'Stripe', category: 'أدوات (Tooling)' },
  { id: 'clerk', name: 'Clerk Auth', category: 'أدوات (Tooling)' },
];

export const COMMON_FEATURES = [
  "وضع ليلي/نهاري (Dark Mode)",
  "تصميم متجاوب للجوال (Responsive)",
  "تسجيل دخول المستخدمين (Auth)",
  "تحسين محركات البحث (SEO)",
  "نموذج تواصل (Contact Form)",
  "تحليلات جوجل (Analytics)",
  "بوابة دفع (Stripe Payment)",
  "لوحة تحكم للإدارة (Admin)",
  "دعم متعدد اللغات (i18n)",
  "روابط تواصل اجتماعي",
  "خاصية البحث (Search)",
  "اشتراك في النشرة البريدية"
];