import {
  type Box2D,
  XRAY_DOCUMENT_TYPES,
  type XrayDocumentType,
  XRAY_IDENTIFIER_KINDS,
  type XrayIdentifierKind,
  XRAY_KEY_FACT_KINDS,
  type XrayKeyFactKind,
  XRAY_LANGUAGES,
  type XrayLanguage,
  type XrayResult,
} from './xraySchema.ts';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
]);

const MAX_DECODED_BYTES = 15 * 1024 * 1024;
const MAX_TEXT_CHARS = 20000;
const BASE64_REGEX = /^[A-Za-z0-9+/]+={0,2}$/;

export type PayloadValidationResult =
  | { ok: true; data: { image?: string; mimeType?: string; text?: string } }
  | { ok: false; status: number; error: string };

export function validateXrayPayload(body: unknown): PayloadValidationResult {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, status: 400, error: 'Request body must be a JSON object.' };
  }

  const record = body as Record<string, unknown>;
  const rawImage = record.image;
  const rawMimeType = record.mimeType;
  const rawText = record.text;

  const hasImage = typeof rawImage === 'string' && rawImage.trim().length > 0;
  const text = typeof rawText === 'string' ? rawText.trim() : '';
  const hasText = text.length > 0;

  if (text.length > MAX_TEXT_CHARS) {
    return {
      ok: false,
      status: 413,
      error: `Text input exceeds the ${MAX_TEXT_CHARS} character limit.`,
    };
  }

  if (!hasImage && !hasText) {
    return {
      ok: false,
      status: 400,
      error: 'Provide an image or a suspicious message / URL to inspect.',
    };
  }

  if (!hasImage) {
    return {
      ok: true,
      data: { text },
    };
  }

  let mimeType = typeof rawMimeType === 'string' ? rawMimeType.trim().toLowerCase() : '';
  let base64Data = (rawImage as string).trim();

  const dataUrlMatch = base64Data.match(/^data:([^;]+);base64,(.+)$/i);
  if (dataUrlMatch) {
    if (!mimeType) {
      mimeType = dataUrlMatch[1].toLowerCase();
    }
    base64Data = dataUrlMatch[2];
  }

  base64Data = base64Data.replace(/\s+/g, '');

  if (!ALLOWED_MIME_TYPES.has(mimeType)) {
    return {
      ok: false,
      status: 400,
      error: 'Unsupported or missing "mimeType". Allowed: image/jpeg, image/png, image/webp, image/gif.',
    };
  }

  if (base64Data.length === 0 || base64Data.length % 4 !== 0 || !BASE64_REGEX.test(base64Data)) {
    return { ok: false, status: 400, error: 'Invalid base64 image encoding.' };
  }

  const estimatedBytes = Math.floor((base64Data.length * 3) / 4);
  if (estimatedBytes > MAX_DECODED_BYTES) {
    return { ok: false, status: 413, error: 'Image exceeds the 15 MB limit.' };
  }

  return {
    ok: true,
    data: {
      image: base64Data,
      mimeType,
      ...(hasText ? { text } : {}),
    },
  };
}

function clampCoord(value: unknown): number {
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num)) {
    return 0;
  }
  return Math.max(0, Math.min(1000, Math.round(num)));
}

export function normalizeBox2d(raw: unknown): Box2D {
  if (!Array.isArray(raw) || raw.length < 4) {
    return [0, 0, 0, 0];
  }
  const y0 = clampCoord(raw[0]);
  const x0 = clampCoord(raw[1]);
  const y1 = clampCoord(raw[2]);
  const x1 = clampCoord(raw[3]);

  const ymin = Math.min(y0, y1);
  const ymax = Math.max(y0, y1);
  const xmin = Math.min(x0, x1);
  const xmax = Math.max(x0, x1);

  return [ymin, xmin, ymax, xmax];
}

function coerceEnum<T extends string>(
  value: unknown,
  allowed: readonly T[],
  fallback: T,
): T {
  if (typeof value === 'string' && (allowed as readonly string[]).includes(value)) {
    return value as T;
  }
  return fallback;
}

function coerceString(value: unknown, fallback = ''): string {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : fallback;
}

function coerceBool(value: unknown): boolean {
  return value === true;
}

