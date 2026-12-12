import { TIMELINE_ITEMS } from '../data/experience';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILL_SLIDERS, TOOLKIT_BADGES } from '../data/skills';
import type { Language } from '../data/types';

export function buildVCardString(): string {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${PROFILE.fullName}`,
    'N:Nguyễn;Văn Hân;;;',
    'ORG:Phòng VH-XH xã Minh Thái',
    'TITLE:Phụ trách Chuyển đổi số, ĐMST & KHCN | Full Stack Developer',
    `EMAIL;TYPE=INTERNET:${PROFILE.email}`,
    `TEL;TYPE=CELL:${PROFILE.phoneRaw}`,
    'ADR;TYPE=HOME:;;Hải Anh;Hải Hậu;Nam Định;;Việt Nam',
    `URL:${PROFILE.website}`,
    'X-SOCIALPROFILE;TYPE=github:https://github.com/NguyenHan166',
    'X-SOCIALPROFILE;TYPE=facebook:https://www.facebook.com/han16062003/',
    'X-SOCIALPROFILE;TYPE=instagram:https://www.instagram.com/nvhan166v3/',
    'X-SOCIALPROFILE;TYPE=tiktok:https://www.tiktok.com/@hanng300',
    'NOTE:Phần mềm · Ứng dụng AI · Sáng tạo nội dung số · Chuyển đổi số',
    'END:VCARD',
  ].join('\r\n');
}

export function downloadVCard() {
  const vcard = buildVCardString();
  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Nguyen-Van-Han.vcf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function openPrintableResume(lang: Language = 'vi') {
  const isVi = lang === 'vi';
  const avatarUrl = `${window.location.origin}/images/avatar.jpg`;

  const experienceHtml = TIMELINE_ITEMS.filter((i) => i.type === 'experience')
    .map(
      (item) => `
      <div class="timeline-item">
        <div class="timeline-head">
          <div>
            <div class="role">${isVi ? item.role.vi : item.role.en}</div>
            <div class="org">${isVi ? item.organization.vi : item.organization.en}</div>
          </div>
          <span class="period">${isVi ? item.period.vi : item.period.en}</span>
        </div>
        <div class="pill-row">
          ${item.tags.map((tag) => `<span class="pill">${tag}</span>`).join('')}
        </div>
      </div>`
    )
    .join('');

  const educationHtml = TIMELINE_ITEMS.filter((i) => i.type === 'education')
    .map(
      (item) => `
      <div class="timeline-item">
        <div class="timeline-head">
          <div>
            <div class="role">${isVi ? item.role.vi : item.role.en}</div>
            <div class="org">${isVi ? item.organization.vi : item.organization.en}</div>
          </div>
          <span class="period">${isVi ? item.period.vi : item.period.en}</span>
        </div>
        <div class="pill-row">
          ${item.tags.map((tag) => `<span class="pill">${tag}</span>`).join('')}
        </div>
      </div>`
    )
    .join('');

  const labsHtml = PROJECTS.map(
    (p) => `
      <div class="lab-card">
        <div class="lab-top">
          <strong>${p.title}</strong>
          <span class="lab-url">${p.demoUrl ? p.demoUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') : p.year}</span>
        </div>
        <p>${isVi ? p.description.vi : p.description.en}</p>
      </div>`
  ).join('');

  const skillsHtml = SKILL_SLIDERS.map(
    (s) => `
      <div class="skill-block">
        <div class="skill-title">${isVi ? s.label.vi : s.label.en}</div>
        <div class="skill-tags">${s.details.join(' · ')}</div>
      </div>`
  ).join('');

  const toolsHtml = TOOLKIT_BADGES.map((t) => `<span class="side-pill">${t.name}</span>`).join('');

  const win = window.open('', '_blank', 'width=960,height=1080');
  if (!win) return;

  win.document.write(`<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${PROFILE.fullName} — Curriculum Vitae</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Be Vietnam Pro', system-ui, sans-serif;
      background: #0D1117;
      color: #111827;
      padding: 28px 16px 48px;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .toolbar {
      max-width: 860px;
      margin: 0 auto 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      color: #CBD5E1;
      font-size: 13px;
    }
    .btn-print {
      background: #0A66D6;
      color: #fff;
      border: none;
      padding: 10px 20px;
      border-radius: 999px;
      font-family: inherit;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(10, 102, 214, 0.4);
    }
    .btn-print:hover { filter: brightness(1.1); }
    .sheet {
      max-width: 860px;
      margin: 0 auto;
      background: #FFFFFF;
      border-radius: 20px;
      overflow: hidden;
      display: grid;
      grid-template-columns: 270px 1fr;
      box-shadow: 0 30px 70px rgba(0, 0, 0, 0.45);
    }
    .sidebar {
      background: linear-gradient(180deg, #0D1321 0%, #141D26 100%);
      color: #F4F6F8;
      padding: 32px 24px;
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    .avatar-wrap {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 14px;
    }
    .avatar {
      width: 92px;
      height: 92px;
      border-radius: 22px;
      object-fit: cover;
      object-position: top;
      border: 2px solid rgba(186, 198, 236, 0.35);
    }
    .name {
      font-size: 22px;
      font-weight: 800;
      letter-spacing: -0.02em;
      line-height: 1.15;
      text-transform: uppercase;
    }
    .subtitle {
      font-size: 12px;
      color: #BAC6EC;
      font-weight: 500;
      margin-top: 4px;
    }
    .side-section h3 {
      font-family: 'JetBrains Mono', monospace;
      font-size: 10px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #7DA2E8;
      margin-bottom: 10px;
      padding-bottom: 6px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    .contact-list {
      display: flex;
      flex-direction: column;
      gap: 7px;
      font-size: 11.5px;
      color: #DCE3EC;
    }
    .contact-list span { word-break: break-word; }
    .skill-block { margin-bottom: 10px; }
    .skill-title { font-size: 12px; font-weight: 600; color: #FFFFFF; margin-bottom: 2px; }
    .skill-tags { font-size: 11px; color: #9FB0C7; line-height: 1.45; }
    .side-pills { display: flex; flex-wrap: wrap; gap: 6px; }
    .side-pill {
      font-family: 'JetBrains Mono', monospace;
      font-size: 10px;
      padding: 4px 8px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: #E2E8F0;
    }
    .main {
      padding: 32px 32px 28px;
      display: flex;
      flex-direction: column;
      gap: 22px;
    }
    .section-title {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #0A66D6;
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .section-title::after {
      content: '';
      flex: 1;
      height: 1px;
      background: #E5E7EB;
    }
    .summary {
      font-size: 13px;
      line-height: 1.65;
      color: #374151;
    }
    .timeline-item {
      margin-bottom: 12px;
      padding-left: 12px;
      border-left: 2px solid #DBEAFE;
    }
    .timeline-item:last-child { margin-bottom: 0; }
    .timeline-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
    }
    .role { font-size: 13.5px; font-weight: 700; color: #111827; }
    .org { font-size: 12px; color: #4B5563; margin-top: 1px; }
    .period {
      font-family: 'JetBrains Mono', monospace;
      font-size: 10.5px;
      color: #0A66D6;
      background: #EFF6FF;
      padding: 3px 8px;
      border-radius: 999px;
      white-space: nowrap;
      font-weight: 600;
    }
    .pill-row { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 6px; }
    .pill {
      font-family: 'JetBrains Mono', monospace;
      font-size: 10px;
      color: #374151;
      background: #F3F4F6;
      padding: 2px 7px;
      border-radius: 6px;
    }
    .labs-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
    .lab-card {
      border: 1px solid #E5E7EB;
      border-radius: 12px;
      padding: 10px 12px;
      background: #FAFAFB;
    }
    .lab-top {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8px;
      margin-bottom: 4px;
    }
    .lab-top strong { font-size: 12px; color: #111827; }
    .lab-url {
      font-family: 'JetBrains Mono', monospace;
      font-size: 9.5px;
      color: #0A66D6;
    }
    .lab-card p { font-size: 11px; line-height: 1.48; color: #4B5563; }
    @media print {
      @page { size: A4; margin: 0; }
      body { background: #fff; padding: 0; }
      .toolbar { display: none; }
      .sheet { max-width: 100%; border-radius: 0; box-shadow: none; min-height: 297mm; }
    }
    @media (max-width: 720px) {
      .sheet { grid-template-columns: 1fr; }
      .labs-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <span>${isVi ? 'Bản xem trước CV chuẩn A4 — sẵn sàng lưu PDF' : 'A4 Print-Ready Resume Preview'}</span>
    <button class="btn-print" onclick="window.print()">${isVi ? 'In / Lưu thành PDF' : 'Print / Save PDF'}</button>
  </div>

  <div class="sheet">
    <aside class="sidebar">
      <div class="avatar-wrap">
        <img class="avatar" src="${avatarUrl}" alt="${PROFILE.fullName}" />
        <div>
          <div class="name">${PROFILE.fullName}</div>
          <div class="subtitle">${isVi ? PROFILE.roleSubtitle.vi : PROFILE.roleSubtitle.en}</div>
        </div>
      </div>

      <div class="side-section">
        <h3>${isVi ? 'Liên hệ' : 'Contact'}</h3>
        <div class="contact-list">
          <span>📍 ${isVi ? PROFILE.location.vi : PROFILE.location.en}</span>
          <span>✉️ ${PROFILE.email}</span>
          <span>📞 ${PROFILE.phone}</span>
          <span>🌐 profile.nguyenvanhan.io.vn</span>
          <span>💻 github.com/NguyenHan166</span>
          <span>📱 tiktok.com/@hanng300</span>
        </div>
      </div>

      <div class="side-section">
        <h3>${isVi ? 'Năng lực chính' : 'Core Capabilities'}</h3>
        ${skillsHtml}
      </div>

      <div class="side-section">
        <h3>${isVi ? 'Công cụ sử dụng' : 'Toolkit'}</h3>
        <div class="side-pills">${toolsHtml}</div>
      </div>
    </aside>

    <main class="main">
      <section>
        <div class="section-title">${isVi ? 'Giới thiệu bản thân' : 'Profile Summary'}</div>
        <p class="summary">${isVi ? PROFILE.aboutBio.vi : PROFILE.aboutBio.en} ${isVi ? PROFILE.heroBio.vi : PROFILE.heroBio.en}</p>
      </section>

      <section>
        <div class="section-title">${isVi ? 'Kinh nghiệm làm việc' : 'Experience'}</div>
        ${experienceHtml}
      </section>

      <section>
        <div class="section-title">${isVi ? 'Học vấn' : 'Education'}</div>
        ${educationHtml}
      </section>

      <section>
        <div class="section-title">${isVi ? 'Sản phẩm & Phòng Labs tiêu biểu' : 'Selected Products & Labs'}</div>
        <div class="labs-grid">${labsHtml}</div>
      </section>
    </main>
  </div>
</body>
</html>`);
  win.document.close();
}
