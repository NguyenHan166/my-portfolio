import type { LocalizedText, SocialLink } from './types';

/**
 * Single image path for the owner's avatar & temporary placeholders.
 * Replace files in /public/images/ whenever you want custom per-card photos.
 */
export const AVATAR_IMAGE = '/images/avatar.jpg';

export const PROFILE = {
  fullName: 'Nguyễn Văn Hân',
  displayName: 'Nguyễn Hân',
  shortName: 'HÂN',
  monogram: 'NH.',
  role: {
    vi: 'Full Stack Developer',
    en: 'Full Stack Developer',
  } satisfies LocalizedText,
  roleSubtitle: {
    vi: 'Phần mềm · AI · Nội dung số',
    en: 'Software · AI · Digital Content',
  } satisfies LocalizedText,
  location: {
    vi: 'Hải Anh, Việt Nam',
    en: 'Hai Anh, Vietnam',
  } satisfies LocalizedText,
  locationShort: {
    vi: 'Hải Anh, VN',
    en: 'Hai Anh, VN',
  } satisfies LocalizedText,
  timezone: 'Asia/Ho_Chi_Minh',
  timezoneLabel: 'GMT+7',
  availability: {
    vi: 'Sẵn sàng hợp tác',
    en: 'Open to Collaborate',
  } satisfies LocalizedText,
  statusBadge: {
    vi: 'TRỰC TUYẾN // SẴN SÀNG',
    en: 'ONLINE // OPEN TO WORK',
  } satisfies LocalizedText,
  heroBio: {
    vi: 'Xây dựng phần mềm và các giải pháp số thực tế — kết hợp lập trình, ứng dụng AI và tư duy trải nghiệm để biến ý tưởng thành sản phẩm vận hành hiệu quả.',
    en: 'Building practical software and digital solutions—combining engineering, AI workflows, and thoughtful UX to turn ideas into products that work.',
  } satisfies LocalizedText,
  introduceCopy: {
    vi: 'Tôi tập trung thiết kế và phát triển phần mềm, công cụ tự động hóa và các giải pháp chuyển đổi số cho bài toán thực tế — từ ứng dụng web, quy trình AI đến hệ thống phục vụ doanh nghiệp và cộng đồng.',
    en: 'I focus on designing and building software, automation tools, and digital transformation solutions for real-world needs—from web apps and AI workflows to systems serving businesses and communities.',
  } satisfies LocalizedText,
  aboutBio: {
    vi: 'Sinh ra ở Hải Anh, học CNTT tại PTIT và hiện phụ trách Chuyển đổi số, ĐMST & KHCN tại Phòng VH-XH xã Minh Thái. Tôi thích kết hợp lập trình, AI và sáng tạo nội dung số để biến ý tưởng thành sản phẩm gần gũi.',
    en: 'Based in Hai Anh, IT graduate from PTIT, currently driving Digital Transformation, Innovation & Tech at Minh Thai Commune. I love blending software engineering, AI workflows, and digital storytelling.',
  } satisfies LocalizedText,
  manifesto: {
    vi: 'CÔNG NGHỆ ĐỂ PHỤNG SỰ, SÁNG TẠO ĐỂ KẾT NỐI',
    en: 'TECH TO SERVE, CREATIVITY TO CONNECT',
  } satisfies LocalizedText,
  vision: {
    vi: 'Kết nối tư duy kỹ thuật phần mềm, sức mạnh của AI và góc nhìn sáng tạo nội dung số để tạo ra những sản phẩm hữu ích — từ dự án cá nhân đến chuyển đổi số tại địa phương.',
    en: 'Bridging software engineering, practical AI tools, and digital content creation to build meaningful products—from personal apps to local digital transformation.',
  } satisfies LocalizedText,
  strengths: [
    {
      icon: 'terminal',
      title: { vi: 'Tư duy xây sản phẩm', en: 'Product Builder' } satisfies LocalizedText,
      desc: { vi: 'Biến ý tưởng thành web & công cụ chạy thật', en: 'Turn ideas into real working tools' } satisfies LocalizedText,
    },
    {
      icon: 'memory',
      title: { vi: 'Làm chủ AI', en: 'AI-First Mindset' } satisfies LocalizedText,
      desc: { vi: 'Tăng tốc sáng tạo & tự động hóa cùng AI', en: 'Accelerate workflows with AI agents' } satisfies LocalizedText,
    },
    {
      icon: 'movie_edit',
      title: { vi: 'Kể chuyện bằng nội dung', en: 'Digital Storyteller' } satisfies LocalizedText,
      desc: { vi: 'Dựng video, chia sẻ kiến thức & sản phẩm', en: 'Short-form video & creative channels' } satisfies LocalizedText,
    },
    {
      icon: 'hub',
      title: { vi: 'Chuyển đổi số cơ sở', en: 'Digital Transformation' } satisfies LocalizedText,
      desc: { vi: 'Đưa công nghệ & ĐMST vào đời sống thực tế', en: 'Bringing tech & innovation to community' } satisfies LocalizedText,
    },
  ],
  email: 'nvhan166@gmail.com',
  phone: '+84 357 516 001',
  phoneRaw: '+84357516001',
  website: 'https://profile.nguyenvanhan.io.vn/',
  replyTime: {
    vi: 'PHẢN HỒI TRONG ~2 GIỜ',
    en: 'RESPONDING IN ~2 HOURS',
  } satisfies LocalizedText,
  socials: [
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'han16062003',
      url: 'https://www.facebook.com/han16062003/',
      tag: { vi: 'Kết nối hằng ngày', en: 'Daily Connect' },
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      handle: '@hanng300',
      url: 'https://www.tiktok.com/@hanng300',
      tag: { vi: 'Kênh cá nhân', en: 'Personal' },
    },
    {
      id: 'tiktok',
      label: 'TikTok Shop',
      handle: '@phukienfashion666',
      url: 'https://www.tiktok.com/@phukienfashion666',
      tag: { vi: 'Phụ kiện & Style', en: 'Fashion & Gear' },
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@nvhan166v3',
      url: 'https://www.instagram.com/nvhan166v3/',
      tag: { vi: 'Khoảnh khắc', en: 'Moments' },
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: 'NguyenHan166',
      url: 'https://github.com/NguyenHan166',
      tag: { vi: 'Mã nguồn & Dự án', en: 'Code & Repos' },
    },
  ] satisfies SocialLink[],
  archiveStats: [
    {
      value: '6+',
      label: { vi: 'Dự án tiêu biểu', en: 'Featured Projects' } satisfies LocalizedText,
      shortLabel: { vi: 'Dự án', en: 'Projects' } satisfies LocalizedText,
    },
    {
      value: '10K+',
      label: { vi: 'Người dùng thực tế', en: 'Active Users' } satisfies LocalizedText,
      shortLabel: { vi: 'Người dùng', en: 'Users' } satisfies LocalizedText,
    },
    {
      value: '3.9',
      label: { vi: 'GPA tại PTIT', en: 'GPA at PTIT' } satisfies LocalizedText,
      shortLabel: { vi: 'GPA PTIT', en: 'PTIT GPA' } satisfies LocalizedText,
    },
  ],
  footerCopy: {
    home: {
      vi: 'XÂY DỰNG HỆ THỐNG BỀN VỮNG // TRẢI NGHIỆM TINH GỌN',
      en: 'ENGINEERING QUIET SYSTEMS IN LOUD SPACES',
    } satisfies LocalizedText,
    about: {
      vi: 'TƯ DUY KỸ THUẬT CHẶT CHẼ // THIẾT KẾ LẤY NGƯỜI DÙNG LÀM TRUNG TÂM',
      en: 'ENGINEERING RIGOR // USER-CENTERED THINKING',
    } satisfies LocalizedText,
    projects: {
      vi: 'KHÁM PHÁ THÊM MÃ NGUỒN // GITHUB.COM/NGUYENHAN166',
      en: 'DISCOVER MORE WORK // VIEW ALL ON GITHUB',
    } satisfies LocalizedText,
    contact: {
      vi: 'CÙNG TẠO NÊN SẢN PHẨM Ý NGHĨA // LIÊN HỆ NGAY',
      en: "LET'S BUILD SOMETHING MEANINGFUL TOGETHER // GET IN TOUCH",
    } satisfies LocalizedText,
  },
} as const;
