import { AXIS_METADATA, AXIS_ORDER } from '../data/questions';
import type { CompatibilityReport, DiagnosisResult } from '../types/personality';

export type ShareCardFormat = 'story' | 'post';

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
  r: number,
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawGoldCornerOrnament(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  dx: number,
  dy: number,
): void {
  ctx.save();
  ctx.strokeStyle = '#B58E4C';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x, y + dy * 28);
  ctx.lineTo(x, y);
  ctx.lineTo(x + dx * 28, y);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(x + dx * 10, y + dy * 10, 3.2, 0, Math.PI * 2);
  ctx.fillStyle = '#C6A360';
  ctx.fill();
  ctx.restore();
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  startY: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 3,
): number {
  const chars = Array.from(text);
  const lines: string[] = [];
  let current = '';

  for (const ch of chars) {
    const test = current + ch;
    if (ctx.measureText(test).width > maxWidth && current.length > 0) {
      lines.push(current);
      current = ch;
      if (lines.length === maxLines - 1) break;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);

  lines.forEach((line, i) => {
    ctx.fillText(line, cx, startY + i * lineHeight);
  });

  return startY + lines.length * lineHeight;
}

function drawBotanicalFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  accentColor: string,
): void {
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#FCF8EF');
  bg.addColorStop(0.5, '#F8F2E4');
  bg.addColorStop(1, '#F3EBD9');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  const wash1 = ctx.createRadialGradient(
    width * 0.2,
    height * 0.16,
    20,
    width * 0.2,
    height * 0.16,
    width * 0.48,
  );
  wash1.addColorStop(0, `${accentColor}1C`);
  wash1.addColorStop(1, `${accentColor}00`);
  ctx.fillStyle = wash1;
  ctx.fillRect(0, 0, width, height);

  const wash2 = ctx.createRadialGradient(
    width * 0.85,
    height * 0.84,
    20,
    width * 0.85,
    height * 0.84,
    width * 0.5,
  );
  wash2.addColorStop(0, 'rgba(181, 142, 76, 0.14)');
  wash2.addColorStop(1, 'rgba(181, 142, 76, 0)');
  ctx.fillStyle = wash2;
  ctx.fillRect(0, 0, width, height);

  const mOuter = 44;
  const mInner = 60;
  ctx.strokeStyle = 'rgba(181, 142, 76, 0.58)';
  ctx.lineWidth = 2;
  ctx.strokeRect(mOuter, mOuter, width - mOuter * 2, height - mOuter * 2);

  ctx.strokeStyle = 'rgba(181, 142, 76, 0.34)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(mInner, mInner, width - mInner * 2, height - mInner * 2);

  drawGoldCornerOrnament(ctx, mInner, mInner, 1, 1);
  drawGoldCornerOrnament(ctx, width - mInner, mInner, -1, 1);
  drawGoldCornerOrnament(ctx, mInner, height - mInner, 1, -1);
  drawGoldCornerOrnament(ctx, width - mInner, height - mInner, -1, -1);
}

/**
 * Render an archival botanical specimen share card for the 99-species Big Five result.
 */
