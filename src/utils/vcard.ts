import { PROFILE } from '../data/profile';
import { TIMELINE_ITEMS } from '../data/experience';
import { SKILL_SLIDERS } from '../data/skills';

export function downloadVCard() {
  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${PROFILE.fullName}`,
    'N:Nguyễn;Văn Hân;;;',
    `TITLE:${PROFILE.role.en}`,
    `EMAIL;TYPE=INTERNET:${PROFILE.email}`,
    `TEL;TYPE=CELL:${PROFILE.phoneRaw}`,
    `ADR;TYPE=HOME:;;Hải Anh;Hải Hậu;Nam Định;;Việt Nam`,
    `URL:${PROFILE.website}`,
    'NOTE:Full Stack Developer & Back-end Engineer',
    'END:VCARD',
  ].join('\r\n');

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

export function openPrintableResume() {
  const experienceHtml = TIMELINE_ITEMS.filter((i) => i.type === 'experience')
    .map(
      (item) => `
      <div class="item">
        <div class="row"><strong>${item.role.en}</strong> — ${item.organization.en} <span>${item.period.en}</span></div>
        <p>${item.description.en}</p>
        <div class="tags">${item.tags.join(' • ')}</div>
      </div>`
    )
    .join('');

  const educationHtml = TIMELINE_ITEMS.filter((i) => i.type === 'education')
    .map(
      (item) => `
      <div class="item">
        <div class="row"><strong>${item.role.en}</strong> — ${item.organization.en} <span>${item.period.en}</span></div>
        <p>${item.description.en}</p>
      </div>`
    )
    .join('');

  const skillsHtml = SKILL_SLIDERS.map(
    (s) => `<li><strong>${s.shortLabel} (${s.percentage}%):</strong> ${s.details.join(', ')}</li>`
  ).join('');

  const win = window.open('', '_blank', 'width=840,height=960');
  if (!win) return;

  win.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${PROFILE.fullName} — Resume / CV</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #111827; max-width: 760px; margin: 32px auto; padding: 0 24px; line-height: 1.55; }
    header { border-bottom: 2px solid #0D0E12; padding-bottom: 14px; margin-bottom: 20px; }
    h1 { margin: 0; font-size: 28px; letter-spacing: 0.5px; }
    .meta { color: #4b5563; font-size: 13px; margin-top: 6px; }
    h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 1.6px; color: #0A66D6; margin: 22px 0 10px; border-bottom: 1px solid #e5e7eb; padding-bottom: 4px; }
    .item { margin-bottom: 12px; }
    .row { display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
    .row span { color: #6b7280; font-size: 13px; }
    p { margin: 4px 0; font-size: 14px; color: #374151; }
    .tags { font-size: 12px; color: #4b5563; }
    ul { margin: 6px 0; padding-left: 18px; font-size: 14px; }
    li { margin-bottom: 4px; }
    .actions { margin-top: 24px; }
    button { background: #0A66D6; color: #fff; border: none; padding: 10px 18px; border-radius: 999px; cursor: pointer; font-weight: 600; }
    @media print { .actions { display: none; } body { margin: 0; } }
  </style>
</head>
<body>
  <header>
    <h1>${PROFILE.fullName}</h1>
    <div class="meta">${PROFILE.role.en} • ${PROFILE.location.vi} • ${PROFILE.email} • ${PROFILE.phone}</div>
    <div class="meta">GitHub: github.com/NguyenHan166 • Portfolio: ${PROFILE.website}</div>
  </header>
  <h2>Summary</h2>
  <p>${PROFILE.heroBio.en}</p>
  <h2>Experience</h2>
  ${experienceHtml}
  <h2>Education</h2>
  ${educationHtml}
  <h2>Core Skills</h2>
  <ul>${skillsHtml}</ul>
  <div class="actions"><button onclick="window.print()">Print / Save as PDF</button></div>
</body>
</html>`);
  win.document.close();
}
