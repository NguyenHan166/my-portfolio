export type Language = 'vi' | 'en';

export interface LocalizedText {
  vi: string;
  en: string;
}

export interface SocialLink {
  id: 'github' | 'facebook' | 'instagram' | 'linkedin' | 'tiktok';
  label: string;
  handle: string;
  url: string;
  tag?: LocalizedText;
}

export interface SkillSliderItem {
  id: string;
  label: LocalizedText;
  summary: LocalizedText;
  shortLabel: string;
  percentage: number;
  icon: string;
  gradientClass: string;
  details: string[];
}

export interface ToolkitBadge {
  id:
    | 'chatgpt'
    | 'antigravity'
    | 'cloudflare'
    | 'capcut'
    | 'redis'
    | 'nodejs'
    | 'react'
    | 'postgresql';
  abbr: string;
  name: string;
  category: string;
}

export interface TimelineItem {
  id: string;
  type: 'experience' | 'education';
  period: LocalizedText;
  role: LocalizedText;
  organization: LocalizedText;
  description: LocalizedText;
  tags: string[];
  accent: 'blue' | 'secondary' | 'outline';
}

export type ProjectCategory = 'all' | 'product' | 'ai' | 'cloud';

export interface ProjectItem {
  id: string;
  index: string;
  labCode: string;
  icon: string;
  accent: 'blue' | 'green' | 'amber' | 'cyan';
  title: string;
  category: Exclude<ProjectCategory, 'all'>[];
  status: LocalizedText;
  year: string;
  featured?: boolean;
  description: LocalizedText;
  highlights: LocalizedText[];
  tags: string[];
  image: string;
  imagePosition?: string;
  demoUrl?: string;
  sourceUrl?: string;
  metricBadge?: LocalizedText;
}

export interface GalleryItem {
  id: string;
  image: string;
  objectPosition?: string;
  title: LocalizedText;
  caption: LocalizedText;
  mode: string;
}

export interface TrackItem {
  id: string;
  title: string;
  artist: string;
  cover: string;
}