export async function renderResultShareCard(
  result: DiagnosisResult,
  format: ShareCardFormat,
): Promise<string> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const width = 1080;
  const height = format === 'story' ? 1920 : 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context is unavailable');

  const { animal, vector, matchPercent } = result;
  const isStory = format === 'story';

  drawBotanicalFrame(ctx, width, height, animal.accentColor);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.fillStyle = '#8F7140';
  ctx.font = '600 24px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('A N I M A   F L O R A   —   9 9 種 の 森 の 標 本 室', width / 2, isStory ? 118 : 102);

  const lineY = isStory ? 154 : 132;
  ctx.strokeStyle = 'rgba(181, 142, 76, 0.45)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 220, lineY);
  ctx.lineTo(width / 2 - 20, lineY);
  ctx.moveTo(width / 2 + 20, lineY);
  ctx.lineTo(width / 2 + 220, lineY);
  ctx.stroke();

  ctx.fillStyle = '#B58E4C';
  ctx.save();
  ctx.translate(width / 2, lineY);
  ctx.rotate(Math.PI / 4);
  ctx.fillRect(-5, -5, 10, 10);
  ctx.restore();

  ctx.fillStyle = animal.accentColor;
  ctx.font = 'italic 600 30px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(
    `${animal.plateNumber} / 99   ·   ${animal.latinName}   ·   共鳴度 ${matchPercent}%`,
    width / 2,
    isStory ? 204 : 172,
  );

  // Portrait Frame
  const imgSize = isStory ? 600 : 445;
  const imgX = (width - imgSize) / 2;
  const imgY = isStory ? 250 : 204;

  ctx.save();
  drawRoundedRect(ctx, imgX - 18, imgY - 18, imgSize + 36, imgSize + 36, 28);
  ctx.fillStyle = '#FFFDF8';
  ctx.shadowColor = 'rgba(46, 56, 46, 0.10)';
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 12;
  ctx.fill();
  ctx.restore();

  drawRoundedRect(ctx, imgX - 18, imgY - 18, imgSize + 36, imgSize + 36, 28);
  ctx.strokeStyle = 'rgba(181, 142, 76, 0.42)';
  ctx.lineWidth = 2;
  ctx.stroke();

  try {
    const portrait = await loadImage(animal.imagePath);
    ctx.save();
    drawRoundedRect(ctx, imgX, imgY, imgSize, imgSize, 18);
    ctx.clip();
    ctx.drawImage(portrait, imgX, imgY, imgSize, imgSize);
    ctx.restore();
  } catch {
    ctx.fillStyle = animal.softTint;
    drawRoundedRect(ctx, imgX, imgY, imgSize, imgSize, 18);
    ctx.fill();
  }

  // Epithet & Animal Name
  const nameBaseY = imgY + imgSize + (isStory ? 76 : 54);
  ctx.fillStyle = animal.accentColor;
  ctx.font = '600 28px "Shippori Mincho", serif';
  ctx.fillText(`— ${animal.epithet} —`, width / 2, nameBaseY);

  ctx.fillStyle = '#232B24';
  ctx.font = `700 ${isStory ? 68 : 58}px "Shippori Mincho", serif`;
  ctx.fillText(animal.name, width / 2, nameBaseY + (isStory ? 72 : 58));

  ctx.fillStyle = '#4B554C';
  ctx.font = `500 ${isStory ? 28 : 23}px "Zen Kaku Gothic New", sans-serif`;
  const afterCatchY = drawWrappedText(
    ctx,
    animal.catchphrase,
    width / 2,
    nameBaseY + (isStory ? 142 : 114),
    width - 210,
    isStory ? 44 : 34,
    2,
  );

  // Keyword pills
  const pillY = afterCatchY + (isStory ? 28 : 14);
  ctx.font = isStory ? '500 23px "Zen Kaku Gothic New", sans-serif' : '500 20px "Zen Kaku Gothic New", sans-serif';
  const pillPadX = isStory ? 26 : 20;
  const pillH = isStory ? 48 : 40;
  const pillGap = 16;
  const pillWidths = animal.keywords.map((kw) => ctx.measureText(`# ${kw}`).width + pillPadX * 2);
  const totalPillW = pillWidths.reduce((a, b) => a + b, 0) + pillGap * (pillWidths.length - 1);
  let curX = (width - totalPillW) / 2;

  animal.keywords.forEach((kw, idx) => {
    const pw = pillWidths[idx];
    drawRoundedRect(ctx, curX, pillY, pw, pillH, pillH / 2);
    ctx.fillStyle = animal.softTint;
    ctx.fill();
    ctx.strokeStyle = `${animal.accentColor}44`;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.fillStyle = animal.accentColor;
    ctx.fillText(`# ${kw}`, curX + pw / 2, pillY + pillH / 2 + 1);
    curX += pw + pillGap;
  });

  // 5-Axis Big Five Spectrum Panel
  const panelY = pillY + pillH + (isStory ? 44 : 26);
  const panelX = 112;
  const panelW = width - 224;
  const panelH = isStory ? 386 : 254;

  drawRoundedRect(ctx, panelX, panelY, panelW, panelH, 22);
  ctx.fillStyle = 'rgba(255, 253, 248, 0.9)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(181, 142, 76, 0.34)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  const rowGap = isStory ? 70 : 45;
  const barX = panelX + 190;
  const barW = panelW - 310;
  const barH = isStory ? 12 : 9;

  AXIS_ORDER.forEach((axisId, i) => {
    const meta = AXIS_METADATA[axisId];
    const score = vector[axisId];
    const ry = panelY + (isStory ? 52 : 36) + i * rowGap;

    ctx.font = `700 ${isStory ? 24 : 20}px "Zen Kaku Gothic New", sans-serif`;
    ctx.textAlign = 'right';
    ctx.fillStyle = '#232B24';
    ctx.fillText(meta.shortName, barX - 24, ry);

    ctx.textAlign = 'left';
    ctx.fillStyle = animal.accentColor;
    ctx.font = `700 ${isStory ? 24 : 20}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillText(`${score}%`, barX + barW + 22, ry);

    drawRoundedRect(ctx, barX, ry - barH / 2, barW, barH, barH / 2);
    ctx.fillStyle = '#EAE2D2';
    ctx.fill();

    const fillW = Math.max(12, (score / 100) * barW);
    drawRoundedRect(ctx, barX, ry - barH / 2, fillW, barH, barH / 2);
    ctx.fillStyle = animal.accentColor;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(barX + fillW, ry, isStory ? 9 : 7, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFDF8';
    ctx.fill();
    ctx.strokeStyle = animal.accentColor;
    ctx.lineWidth = 3;
    ctx.stroke();
  });

  ctx.textAlign = 'center';
  ctx.fillStyle = '#7A6B52';
  ctx.font = '500 22px "Zen Kaku Gothic New", sans-serif';
  ctx.fillText(
    `共鳴する草花：${animal.botanicalPair}  ｜  森の標本室 ANIMA FLORA`,
    width / 2,
    height - 92,
  );

  return canvas.toDataURL('image/png');
}

/**
 * Render a shareable Two-Specimen Compatibility Card (1080 x 1350).
 */
export async function renderCompatibilityShareCard(
  report: CompatibilityReport,
): Promise<string> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context is unavailable');

  const { animalA, animalB, score, rank, pairTitle, summary } = report;

  drawBotanicalFrame(ctx, width, height, animalA.accentColor);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.fillStyle = '#8F7140';
  ctx.font = '600 24px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('A N I M A   F L O R A   —   ふ た り の 標 本 相 性', width / 2, 108);

  ctx.fillStyle = '#2E4F3E';
  ctx.font = '600 32px "Shippori Mincho", serif';
  ctx.fillText(`✦  ${rank}  ✦`, width / 2, 168);

  const cardSize = 330;
  const leftX = 114;
  const rightX = width - 114 - cardSize;
  const imgY = 230;

  const drawPortrait = async (
    imgPath: string,
    x: number,
    accent: string,
    name: string,
    plateNo: string,
  ) => {
    ctx.save();
    drawRoundedRect(ctx, x - 12, imgY - 12, cardSize + 24, cardSize + 24, 24);
    ctx.fillStyle = '#FFFDF8';
    ctx.shadowColor = 'rgba(46, 56, 46, 0.10)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 8;
    ctx.fill();
    ctx.restore();

    drawRoundedRect(ctx, x - 12, imgY - 12, cardSize + 24, cardSize + 24, 24);
    ctx.strokeStyle = `${accent}66`;
    ctx.lineWidth = 2;
    ctx.stroke();

    try {
      const im = await loadImage(imgPath);
      ctx.save();
      drawRoundedRect(ctx, x, imgY, cardSize, cardSize, 16);
      ctx.clip();
      ctx.drawImage(im, x, imgY, cardSize, cardSize);
      ctx.restore();
    } catch {
      ctx.fillStyle = '#EFE8D8';
      drawRoundedRect(ctx, x, imgY, cardSize, cardSize, 16);
      ctx.fill();
    }

    ctx.fillStyle = '#232B24';
    ctx.font = '700 32px "Shippori Mincho", serif';
    ctx.fillText(name, x + cardSize / 2, imgY + cardSize + 52);

    ctx.fillStyle = accent;
    ctx.font = 'italic 600 22px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(plateNo, x + cardSize / 2, imgY + cardSize + 88);
  };

  await Promise.all([
    drawPortrait(animalA.imagePath, leftX, animalA.accentColor, animalA.name, animalA.plateNumber),
    drawPortrait(animalB.imagePath, rightX, animalB.accentColor, animalB.name, animalB.plateNumber),
  ]);

  const centerY = imgY + cardSize / 2;
  ctx.beginPath();
  ctx.arc(width / 2, centerY, 44, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFDF8';
  ctx.fill();
  ctx.strokeStyle = '#B58E4C';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = '#B58E4C';
  ctx.font = 'italic 600 42px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('×', width / 2, centerY + 2);

  const scoreY = 746;
  ctx.fillStyle = '#8F7140';
  ctx.font = '600 22px "Zen Kaku Gothic New", sans-serif';
  ctx.fillText('森の共鳴スコア（全9,801通り）', width / 2, scoreY - 46);

  ctx.fillStyle = '#2E4F3E';
  ctx.font = '700 108px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`${score}%`, width / 2, scoreY + 22);

  ctx.fillStyle = '#232B24';
  ctx.font = '700 36px "Shippori Mincho", serif';
  ctx.fillText(`「${pairTitle}」`, width / 2, scoreY + 124);

  const boxX = 110;
  const boxY = scoreY + 178;
  const boxW = width - 220;
  const boxH = 225;
  drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 22);
  ctx.fillStyle = 'rgba(255, 253, 248, 0.9)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(181, 142, 76, 0.35)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.fillStyle = '#3A443B';
  ctx.font = '500 26px "Zen Kaku Gothic New", sans-serif';
  drawWrappedText(ctx, summary, width / 2, boxY + 66, boxW - 84, 46, 4);

  ctx.fillStyle = '#7A6B52';
  ctx.font = '500 22px "Zen Kaku Gothic New", sans-serif';
  ctx.fillText('森の標本室 ANIMA FLORA  ｜  99種のボタニカル動物性格診断', width / 2, height - 96);

  return canvas.toDataURL('image/png');
}
