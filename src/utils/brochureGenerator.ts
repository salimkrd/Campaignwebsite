import { jsPDF } from 'jspdf';
import type { CampaignProject, CampaignSettings, ScheduleProgramme } from '../types/campaign';

function loadImageAsDataURL(
  src: string,
  mimeType: 'image/png' | 'image/jpeg'
): Promise<{ dataUrl: string; width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas unavailable'));
        return;
      }
      if (mimeType === 'image/jpeg') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0);
      resolve({
        dataUrl: canvas.toDataURL(mimeType, 0.92),
        width: img.naturalWidth,
        height: img.naturalHeight,
      });
    };
    img.onerror = reject;
    img.src = src;
  });
}

export async function downloadCampaignBrochurePDF(
  settings: CampaignSettings,
  projects: CampaignProject[],
  schedule: ScheduleProgramme[]
): Promise<void> {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = 210;
  const pageH = 297;

  const [logoImg, campusImg] = await Promise.all([
    loadImageAsDataURL('./assets/madin-tricennium-logo.png', 'image/png'),
    loadImageAsDataURL('./assets/campus-aerial.webp', 'image/jpeg'),
  ]);

  const addPageHeader = (pageNum: number, sectionLabel: string) => {
    doc.setFillColor(23, 16, 100);
    doc.rect(0, 0, pageW, 2, 'F');
    doc.setFillColor(0, 157, 224);
    doc.rect(0, 2, pageW * 0.45, 1, 'F');
    doc.setFillColor(0, 173, 169);
    doc.rect(pageW * 0.45, 2, pageW * 0.3, 1, 'F');
    doc.setFillColor(255, 188, 0);
    doc.rect(pageW * 0.75, 2, pageW * 0.25, 1, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(23, 16, 100);
    doc.text(`${settings.parentBrand}  |  ${settings.campaignName}`, 16, 12);
    doc.setTextColor(100, 110, 130);
    doc.setFont('helvetica', 'normal');
    doc.text(sectionLabel.toUpperCase(), pageW - 16, 12, { align: 'right' });

    doc.setDrawColor(220, 224, 232);
    doc.line(16, 15, pageW - 16, 15);

    // Footer
    doc.setDrawColor(220, 224, 232);
    doc.line(16, pageH - 15, pageW - 16, pageH - 15);
    doc.setFontSize(8);
    doc.setTextColor(110, 118, 135);
    doc.text(`"${settings.tagline}"  ·  Proposed Campaign Brochure (Demo)`, 16, pageH - 9);
    doc.text(`Page ${pageNum} of 5`, pageW - 16, pageH - 9, { align: 'right' });
  };

  // =========================================================
  // PAGE 1: COVER PAGE
  // =========================================================
  doc.setFillColor(250, 249, 245);
  doc.rect(0, 0, pageW, pageH, 'F');

  // Top gradient-like multi-bar
  doc.setFillColor(23, 16, 100);
  doc.rect(0, 0, pageW, 5, 'F');
  doc.setFillColor(0, 157, 224);
  doc.rect(0, 5, pageW * 0.65, 2, 'F');
  doc.setFillColor(255, 188, 0);
  doc.rect(pageW * 0.65, 5, pageW * 0.35, 2, 'F');

  // Official Logo Crest (preserving aspect ratio)
  const logoMaxW = 62;
  const logoH = (logoImg.height / logoImg.width) * logoMaxW;
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(16, 16, logoMaxW + 8, logoH + 6, 3, 3, 'F');
  doc.addImage(logoImg.dataUrl, 'PNG', 20, 19, logoMaxW, logoH);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(0, 157, 224);
  doc.text('OFFICIAL CAMPAIGN BROCHURE', pageW - 16, 26, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 80, 105);
  doc.text(`${settings.anniversaryLabel} · ${settings.anniversaryYears}`, pageW - 16, 33, { align: 'right' });
  doc.text(`Proposed Window: ${settings.campaignStartDate} to ${settings.campaignEndDate}`, pageW - 16, 40, {
    align: 'right',
  });

  // Campus Aerial Photograph Frame
  const imgW = pageW - 32;
  const imgH = (campusImg.height / campusImg.width) * imgW;
  doc.addImage(campusImg.dataUrl, 'JPEG', 16, 66, imgW, imgH);
  doc.setDrawColor(23, 16, 100);
  doc.setLineWidth(0.5);
  doc.rect(16, 66, imgW, imgH);

  doc.setFontSize(8.5);
  doc.setTextColor(71, 80, 105);
  doc.text("Ma'din Academy Campus Aerial View — Malappuram, Kerala", 16, 66 + imgH + 6);

  // Campaign Hero Typography Block
  const titleY = 66 + imgH + 24;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(0, 173, 169);
  doc.text(settings.parentBrand, 16, titleY);

  doc.setFont('times', 'bold');
  doc.setFontSize(42);
  doc.setTextColor(23, 16, 100);
  doc.text(settings.campaignName.toUpperCase(), 16, titleY + 15);

  doc.setFillColor(255, 188, 0);
  doc.rect(16, titleY + 20, 34, 2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(21, 24, 43);
  doc.text(settings.campaignSubtitle, 16, titleY + 30);

  doc.setFont('times', 'italic');
  doc.setFontSize(17);
  doc.setTextColor(0, 157, 224);
  doc.text(`"${settings.tagline}"`, 16, titleY + 41);

  // Bottom Navy Callout Box
  doc.setFillColor(23, 16, 100);
  doc.roundedRect(16, pageH - 42, pageW - 32, 26, 3, 3, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(255, 188, 0);
  doc.text('30 DAYS  ·  9 FLAGSHIP PROJECTS  ·  1 GRAND CONVOCATION', 24, pageH - 31);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(235, 240, 248);
  const noticeLines = doc.splitTextToSize(settings.demoNoticeText, pageW - 48);
  doc.text(noticeLines, 24, pageH - 24);

  // =========================================================
  // PAGE 2: CAMPAIGN INTRODUCTION & OBJECTIVES
  // =========================================================
  doc.addPage();
  addPageHeader(2, 'Campaign Introduction & Objectives');

  doc.setFont('times', 'bold');
  doc.setFontSize(68);
  doc.setTextColor(235, 242, 248);
  doc.text('30', pageW - 18, 52, { align: 'right' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(0, 173, 169);
  doc.text('01 / THREE DECADES OF PURPOSEFUL LEGACY', 16, 28);

  doc.setFont('times', 'bold');
  doc.setFontSize(26);
  doc.setTextColor(23, 16, 100);
  doc.text('Campaign Introduction & Vision', 16, 39);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(45, 55, 72);
  const introPara =
    `${settings.campaignName} is envisioned as a 30-day multi-disciplinary civic, educational, spiritual, and humanitarian campaign leading up to the 30th Anniversary Conference of ${settings.organizationName} (${settings.anniversaryYears}). Bringing together scholars, educators, students, families, and community volunteers, the campaign translates thirty years of educational commitment into tangible everyday impact.`;
  doc.text(doc.splitTextToSize(introPara, pageW - 32), 16, 50);

  // 7 Core Pillars
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(23, 16, 100);
  doc.text('Core Campaign Objectives & Pillars', 16, 82);

  const pillars = [
    ['01. Three Decades of Educational Excellence', 'Highlighting inclusive pedagogy, interdisciplinary inquiry, and accessible academic pathways.'],
    ['02. Knowledge and Learning', 'Hosting research symposia, educators conclaves, monograph launches, and bilingual study forums.'],
    ['03. Social Responsibility', 'Encouraging civic ethics, neighbourhood solidarity, and structured student volunteerism.'],
    ['04. Spiritual Development', 'Cultivating inner stillness, moral discernment, and contemplative reflection centered on the Grand Mosque.'],
    ['05. Humanitarian Initiatives', 'Coordinating healthcare camps, assistive mobility aid drives, and compassionate community relief.'],
    ['06. Community Engagement', 'Connecting families, local schools, artisans, and civic chapters in participatory summits.'],
    ['07. Empowering Future Generations', 'Equipping youth with digital craftsmanship, ethical leadership, and ecological stewardship.'],
  ];

  let py = 92;
  pillars.forEach(([title, desc], idx) => {
    doc.setFillColor(idx % 2 === 0 ? 245 : 250, 248, 252);
    doc.roundedRect(16, py, pageW - 32, 22, 2, 2, 'F');
    doc.setFillColor(idx % 3 === 0 ? 23 : idx % 3 === 1 ? 0 : 255, idx % 3 === 0 ? 16 : idx % 3 === 1 ? 157 : 188, idx % 3 === 0 ? 100 : idx % 3 === 1 ? 224 : 0);
    doc.rect(16, py, 2.5, 22, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(23, 16, 100);
    doc.text(title, 22, py + 8);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 80, 105);
    doc.text(doc.splitTextToSize(desc, pageW - 44), 22, py + 14.5);
    py += 25;
  });

  // =========================================================
  // PAGE 3: FEATURED PROJECTS
  // =========================================================
  doc.addPage();
  addPageHeader(3, 'Featured Campaign Projects');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(0, 157, 224);
  doc.text('02 / NINE INTERCONNECTED INITIATIVES (PROPOSED)', 16, 28);

  doc.setFont('times', 'bold');
  doc.setFontSize(24);
  doc.setTextColor(23, 16, 100);
  doc.text('Campaign Projects Directory', 16, 38);

  let cardY = 46;
  const colW = (pageW - 38) / 2;
  projects.slice(0, 8).forEach((proj, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 16 + col * (colW + 6);
    const y = cardY + row * 48;

    doc.setFillColor(250, 249, 245);
    doc.roundedRect(x, y, colW, 43, 2, 2, 'F');
    doc.setDrawColor(215, 222, 234);
    doc.rect(x, y, colW, 43);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(0, 157, 224);
    doc.text(`${proj.code} · ${proj.category.toUpperCase()}`, x + 4, y + 7);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(23, 16, 100);
    doc.text(doc.splitTextToSize(proj.name, colW - 8), x + 4, y + 13);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(71, 80, 105);
    doc.text(doc.splitTextToSize(proj.shortTagline, colW - 8), x + 4, y + 25);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(0, 173, 169);
    doc.text(`${proj.dateRange}  |  ${proj.venue}`, x + 4, y + 39);
  });

  // 9th Project Full-Width Banner
  const lastProj = projects[8];
  if (lastProj) {
    const fy = cardY + 4 * 48 + 2;
    doc.setFillColor(23, 16, 100);
    doc.roundedRect(16, fy, pageW - 32, 34, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(255, 188, 0);
    doc.text(`${lastProj.code} · CULMINATING FINALE · ${lastProj.dateRange}`, 22, fy + 8);
    doc.setFont('times', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(255, 255, 255);
    doc.text(lastProj.name, 22, fy + 16);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(220, 232, 245);
    doc.text(doc.splitTextToSize(lastProj.description, pageW - 44), 22, fy + 23);
  }

  // =========================================================
  // PAGE 4: PROPOSED PROGRAMME SCHEDULE
  // =========================================================
  doc.addPage();
  addPageHeader(4, 'Proposed 30-Day Schedule');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(0, 173, 169);
  doc.text('03 / CHRONOLOGICAL CALENDAR HIGHLIGHTS', 16, 28);

  doc.setFont('times', 'bold');
  doc.setFontSize(24);
  doc.setTextColor(23, 16, 100);
  doc.text('Proposed Programme Schedule', 16, 38);

  // Table header
  let sy = 46;
  doc.setFillColor(23, 16, 100);
  doc.rect(16, sy, pageW - 32, 8, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  doc.text('DAY / DATE', 19, sy + 5.5);
  doc.text('TIME', 48, sy + 5.5);
  doc.text('PROGRAMME TITLE', 74, sy + 5.5);
  doc.text('VENUE', 152, sy + 5.5);
  sy += 10;

  schedule.slice(0, 18).forEach((item, idx) => {
    if (idx % 2 === 0) {
      doc.setFillColor(246, 248, 251);
      doc.rect(16, sy - 4, pageW - 32, 11.5, 'F');
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(23, 16, 100);
    doc.text(`D${String(item.dayNumber).padStart(2, '0')} · ${item.date}`, 19, sy + 2);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(0, 157, 224);
    doc.text(`${item.startTime}–${item.endTime}`, 48, sy + 2);

    doc.setTextColor(21, 24, 43);
    const titleShort = item.title.length > 44 ? item.title.slice(0, 41) + '...' : item.title;
    doc.text(titleShort, 74, sy + 2);

    doc.setTextColor(71, 80, 105);
    const venueShort = item.venue.length > 26 ? item.venue.slice(0, 23) + '...' : item.venue;
    doc.text(venueShort, 152, sy + 2);
    sy += 11.5;
  });

  // =========================================================
  // PAGE 5: REGISTRATION & DIGITAL GUIDE
  // =========================================================
  doc.addPage();
  addPageHeader(5, 'Registration & Participation Guide');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(0, 157, 224);
  doc.text('04 / PARTICIPATE IN THE TRICENNIUM EXPERIENCE', 16, 28);

  doc.setFont('times', 'bold');
  doc.setFontSize(24);
  doc.setTextColor(23, 16, 100);
  doc.text('Online Registration & Digital Access', 16, 38);

  const steps = [
    [
      'Step 1 — Select a Campaign Programme',
      'Browse the 9 thematic projects or the 30-day programme schedule and click Register on any open session.',
    ],
    [
      'Step 2 — Complete Participant Credentials',
      'Provide Full Name, Mobile Number, Email Address, District, Institution/Organization, and Participant Count.',
    ],
    [
      'Step 3 — Receive Instant Confirmation Pass',
      'Obtain a unique MT30 reference number with printable / downloadable digital pass verification.',
    ],
    [
      'Step 4 — Sync Calendar & Follow Live Updates',
      'Export .ics calendar invites for selected sessions and monitor demonstration announcements in real time.',
    ],
  ];

  let rgy = 50;
  steps.forEach(([st, sd]) => {
    doc.setFillColor(250, 249, 245);
    doc.roundedRect(16, rgy, pageW - 32, 24, 2, 2, 'F');
    doc.setDrawColor(0, 157, 224);
    doc.rect(16, rgy, 2, 24);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(23, 16, 100);
    doc.text(st, 23, rgy + 8.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 80, 105);
    doc.text(doc.splitTextToSize(sd, pageW - 44), 23, rgy + 15.5);
    rgy += 29;
  });

  // Official Crest Summary at bottom
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(16, 185, pageW - 32, 72, 3, 3, 'F');
  doc.setDrawColor(23, 16, 100);
  doc.rect(16, 185, pageW - 32, 72);

  const footerLogoW = 54;
  const footerLogoH = (logoImg.height / logoImg.width) * footerLogoW;
  doc.addImage(logoImg.dataUrl, 'PNG', 24, 196, footerLogoW, footerLogoH);

  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(23, 16, 100);
  doc.text(`${settings.parentBrand} — ${settings.campaignName}`, 88, 206);
  doc.setFont('times', 'italic');
  doc.setFontSize(12);
  doc.setTextColor(0, 157, 224);
  doc.text(`"${settings.tagline}"`, 88, 215);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 80, 105);
  doc.text(
    doc.splitTextToSize(
      'Note: All dates, venues, programmes, and registration workflows presented in this brochure represent proposed campaign demonstration content prepared for the Ma\'din Tricennium Event Web Creation competition.',
      102
    ),
    88,
    225
  );

  const fileSlug = settings.campaignName.replace(/[^a-zA-Z0-9]+/g, '-');
  doc.save(`Madin-Tricennium-${fileSlug}-Brochure.pdf`);
}
