import { jsPDF } from 'jspdf';
import type { UiDictionary, UiLanguage } from './i18n.ts';
import type { XrayResult } from './xraySchema.ts';

export interface PdfFindingItem {
  label: string;
  body: string;
  coords: string;
}

export interface PdfSignalItem {
  label: string;
  detected: boolean;
  statusLabel: string;
}

export interface PdfReportModel {
  brandTitle: string;
  reportTitle: string;
  metaLine: string;
  claimedSender: string;
  summary: string;
  annotatedTitle: string;
  legendRed: string;
  legendAmber: string;
  legendGreen: string;
  redFlagsTitle: string;
  redFlagsEmpty: string;
  redFlags: PdfFindingItem[];
  keyFactsTitle: string;
  keyFactsEmpty: string;
  keyFacts: PdfFindingItem[];
  identifiersTitle: string;
  identifiersEmpty: string;
  identifiers: PdfFindingItem[];
  signalsTitle: string;
  signals: PdfSignalItem[];
  qrTitle: string;
  disclaimer: string;
}

const SIGNAL_KEYS = [
  'mentions_digital_arrest_or_video_arrest',
  'demands_payment_to_upi_or_personal_account',
  'personal_mobile_or_free_email_contact',
  'asks_to_install_app_or_share_screen',
  'threatens_immediate_arrest_or_disconnection',
  'asks_for_secrecy',
] as const;

export function pickLocalizedField(
  record: Record<string, unknown> | null | undefined,
  baseKey: string,
  uiLang: UiLanguage,
): string {
  if (!record) return '';
  const suffixKey = `${baseKey}_${uiLang}`;
  const localized = record[suffixKey];
  if (typeof localized === 'string' && localized.trim().length > 0) {
    return localized.trim();
  }
  const base = record[baseKey];
  if (typeof base === 'string' && base.trim().length > 0) {
    return base.trim();
  }
  const enVal = record[`${baseKey}_en`];
  if (typeof enVal === 'string' && enVal.trim().length > 0) {
    return enVal.trim();
  }
  return '';
}

