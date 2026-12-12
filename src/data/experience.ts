import type { TimelineItem } from './types';

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'minhthai',
    type: 'experience',
    period: { vi: '06/2025 - NAY', en: '06/2025 - PRESENT' },
    role: {
      vi: 'Phụ trách Chuyển đổi số, ĐMST & KHCN',
      en: 'Digital Transformation, Innovation & Tech',
    },
    organization: {
      vi: 'Phòng VH-XH xã Minh Thái',
      en: 'Culture & Social Affairs Dept, Minh Thai Commune',
    },
    description: { vi: '', en: '' },
    tags: ['Chuyển đổi số', 'ĐMST', 'KHCN'],
    accent: 'blue',
  },
  {
    id: 'tathanhan',
    type: 'experience',
    period: { vi: '05/2025 - 06/2025', en: '05/2025 - 06/2025' },
    role: { vi: 'Kỹ sư Fullstack', en: 'Fullstack Engineer' },
    organization: {
      vi: 'Công ty TNHH Tạ Thanh An Group',
      en: 'Ta Thanh An Group Co., Ltd',
    },
    description: { vi: '', en: '' },
    tags: ['React', 'Node.js', 'GraphQL'],
    accent: 'secondary',
  },
  {
    id: 'fpt',
    type: 'experience',
    period: { vi: '04/2024 - 07/2024', en: '04/2024 - 07/2024' },
    role: { vi: 'Lập trình viên Full Stack', en: 'Full Stack Developer' },
    organization: { vi: 'FPT Software', en: 'FPT Software' },
    description: { vi: '', en: '' },
    tags: ['Spring Boot', 'Node.js', 'AWS'],
    accent: 'secondary',
  },
  {
    id: 'ptit',
    type: 'education',
    period: { vi: '2021 - 2026', en: '2021 - 2026' },
    role: { vi: 'Kỹ sư Công nghệ Thông tin', en: 'Information Technology Engineer' },
    organization: {
      vi: 'Học viện Công nghệ Bưu chính Viễn thông (PTIT)',
      en: 'Posts & Telecommunications Institute of Technology (PTIT)',
    },
    description: { vi: '', en: '' },
    tags: ['GPA 3.9/4.0'],
    accent: 'blue',
  },
  {
    id: 'haihau',
    type: 'education',
    period: { vi: '2018 - 2021', en: '2018 - 2021' },
    role: { vi: 'Chương trình THPT', en: 'High School Program' },
    organization: {
      vi: 'Trường THPT A Hải Hậu',
      en: 'Hai Hau A High School',
    },
    description: { vi: '', en: '' },
    tags: ['Hải Hậu'],
    accent: 'outline',
  },
];
