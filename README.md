# Nguyễn Hân — GlassOS Bento Portfolio

Portfolio cá nhân phong cách **GlassOS Bento Dark-Mode** được xây dựng từ bộ thiết kế Stitch bằng **React 19 + TypeScript + Vite + Tailwind CSS**.

## Tính năng chính
- **4 trang hoàn chỉnh**: `Home`, `About`, `Projects`, `Contact` với shell đồng nhất (Top Floating Pill Navbar, Left Interactive Editor Dock, Ambient Glass Backdrop, Bottom Footer Pill).
- **Song ngữ Việt / Anh (`VI / EN`)** lưu trạng thái qua `localStorage`.
- **Micro-widgets tương tác thật**:
  - Editor Dock: bật/tắt lưới Blueprint Grid, tăng Ambient Glow, High Contrast, Compact Typography, Touch ID HUD.
  - Home: iOS Control Center 2x2 toggles, Tooltip sao chép email nhanh, Camera Mode strip, Photo Lightbox.
  - About: 4 thanh Control Center proficiency sliders (nhấn để xem tech stack), Timeline lọc Work / Education, Now Playing widget với equalizer chuyển động.
  - Projects: lọc theo danh mục, tìm kiếm trực tiếp, chuyển đổi Grid / List view, Modal chi tiết dự án (Case Study).
  - Contact: form liên hệ iMessage/Mail compose, Digital Business Card sao chép Email/SĐT 1 chạm, Apple Maps widget hiển thị vị trí **Hải Anh, Việt Nam** cùng đồng hồ **GMT+7** realtime, tải danh bạ `.vcf` (vCard) và xuất CV in PDF.

## Cấu trúc mã nguồn
```text
public/images/
  └── avatar.jpg            # Ảnh đại diện (và ảnh tạm cho gallery/dự án)
src/
  ├── data/                 # Tách biệt hoàn toàn dữ liệu — chỉnh sửa dễ dàng
  │   ├── profile.ts        # Thông tin cá nhân, vị trí, MXH, email, SĐT
  │   ├── skills.ts         # Kỹ năng, toolkit, sở thích
  │   ├── experience.ts     # Kinh nghiệm làm việc & học vấn
  │   ├── projects.ts       # Danh sách dự án (thay ảnh từng dự án tại đây)
  │   └── gallery.ts        # Ảnh gallery & danh sách nhạc Now Playing
  ├── context/
  │   └── LanguageContext.tsx
  ├── components/
  │   ├── ui/               # GlassCard, SelectionBox, Modal, MaterialIcon, SocialIcon
  │   └── layout/           # GlassShell, TopNavbar, EditorDock, FooterPill
  ├── pages/                # HomePage, AboutPage, ProjectsPage, ContactPage
  └── utils/
      └── vcard.ts          # Tạo file .vcf & bản CV in PDF
```

## Cách thay ảnh sau này
1. Thêm ảnh mới vào thư mục `public/images/` (ví dụ `uytinmang.png`, `cloud.png`, `photo-1.jpg`).
2. Cập nhật đường dẫn `image: '/images/ten-anh.png'` tương ứng trong `src/data/projects.ts` hoặc `src/data/gallery.ts`.

## Chạy & Deploy
```bash
npm install
npm run dev      # Chạy local tại http://localhost:5173
npm run build    # Build production vào thư mục dist/
npm run preview  # Xem trước bản build production
```

### Deploy nhanh lên Vercel / Netlify / Cloudflare Pages
- **Build command**: `npm run build`
- **Output directory**: `dist`
- File `vercel.json` đã được cấu hình sẵn SPA rewrite cho mọi route (`/about`, `/projects`, `/contact`).