export function buildPdfFilename(result: XrayResult, now: Date = new Date()): string {
  const docSlug = (result.document_type || 'notice')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const yyyy = String(now.getUTCFullYear());
  const mm = String(now.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(now.getUTCDate()).padStart(2, '0');
  return `satya-patra-${docSlug || 'report'}-${yyyy}-${mm}-${dd}.pdf`;
}

export function buildPdfReportModel(
  result: XrayResult,
  uiLang: UiLanguage,
  dict: UiDictionary,
): PdfReportModel {
  const resultRecord = result as unknown as Record<string, unknown>;
  const langLabel = dict.languages[result.language] || result.language;
  const docLabel = dict.documentTypes[result.document_type] || result.document_type;
  const readLabel = result.readable ? dict.readableStatus : dict.unreadableStatus;

  const claimedSender =
    pickLocalizedField(resultRecord, 'claimed_sender', uiLang) || dict.claimedSenderUnknown;
  const summary = pickLocalizedField(resultRecord, 'one_line_summary', uiLang);

  const redFlags: PdfFindingItem[] = (result.red_flags || []).map((rf, idx) => ({
    label: `${dict.flagLabelPrefix} ${idx + 1}`,
    body: pickLocalizedField(rf as unknown as Record<string, unknown>, 'reason', uiLang),
    coords: `[${rf.box_2d.join(', ')}]`,
  }));

  const keyFacts: PdfFindingItem[] = (result.key_facts || []).map((kf) => ({
    label: dict.keyFactKinds[kf.kind] || kf.kind,
    body: pickLocalizedField(kf as unknown as Record<string, unknown>, 'text', uiLang),
    coords: `[${kf.box_2d.join(', ')}]`,
  }));

  const identifiers: PdfFindingItem[] = (result.identifiers || []).map((idItem) => ({
    label: dict.identifierKinds[idItem.kind] || idItem.kind,
    body: idItem.value,
    coords: `[${idItem.box_2d.join(', ')}]`,
  }));

  const signals: PdfSignalItem[] = SIGNAL_KEYS.map((key) => {
    const detected = Boolean(result.signals?.[key]);
    return {
      label: dict.signals[key] || key,
      detected,
      statusLabel: detected ? dict.signalDetected : dict.signalNotDetected,
    };
  });

  return {
    brandTitle: dict.brandTitle,
    reportTitle: dict.introTitle,
    metaLine: `${langLabel}  ·  ${docLabel}  ·  ${readLabel}`,
    claimedSender,
    summary,
    annotatedTitle: dict.annotatedDocumentTitle,
    legendRed: dict.legendRedFlags,
    legendAmber: dict.legendKeyFacts,
    legendGreen: dict.legendIdentifiers,
    redFlagsTitle: `${dict.redFlagsHeading} (${redFlags.length})`,
    redFlagsEmpty: dict.emptyRedFlags,
    redFlags,
    keyFactsTitle: `${dict.keyFactsHeading} (${keyFacts.length})`,
    keyFactsEmpty: dict.emptyKeyFacts,
    keyFacts,
    identifiersTitle: `${dict.identifiersHeading} (${identifiers.length})`,
    identifiersEmpty: dict.emptyIdentifiers,
    identifiers,
    signalsTitle: dict.visibleSignalsHeading,
    signals,
    qrTitle: dict.qrTitle,
    disclaimer: dict.footerDisclaimer,
  };
}

export function wrapCanvasText(
  measureWidth: (text: string) => number,
  text: string,
  maxWidth: number,
): string[] {
  const normalized = (text || '').trim();
  if (!normalized) return [];
  const paragraphs = normalized.split(/\r?\n/);
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      continue;
    }
    let current = '';
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (measureWidth(candidate) <= maxWidth) {
        current = candidate;
      } else {
        if (current) {
          lines.push(current);
          current = '';
        }
        if (measureWidth(word) <= maxWidth) {
          current = word;
        } else {
          // Break unusually long unbroken tokens (such as URLs or long IDs)
          let chunk = '';
          for (const ch of Array.from(word)) {
            const nextChunk = chunk + ch;
            if (measureWidth(nextChunk) > maxWidth && chunk) {
              lines.push(chunk);
              chunk = ch;
            } else {
              chunk = nextChunk;
            }
          }
          current = chunk;
        }
      }
    }
    if (current) {
      lines.push(current);
    }
  }

  return lines;
}

export interface ExportPdfOptions {
  result: XrayResult;
  uiLang: UiLanguage;
  dict: UiDictionary;
  annotatedCanvas?: HTMLCanvasElement | null;
  qrCanvas?: HTMLCanvasElement | null;
  qrLabel?: string;
  qrPayload?: string;
}

const A4_WIDTH_PT = 595.28;
const A4_HEIGHT_PT = 841.89;
const PAGE_SCALE = 2;
const PAGE_W = Math.round(A4_WIDTH_PT * PAGE_SCALE); // 1191 px
const PAGE_H = Math.round(A4_HEIGHT_PT * PAGE_SCALE); // 1684 px
const MARGIN = 68;
const CONTENT_W = PAGE_W - MARGIN * 2;
const FOOTER_Y = PAGE_H - 64;
const MAX_BODY_Y = FOOTER_Y - 26;

const FONT_SANS = '"Plus Jakarta Sans", "Noto Sans Devanagari", system-ui, -apple-system, sans-serif';
const FONT_MONO = '"JetBrains Mono", ui-monospace, monospace';

interface PageSheet {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
}

function createPageSheet(brandTitle: string, isFirstPage: boolean): PageSheet {
  const canvas = document.createElement('canvas');
  canvas.width = PAGE_W;
  canvas.height = PAGE_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize canvas context for PDF export.');
  }

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, PAGE_W, PAGE_H);

  // Top bar
  ctx.fillStyle = '#0F172A';
  ctx.font = `700 ${isFirstPage ? 32 : 22}px ${FONT_SANS}`;
  ctx.textBaseline = 'top';
  ctx.fillText(brandTitle, MARGIN, 48);

  const dateText = new Date().toLocaleDateString();
  ctx.fillStyle = '#64748B';
  ctx.font = `500 18px ${FONT_SANS}`;
  const dateW = ctx.measureText(dateText).width;
  ctx.fillText(dateText, PAGE_W - MARGIN - dateW, isFirstPage ? 56 : 50);

  const ruleY = isFirstPage ? 96 : 84;
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(MARGIN, ruleY);
  ctx.lineTo(PAGE_W - MARGIN, ruleY);
  ctx.stroke();

  return { canvas, ctx };
}

function drawRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill?: string,
  stroke?: string,
): void {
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
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}

export function buildPdfDocument(options: ExportPdfOptions): { doc: jsPDF; filename: string } {
  const { result, uiLang, dict, annotatedCanvas, qrCanvas, qrLabel, qrPayload } = options;
  const model = buildPdfReportModel(result, uiLang, dict);
  const pages: PageSheet[] = [];

  let sheet = createPageSheet(model.brandTitle, true);
  pages.push(sheet);
  let y = 116;

  function ensureSpace(requiredHeight: number): void {
    if (y + requiredHeight > MAX_BODY_Y) {
      sheet = createPageSheet(model.brandTitle, false);
      pages.push(sheet);
      y = 104;
    }
  }

  function drawSectionHeader(title: string, minContentHeight = 90): void {
    ensureSpace(32 + minContentHeight);
    const { ctx } = sheet;
    ctx.fillStyle = '#475569';
    ctx.font = `700 20px ${FONT_SANS}`;
    ctx.textBaseline = 'top';
    ctx.fillText(title.toUpperCase(), MARGIN, y);
    y += 32;
  }

  // Metadata line
  {
    const { ctx } = sheet;
    ctx.fillStyle = '#475569';
    ctx.font = `600 19px ${FONT_SANS}`;
    ctx.textBaseline = 'top';
    const metaLines = wrapCanvasText((t) => ctx.measureText(t).width, model.metaLine, CONTENT_W);
    for (const line of metaLines) {
      ctx.fillText(line, MARGIN, y);
      y += 26;
    }
    y += 8;

    // Claimed sender
    ctx.fillStyle = '#0F172A';
    ctx.font = `700 28px ${FONT_SANS}`;
    const senderLines = wrapCanvasText((t) => ctx.measureText(t).width, model.claimedSender, CONTENT_W);
    for (const line of senderLines) {
      ensureSpace(36);
      sheet.ctx.fillStyle = '#0F172A';
      sheet.ctx.font = `700 28px ${FONT_SANS}`;
      sheet.ctx.fillText(line, MARGIN, y);
      y += 36;
    }
    y += 6;

    // Summary
    if (model.summary) {
      sheet.ctx.font = `400 21px ${FONT_SANS}`;
      const sumLines = wrapCanvasText((t) => sheet.ctx.measureText(t).width, model.summary, CONTENT_W);
      for (const line of sumLines) {
        ensureSpace(28);
        sheet.ctx.fillStyle = '#334155';
        sheet.ctx.font = `400 21px ${FONT_SANS}`;
        sheet.ctx.fillText(line, MARGIN, y);
        y += 29;
      }
    }
    y += 20;
  }

  // Annotated Document image panel
  if (annotatedCanvas && annotatedCanvas.width > 0 && annotatedCanvas.height > 0) {
    const maxImgW = CONTENT_W - 28;
    const maxImgH = 560;
    const scale = Math.min(maxImgW / annotatedCanvas.width, maxImgH / annotatedCanvas.height);
    const drawW = Math.round(annotatedCanvas.width * scale);
    const drawH = Math.round(annotatedCanvas.height * scale);
    const cardH = drawH + 84;

    ensureSpace(cardH);
    const { ctx } = sheet;
    drawRoundRect(ctx, MARGIN, y, CONTENT_W, cardH, 14, '#F8FAFC', '#E2E8F0');

    // Header + Legend
    ctx.fillStyle = '#0F172A';
    ctx.font = `700 20px ${FONT_SANS}`;
    ctx.fillText(model.annotatedTitle, MARGIN + 18, y + 16);

    const legendItems = [
      { color: '#DC2626', label: model.legendRed },
      { color: '#D97706', label: model.legendAmber },
      { color: '#16A34A', label: model.legendGreen },
    ];
    ctx.font = `600 16px ${FONT_SANS}`;
    let lx = MARGIN + CONTENT_W - 18;
    for (let i = legendItems.length - 1; i >= 0; i -= 1) {
      const item = legendItems[i];
      const tw = ctx.measureText(item.label).width;
      lx -= tw;
      ctx.fillStyle = '#475569';
      ctx.fillText(item.label, lx, y + 19);
      lx -= 20;
      ctx.fillStyle = item.color;
      ctx.fillRect(lx, y + 21, 13, 13);
      lx -= 18;
    }

    const imgX = MARGIN + Math.round((CONTENT_W - drawW) / 2);
    const imgY = y + 54;
    ctx.drawImage(annotatedCanvas, imgX, imgY, drawW, drawH);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1;
    ctx.strokeRect(imgX, imgY, drawW, drawH);

    y += cardH + 24;
  }

  function drawFindingSection(
    title: string,
    items: PdfFindingItem[],
    emptyText: string,
    accentHex: string,
    bgHex: string,
  ): void {
    drawSectionHeader(title, items.length > 0 ? 96 : 40);
    if (items.length === 0) {
      ensureSpace(34);
      sheet.ctx.fillStyle = '#64748B';
      sheet.ctx.font = `400 19px ${FONT_SANS}`;
      sheet.ctx.fillText(emptyText, MARGIN, y);
      y += 38;
      return;
    }

    for (const item of items) {
      const innerW = CONTENT_W - 44;
      sheet.ctx.font = `400 20px ${FONT_SANS}`;
      const bodyLines = wrapCanvasText((t) => sheet.ctx.measureText(t).width, item.body, innerW);
      const cardH = Math.max(70, 44 + bodyLines.length * 28 + 14);
      ensureSpace(cardH + 12);

      const { ctx } = sheet;
      drawRoundRect(ctx, MARGIN, y, CONTENT_W, cardH, 10, bgHex, '#E2E8F0');
      // Accent bar
      ctx.fillStyle = accentHex;
      ctx.fillRect(MARGIN, y + 8, 6, cardH - 16);

      // Label & coords
      ctx.fillStyle = accentHex;
      ctx.font = `700 18px ${FONT_SANS}`;
      ctx.fillText(item.label, MARGIN + 22, y + 14);

      ctx.fillStyle = '#64748B';
      ctx.font = `500 16px ${FONT_MONO}`;
      const cw = ctx.measureText(item.coords).width;
      ctx.fillText(item.coords, MARGIN + CONTENT_W - 18 - cw, y + 16);

      // Body
      ctx.fillStyle = '#0F172A';
      ctx.font = `400 20px ${FONT_SANS}`;
      let ly = y + 44;
      for (const line of bodyLines) {
        ctx.fillText(line, MARGIN + 22, ly);
        ly += 28;
      }

      y += cardH + 12;
    }
    y += 12;
  }

  drawFindingSection(model.redFlagsTitle, model.redFlags, model.redFlagsEmpty, '#DC2626', '#FEF2F2');
  drawFindingSection(model.keyFactsTitle, model.keyFacts, model.keyFactsEmpty, '#B45309', '#FFFBEB');
  drawFindingSection(model.identifiersTitle, model.identifiers, model.identifiersEmpty, '#15803D', '#F0FDF4');

  // QR lookup block if identifiers and qrCanvas are present
  if (model.identifiers.length > 0 && qrCanvas && qrCanvas.width > 0 && qrCanvas.height > 0) {
    const qrBoxH = 164;
    ensureSpace(qrBoxH + 18);
    const { ctx } = sheet;
    drawRoundRect(ctx, MARGIN, y, CONTENT_W, qrBoxH, 12, '#F8FAFC', '#E2E8F0');

    const qrSize = 128;
    const qrX = MARGIN + 18;
    const qrY = y + 18;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(qrX - 4, qrY - 4, qrSize + 8, qrSize + 8);
    ctx.drawImage(qrCanvas, qrX, qrY, qrSize, qrSize);

    const textX = qrX + qrSize + 24;
    const textW = CONTENT_W - (qrSize + 60);
    ctx.fillStyle = '#0F172A';
    ctx.font = `700 19px ${FONT_SANS}`;
    ctx.fillText(model.qrTitle, textX, y + 20);

    if (qrLabel) {
      ctx.fillStyle = '#15803D';
      ctx.font = `600 18px ${FONT_SANS}`;
      ctx.fillText(qrLabel, textX, y + 50);
    }

    if (qrPayload) {
      ctx.fillStyle = '#475569';
      ctx.font = `400 15px ${FONT_MONO}`;
      const pLines = wrapCanvasText((t) => ctx.measureText(t).width, qrPayload, textW).slice(0, 3);
      let py = y + 80;
      for (const line of pLines) {
        ctx.fillText(line, textX, py);
        py += 22;
      }
    }

    y += qrBoxH + 20;
  }

  // Visible signals checklist
  drawSectionHeader(model.signalsTitle);
  for (const sig of model.signals) {
    sheet.ctx.font = `400 19px ${FONT_SANS}`;
    const sigLines = wrapCanvasText((t) => sheet.ctx.measureText(t).width, sig.label, CONTENT_W - 190);
    const rowH = Math.max(46, sigLines.length * 26 + 20);
    ensureSpace(rowH + 6);

    const { ctx } = sheet;
    drawRoundRect(ctx, MARGIN, y, CONTENT_W, rowH, 8, '#FFFFFF', '#E2E8F0');

    ctx.fillStyle = '#0F172A';
    ctx.font = `400 19px ${FONT_SANS}`;
    let sy = y + 12;
    for (const line of sigLines) {
      ctx.fillText(line, MARGIN + 16, sy);
      sy += 26;
    }

    const badgeColor = sig.detected ? '#B91C1C' : '#475569';
    const badgeBg = sig.detected ? '#FEE2E2' : '#F1F5F9';
    ctx.font = `700 16px ${FONT_SANS}`;
    const sw = ctx.measureText(sig.statusLabel).width + 22;
    const sx = MARGIN + CONTENT_W - sw - 14;
    const sby = y + Math.round((rowH - 28) / 2);
    drawRoundRect(ctx, sx, sby, sw, 28, 6, badgeBg);
    ctx.fillStyle = badgeColor;
    ctx.fillText(sig.statusLabel, sx + 11, sby + 6);

    y += rowH + 8;
  }

  // Stamp footer on every page
  const totalPages = pages.length;
  for (let i = 0; i < totalPages; i += 1) {
    const { ctx } = pages[i];
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(MARGIN, FOOTER_Y - 12);
    ctx.lineTo(PAGE_W - MARGIN, FOOTER_Y - 12);
    ctx.stroke();

    ctx.fillStyle = '#64748B';
    ctx.font = `400 15px ${FONT_SANS}`;
    ctx.textBaseline = 'top';
    const pageTag = `${i + 1} / ${totalPages}`;
    const ptW = ctx.measureText(pageTag).width;
    ctx.fillText(pageTag, PAGE_W - MARGIN - ptW, FOOTER_Y);

    const discLines = wrapCanvasText(
      (t) => ctx.measureText(t).width,
      model.disclaimer,
      CONTENT_W - ptW - 30,
    ).slice(0, 2);
    let dy = FOOTER_Y;
    for (const dLine of discLines) {
      ctx.fillText(dLine, MARGIN, dy);
      dy += 20;
    }
  }

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
    compress: true,
  });

  pages.forEach((p, idx) => {
    if (idx > 0) {
      doc.addPage('a4', 'portrait');
    }
    const imgData = p.canvas.toDataURL('image/jpeg', 0.92);
    doc.addImage(imgData, 'JPEG', 0, 0, A4_WIDTH_PT, A4_HEIGHT_PT);
  });

  return {
    doc,
    filename: buildPdfFilename(result),
  };
}

export function exportInspectionPdf(options: ExportPdfOptions): string {
  const { doc, filename } = buildPdfDocument(options);
  doc.save(filename);
  return filename;
}
