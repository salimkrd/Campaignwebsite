import type { CampaignProject, CampaignSettings } from '../types/campaign';

export type PosterId = 'poster-01' | 'poster-02' | 'poster-03';

export interface PosterSpec {
  id: PosterId;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  filename: string;
}

export const POSTER_SPECS: PosterSpec[] = [
  {
    id: 'poster-01',
    number: 'Poster 01',
    title: 'Campaign Announcement',
    subtitle: 'Official Tricennium Mega Campaign Launch',
    description:
      'Editorial announcement poster uniting the aerial Ma\'din Academy campus vista, flowing Tricennium spectrum curves, and the official 30th Anniversary crest.',
    imageSrc: './assets/posters/poster-01-announcement.jpg',
    filename: 'Madin-Tricennium-Legacy30-Poster-01-Announcement.jpg',
  },
  {
    id: 'poster-02',
    number: 'Poster 02',
    title: '30 Days of Programmes and Initiatives',
    subtitle: 'Seven Core Thematic Pillars',
    description:
      'Legacy 30 programmes poster showcasing the seven interconnected educational, community, humanitarian, youth, cultural, sustainability, and spiritual initiatives.',
    imageSrc: './assets/posters/poster-02-programmes.jpg',
    filename: 'Madin-Tricennium-Legacy30-Poster-02-Programmes.jpg',
  },
  {
    id: 'poster-03',
    number: 'Poster 03',
    title: "Ma'din Tricennium Anniversary Conference",
    subtitle: '30th Anniversary Grand Convocation (1997–2027)',
    description:
      'Ceremonial conference invitation highlighting Legacy 30 — 30th Anniversary Conference over the sunlit Ma\'din Academy campus panorama.',
    imageSrc: './assets/posters/poster-03-conference.jpg',
    filename: 'Madin-Tricennium-Legacy30-Poster-03-Conference.jpg',
  },
];

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawLogoPreserveAspect(
  ctx: CanvasRenderingContext2D,
  logo: HTMLImageElement,
  x: number,
  y: number,
  maxWidth: number,
  maxHeight: number
) {
  const ratio = Math.min(maxWidth / logo.naturalWidth, maxHeight / logo.naturalHeight);
  const w = logo.naturalWidth * ratio;
  const h = logo.naturalHeight * ratio;
  const drawX = x + (maxWidth - w) / 2;
  const drawY = y + (maxHeight - h) / 2;
  ctx.drawImage(logo, drawX, drawY, w, h);
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  focusX = 0.5,
  focusY = 0.5
) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const boxRatio = dw / dh;
  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;
  if (imgRatio > boxRatio) {
    sw = img.naturalHeight * boxRatio;
    sx = (img.naturalWidth - sw) * focusX;
  } else {
    sh = img.naturalWidth / boxRatio;
    sy = (img.naturalHeight - sh) * focusY;
  }
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  let line = '';
  let currentY = y;
  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

function drawFlowingRibbons(ctx: CanvasRenderingContext2D, width: number, baseY: number, alpha = 0.9) {
  ctx.save();
  ctx.globalAlpha = alpha;

  const grad1 = ctx.createLinearGradient(0, baseY - 60, width, baseY + 40);
  grad1.addColorStop(0, '#171064');
  grad1.addColorStop(0.55, '#009DE0');
  grad1.addColorStop(1, '#00ADA9');

  ctx.beginPath();
  ctx.moveTo(0, baseY + 25);
  ctx.bezierCurveTo(width * 0.28, baseY - 55, width * 0.62, baseY + 55, width, baseY - 35);
  ctx.lineTo(width, baseY - 10);
  ctx.bezierCurveTo(width * 0.62, baseY + 78, width * 0.28, baseY - 32, 0, baseY + 48);
  ctx.closePath();
  ctx.fillStyle = grad1;
  ctx.fill();

  const grad2 = ctx.createLinearGradient(0, baseY + 20, width, baseY + 80);
  grad2.addColorStop(0, '#00ADA9');
  grad2.addColorStop(0.6, '#A3D518');
  grad2.addColorStop(1, '#FFBC00');

  ctx.beginPath();
  ctx.moveTo(0, baseY + 62);
  ctx.bezierCurveTo(width * 0.35, baseY - 8, width * 0.68, baseY + 95, width, baseY + 12);
  ctx.lineTo(width, baseY + 30);
  ctx.bezierCurveTo(width * 0.68, baseY + 114, width * 0.35, baseY + 12, 0, baseY + 78);
  ctx.closePath();
  ctx.fillStyle = grad2;
  ctx.fill();

  ctx.restore();
}

