import type { SkillSliderItem, ToolkitBadge } from './types';

export const SKILL_SLIDERS: SkillSliderItem[] = [
  {
    id: 'software',
    label: {
      vi: 'Kỹ thuật Phần mềm',
      en: 'Software Engineering',
    },
    summary: {
      vi: 'Xây dựng web, API & giải pháp phần mềm vận hành bền bỉ',
      en: 'Building full-stack web apps, APIs & scalable solutions',
    },
    shortLabel: 'SOFTWARE',
    percentage: 90,
    icon: 'terminal',
    gradientClass: 'from-dark-primary-container to-ios-blue',
    details: ['Full-Stack Web', 'Node.js & React', 'PostgreSQL & Redis', 'Cloudflare'],
  },
  {
    id: 'ai',
    label: {
      vi: 'Ứng dụng AI',
      en: 'AI-Powered Workflow',
    },
    summary: {
      vi: 'Tích hợp AI & tự động hóa tăng tốc quy trình làm việc',
      en: 'Integrating AI agents & automations into daily work',
    },
    shortLabel: 'AI TOOLS',
    percentage: 88,
    icon: 'memory',
    gradientClass: 'from-dark-primary-container to-dark-secondary-container',
    details: ['ChatGPT', 'Antigravity', 'Agentic Workflows', 'Tự động hóa công việc'],
  },
  {
    id: 'content',
    label: {
      vi: 'Sáng tạo Nội dung Số',
      en: 'Digital Content',
    },
    summary: {
      vi: 'Sản xuất video ngắn, kể chuyện & phát triển kênh số',
      en: 'Short-form video editing & multi-channel storytelling',
    },
    shortLabel: 'CREATOR',
    percentage: 82,
    icon: 'movie_edit',
    gradientClass: 'from-dark-primary-container to-slate-glow',
    details: ['CapCut & Short Video', 'Xây kênh TikTok', 'Kể chuyện đa nền tảng', 'Visual Design'],
  },
  {
    id: 'dx',
    label: {
      vi: 'Chuyển đổi số & ĐMST',
      en: 'Digital Transformation',
    },
    summary: {
      vi: 'Triển khai chuyển đổi số, ĐMST & KHCN tại xã Minh Thái',
      en: 'Driving digital transformation & innovation at Minh Thai',
    },
    shortLabel: 'CĐS · ĐMST',
    percentage: 85,
    icon: 'hub',
    gradientClass: 'from-slate-glow to-dark-secondary-container',
    details: ['Phòng VH-XH xã Minh Thái', 'Chuyển đổi số cơ sở', 'Đổi mới sáng tạo', 'KHCN'],
  },
];

export const TOOLKIT_BADGES: ToolkitBadge[] = [
  { id: 'chatgpt', abbr: 'AI', name: 'ChatGPT', category: 'AI Assistant' },
  { id: 'antigravity', abbr: 'AG', name: 'Antigravity', category: 'Agentic AI' },
  { id: 'cloudflare', abbr: 'CF', name: 'Cloudflare', category: 'Edge & Cloud' },
  { id: 'capcut', abbr: 'CC', name: 'CapCut', category: 'Video Editing' },
  { id: 'redis', abbr: 'Rd', name: 'Redis', category: 'Cache & Data' },
  { id: 'nodejs', abbr: 'Nd', name: 'Node.js', category: 'Backend' },
  { id: 'react', abbr: 'Re', name: 'React / Next.js', category: 'Frontend' },
  { id: 'postgresql', abbr: 'PG', name: 'PostgreSQL', category: 'Database' },
];