export function normalizeXrayResult(raw: unknown): XrayResult {
  const obj = raw && typeof raw === 'object' && !Array.isArray(raw)
    ? (raw as Record<string, unknown>)
    : {};

  const rawSignals =
    obj.signals && typeof obj.signals === 'object' && !Array.isArray(obj.signals)
      ? (obj.signals as Record<string, unknown>)
      : {};

  const rawIdentifiers = Array.isArray(obj.identifiers) ? obj.identifiers : [];
  const rawKeyFacts = Array.isArray(obj.key_facts) ? obj.key_facts : [];
  const rawRedFlags = Array.isArray(obj.red_flags) ? obj.red_flags : [];

  const claimedSenderRaw = coerceString(obj.claimed_sender);
  const claimedSenderEn = coerceString(obj.claimed_sender_en, claimedSenderRaw || 'Unknown sender');
  const claimedSender = claimedSenderRaw || claimedSenderEn;

  const summaryRaw = coerceString(obj.one_line_summary);
  const summaryEn = coerceString(obj.one_line_summary_en, summaryRaw || 'No summary available.');
  const summary = summaryRaw || summaryEn;

  return {
    language: coerceEnum<XrayLanguage>(obj.language, XRAY_LANGUAGES, 'mixed'),
    document_type: coerceEnum<XrayDocumentType>(obj.document_type, XRAY_DOCUMENT_TYPES, 'other'),
    claimed_sender: claimedSender,
    claimed_sender_en: claimedSenderEn,
    claimed_sender_hi: coerceString(obj.claimed_sender_hi, claimedSender),
    claimed_sender_mr: coerceString(obj.claimed_sender_mr, claimedSender),
    one_line_summary: summary,
    one_line_summary_en: summaryEn,
    one_line_summary_hi: coerceString(obj.one_line_summary_hi, summary),
    one_line_summary_mr: coerceString(obj.one_line_summary_mr, summary),
    signals: {
      mentions_digital_arrest_or_video_arrest: coerceBool(
        rawSignals.mentions_digital_arrest_or_video_arrest,
      ),
      demands_payment_to_upi_or_personal_account: coerceBool(
        rawSignals.demands_payment_to_upi_or_personal_account,
      ),
      personal_mobile_or_free_email_contact: coerceBool(
        rawSignals.personal_mobile_or_free_email_contact,
      ),
      asks_to_install_app_or_share_screen: coerceBool(
        rawSignals.asks_to_install_app_or_share_screen,
      ),
      threatens_immediate_arrest_or_disconnection: coerceBool(
        rawSignals.threatens_immediate_arrest_or_disconnection,
      ),
      asks_for_secrecy: coerceBool(rawSignals.asks_for_secrecy),
    },
    identifiers: rawIdentifiers
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
      .map((item) => ({
        kind: coerceEnum<XrayIdentifierKind>(item.kind, XRAY_IDENTIFIER_KINDS, 'other'),
        value: coerceString(item.value),
        box_2d: normalizeBox2d(item.box_2d),
      }))
      .filter((item) => item.value.length > 0),
    key_facts: rawKeyFacts
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
      .map((item) => {
        const textRaw = coerceString(item.text);
        const textEn = coerceString(item.text_en, textRaw);
        const text = textRaw || textEn;
        return {
          kind: coerceEnum<XrayKeyFactKind>(item.kind, XRAY_KEY_FACT_KINDS, 'office'),
          text,
          text_en: textEn,
          text_hi: coerceString(item.text_hi, text),
          text_mr: coerceString(item.text_mr, text),
          box_2d: normalizeBox2d(item.box_2d),
        };
      })
      .filter((item) => item.text.length > 0),
    red_flags: rawRedFlags
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
      .map((item) => {
        const reasonRaw = coerceString(item.reason);
        const reasonEn = coerceString(item.reason_en, reasonRaw);
        const reason = reasonRaw || reasonEn;
        return {
          reason,
          reason_en: reasonEn,
          reason_hi: coerceString(item.reason_hi, reason),
          reason_mr: coerceString(item.reason_mr, reason),
          box_2d: normalizeBox2d(item.box_2d),
        };
      })
      .filter((item) => item.reason.length > 0),
    readable: obj.readable === undefined ? true : Boolean(obj.readable),
  };
}

export function boxToPixelRect(
  box: Box2D,
  width: number,
  height: number,
): { x: number; y: number; w: number; h: number } {
  const [ymin, xmin, ymax, xmax] = normalizeBox2d(box);
  const x = (xmin / 1000) * width;
  const y = (ymin / 1000) * height;
  const w = Math.max(0, ((xmax - xmin) / 1000) * width);
  const h = Math.max(0, ((ymax - ymin) / 1000) * height);
  return { x, y, w, h };
}