export async function generatePosterDataUrl(
  posterId: PosterId,
  settings: CampaignSettings,
  projects: CampaignProject[]
): Promise<string> {
  const W = 1200;
  const H = 1680;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  const [logo, campus] = await Promise.all([
    loadImage('./assets/madin-tricennium-logo.png'),
    loadImage('./assets/campus-aerial.webp'),
  ]);

  if (posterId === 'poster-01') {
    // POSTER 01 — CAMPAIGN ANNOUNCEMENT (Ivory Editorial + Aerial Campus + Flowing Ribbons)
    ctx.fillStyle = '#FAF9F5';
    ctx.fillRect(0, 0, W, H);

    // Subtle geometric header band
    ctx.fillStyle = '#171064';
    ctx.fillRect(0, 0, W, 18);

    // Top bar: White logo crest + campaign metadata
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, 72, 64, 340, 175, 16);
    ctx.fill();
    ctx.strokeStyle = 'rgba(23,16,100,0.12)';
    ctx.lineWidth = 2;
    ctx.stroke();
    drawLogoPreserveAspect(ctx, logo, 92, 76, 300, 150);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#171064';
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('30TH ANNIVERSARY MEGA CAMPAIGN', W - 72, 118);
    ctx.fillStyle = '#009DE0';
    ctx.font = '600 26px "JetBrains Mono", monospace';
    ctx.fillText('1997 — 2027', W - 72, 160);
    ctx.fillStyle = '#475069';
    ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('30 DAYS · NINE INITIATIVES · ONE VISION', W - 72, 198);

    // Campus aerial photographic window
    ctx.save();
    drawRoundedRect(ctx, 72, 278, W - 144, 590, 24);
    ctx.clip();
    drawImageCover(ctx, campus, 72, 278, W - 144, 590, 0.5, 0.52);
    const photoOverlay = ctx.createLinearGradient(0, 620, 0, 868);
    photoOverlay.addColorStop(0, 'rgba(14, 17, 94, 0)');
    photoOverlay.addColorStop(1, 'rgba(14, 17, 94, 0.72)');
    ctx.fillStyle = photoOverlay;
    ctx.fillRect(72, 278, W - 144, 590);
    ctx.restore();

    // Caption badge inside aerial frame
    ctx.textAlign = 'left';
    ctx.fillStyle = '#FFBC00';
    ctx.beginPath();
    ctx.arc(116, 816, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("MA'DIN ACADEMY CAMPUS · SWALATH NAGAR, MALAPPURAM", 136, 823);

    // Flowing Brand Ribbon across mid-section
    drawFlowingRibbons(ctx, W, 910, 0.95);

    // Editorial Typography Zone
    ctx.textAlign = 'left';
    ctx.fillStyle = '#00ADA9';
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(settings.parentBrand, 76, 1075);

    ctx.fillStyle = '#171064';
    ctx.font = '700 124px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(settings.campaignName.toUpperCase(), 72, 1192);

    // Golden accent bar
    ctx.fillStyle = '#FFBC00';
    ctx.fillRect(76, 1222, 140, 7);

    ctx.fillStyle = '#15182B';
    ctx.font = 'italic 600 44px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(`"${settings.tagline}"`, 76, 1296);

    ctx.fillStyle = '#475069';
    ctx.font = '400 26px "Plus Jakarta Sans", sans-serif';
    wrapText(
      ctx,
      'A month-long convocation of knowledge, humanitarian outreach, ecological stewardship, and cultural renewal leading to the 30th Anniversary Conference.',
      76,
      1368,
      W - 152,
      40
    );

    // Footer Strip
    ctx.fillStyle = '#171064';
    ctx.fillRect(72, 1510, W - 144, 108);
    ctx.fillStyle = '#FFBC00';
    ctx.font = '700 20px "JetBrains Mono", monospace';
    ctx.fillText('CAMPAIGN WINDOW (PROPOSED)', 106, 1554);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${settings.campaignStartDate}  to  ${settings.campaignEndDate}`, 106, 1592);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#009DE0';
    ctx.font = '700 20px "JetBrains Mono", monospace';
    ctx.fillText('REGISTER & EXPLORE', W - 106, 1554);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('salimkrd.github.io/Campaignwebsite', W - 106, 1592);
  } else if (posterId === 'poster-02') {
    // POSTER 02 — 30 DAYS OF PROGRAMMES AND INITIATIVES (Deep Navy Monumental)
    ctx.fillStyle = '#0E115E';
    ctx.fillRect(0, 0, W, H);

    // Subtle architectural grid lines
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    for (let gx = 80; gx < W; gx += 80) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, H);
      ctx.stroke();
    }

    // Monumental translucent "30"
    ctx.fillStyle = 'rgba(0, 157, 224, 0.12)';
    ctx.font = '700 460px "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('30', W - 40, 420);

    // Header copy
    ctx.textAlign = 'left';
    ctx.fillStyle = '#FFBC00';
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillText(`${settings.parentBrand} · ${settings.campaignName}`, 76, 108);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 76px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('30 Days of Programmes', 76, 198);
    ctx.fillText('& Living Initiatives', 76, 278);

    ctx.fillStyle = '#9BD9F5';
    ctx.font = '400 25px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(settings.tagline, 76, 336);

    drawFlowingRibbons(ctx, W, 368, 0.85);

    // 9 Initiative Grid
    const startY = 478;
    const colW = (W - 144 - 28) / 2;
    const cardH = 158;
    const palette = ['#009DE0', '#00ADA9', '#FFBC00', '#00ADA9', '#009DE0', '#FFBC00', '#009DE0', '#00ADA9', '#FFBC00'];

    projects.slice(0, 8).forEach((proj, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 72 + col * (colW + 28);
      const y = startY + row * (cardH + 22);

      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      drawRoundedRect(ctx, x, y, colW, cardH, 14);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Accent bar
      ctx.fillStyle = palette[idx];
      ctx.fillRect(x + 22, y + 24, 42, 5);

      ctx.fillStyle = palette[idx];
      ctx.font = '700 17px "JetBrains Mono", monospace';
      ctx.fillText(`${proj.code} · ${proj.dateRange.toUpperCase()}`, x + 22, y + 54);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 23px "Plus Jakarta Sans", sans-serif';
      const titleTrunc = proj.category;
      ctx.fillText(titleTrunc, x + 22, y + 92);

      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.font = '400 18px "Plus Jakarta Sans", sans-serif';
      wrapText(ctx, proj.name, x + 22, y + 124, colW - 44, 24);
    });

    // 9th Flagship Conference wide banner
    const flagY = startY + 4 * (cardH + 22);
    ctx.fillStyle = 'rgba(255, 188, 0, 0.14)';
    drawRoundedRect(ctx, 72, flagY, W - 144, 146, 16);
    ctx.fill();
    ctx.strokeStyle = '#FFBC00';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#FFBC00';
    ctx.font = '700 18px "JetBrains Mono", monospace';
    ctx.fillText('CULMINATING FINALE · DAYS 29–30', 102, flagY + 44);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 34px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("Ma'din Tricennium 30th Anniversary Conference", 102, flagY + 90);
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '400 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('07–08 Feb 2027 · Tricennium Grand Convocation Ground (Proposed)', 102, flagY + 124);

    // Clean White Footer Bar with Official Logo
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, H - 245, W, 245);
    drawLogoPreserveAspect(ctx, logo, 72, H - 222, 340, 195);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#171064';
    ctx.font = '700 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('30th Anniversary · 1997–2027', W - 72, H - 145);
    ctx.fillStyle = '#009DE0';
    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(settings.campaignSubtitle, W - 72, H - 104);
    ctx.fillStyle = '#475069';
    ctx.font = '400 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Proposed Campaign Programme Architecture · Competition Showcase', W - 72, H - 64);
  } else {
    // POSTER 03 — ANNIVERSARY CONFERENCE (Architectural Arch + Mosque Focus + Gold & Navy)
    ctx.fillStyle = '#F7F4EC';
    ctx.fillRect(0, 0, W, H);

    // Top Spectrum Bar
    const topGrad = ctx.createLinearGradient(0, 0, W, 0);
    topGrad.addColorStop(0, '#171064');
    topGrad.addColorStop(0.4, '#009DE0');
    topGrad.addColorStop(0.7, '#00ADA9');
    topGrad.addColorStop(1, '#FFBC00');
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, W, 16);

    // Centered White Logo Crest
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, W / 2 - 190, 56, 380, 185, 18);
    ctx.fill();
    ctx.strokeStyle = 'rgba(23,16,100,0.12)';
    ctx.lineWidth = 2;
    ctx.stroke();
    drawLogoPreserveAspect(ctx, logo, W / 2 - 165, 68, 330, 160);

    // Conference Headline
    ctx.textAlign = 'center';
    ctx.fillStyle = '#00ADA9';
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillText(`${settings.campaignName} CULMINATION · 1997–2027`, W / 2, 294);

    ctx.fillStyle = '#171064';
    ctx.font = '700 84px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('30th Anniversary', W / 2, 382);
    ctx.fillText('Grand Conference', W / 2, 462);

    // Arched Architectural Frame with Grand Mosque Campus View
    const archX = 140;
    const archY = 510;
    const archW = W - 280;
    const archH = 650;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(archX, archY + archH);
    ctx.lineTo(archX, archY + archW / 2);
    ctx.arc(archX + archW / 2, archY + archW / 2, archW / 2, Math.PI, 0, false);
    ctx.lineTo(archX + archW, archY + archH);
    ctx.closePath();
    ctx.clip();

    drawImageCover(ctx, campus, archX, archY, archW, archH, 0.85, 0.72);
    const archGrad = ctx.createLinearGradient(0, archY + 340, 0, archY + archH);
    archGrad.addColorStop(0, 'rgba(23,16,100,0)');
    archGrad.addColorStop(1, 'rgba(23,16,100,0.82)');
    ctx.fillStyle = archGrad;
    ctx.fillRect(archX, archY, archW, archH);
    ctx.restore();

    // Gold border around Arch
    ctx.save();
    ctx.strokeStyle = '#FFBC00';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(archX, archY + archH);
    ctx.lineTo(archX, archY + archW / 2);
    ctx.arc(archX + archW / 2, archY + archW / 2, archW / 2, Math.PI, 0, false);
    ctx.lineTo(archX + archW, archY + archH);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    // Text overlay at bottom of arch
    ctx.fillStyle = '#FFBC00';
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillText('THREE DECADES OF KNOWLEDGE & HUMANITARIAN SERVICE', W / 2, archY + archH - 86);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'italic 600 38px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(`"${settings.tagline}"`, W / 2, archY + archH - 36);

    // Conference Details Box
    ctx.fillStyle = '#171064';
    drawRoundedRect(ctx, 110, 1225, W - 220, 260, 20);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFBC00';
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillText('PROPOSED CONVOCATION DATES & VENUE', W / 2, 1280);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 44px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('07 – 08 February 2027', W / 2, 1344);

    ctx.fillStyle = '#9BD9F5';
    ctx.font = '500 25px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("Ma'din Academy Campus · Swalath Nagar, Malappuram", W / 2, 1396);

    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = '400 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Academic Symposia · Alumni Assembly · Vision 2057 Charter Presentation', W / 2, 1446);

    // Bottom ribbon & credit
    drawFlowingRibbons(ctx, W, 1545, 0.85);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#171064';
    ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${settings.parentBrand} · ${settings.campaignName} · Official Concept Poster 03`, W / 2, 1650);
  }

  return canvas.toDataURL('image/png');
}
