import { Type, type Schema } from '@google/genai';

export const XRAY_LANGUAGES = ['marathi', 'hindi', 'english', 'mixed'] as const;
export type XrayLanguage = (typeof XRAY_LANGUAGES)[number];

export const XRAY_DOCUMENT_TYPES = [
  'court_summons_or_notice',
  'police_or_agency_notice',
  'traffic_challan',
  'electricity_bill_or_disconnection',
  'income_tax_notice',
  'municipal_notice',
  'bank_or_kyc_message',
  'courier_or_customs',
  'other',
] as const;
export type XrayDocumentType = (typeof XRAY_DOCUMENT_TYPES)[number];

export const XRAY_IDENTIFIER_KINDS = [
  'cnr',
  'din',
  'challan_number',
  'consumer_number',
  'case_number',
  'fir_number',
  'other',
] as const;
export type XrayIdentifierKind = (typeof XRAY_IDENTIFIER_KINDS)[number];

export const XRAY_KEY_FACT_KINDS = [
  'deadline',
  'amount',
  'legal_section',
  'hearing_date',
  'office',
] as const;
export type XrayKeyFactKind = (typeof XRAY_KEY_FACT_KINDS)[number];

export type Box2D = [number, number, number, number];

export interface XraySignals {
  mentions_digital_arrest_or_video_arrest: boolean;
  demands_payment_to_upi_or_personal_account: boolean;
  personal_mobile_or_free_email_contact: boolean;
  asks_to_install_app_or_share_screen: boolean;
  threatens_immediate_arrest_or_disconnection: boolean;
  asks_for_secrecy: boolean;
}

export interface XrayIdentifier {
  kind: XrayIdentifierKind;
  value: string;
  box_2d: Box2D;
}

export interface XrayKeyFact {
  kind: XrayKeyFactKind;
  text: string;
  text_en: string;
  text_hi: string;
  text_mr: string;
  box_2d: Box2D;
}

export interface XrayRedFlag {
  reason: string;
  reason_en: string;
  reason_hi: string;
  reason_mr: string;
  box_2d: Box2D;
}

export interface XrayResult {
  language: XrayLanguage;
  document_type: XrayDocumentType;
  claimed_sender: string;
  claimed_sender_en: string;
  claimed_sender_hi: string;
  claimed_sender_mr: string;
  one_line_summary: string;
  one_line_summary_en: string;
  one_line_summary_hi: string;
  one_line_summary_mr: string;
  signals: XraySignals;
  identifiers: XrayIdentifier[];
  key_facts: XrayKeyFact[];
  red_flags: XrayRedFlag[];
  readable: boolean;
}

export interface XrayTrace {
  model: string;
  latencyMs: number;
  inputTokens: number;
  outputTokens: number;
}

export interface XrayApiResponse {
  result: XrayResult;
  trace: XrayTrace;
}

export const XRAY_SYSTEM_INSTRUCTION =
  'You examine notices and messages received by people in India. Report only what is visible. Never state that a document is genuine. Box every red flag, key fact and reference number. Read Marathi and Hindi text in Devanagari script.';

const BOX_2D_SCHEMA: Schema = {
  type: Type.ARRAY,
  description: 'Bounding box [ymin, xmin, ymax, xmax] normalised to 0-1000.',
  items: {
    type: Type.INTEGER,
  },
};

export const XRAY_RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    language: {
      type: Type.STRING,
      enum: [...XRAY_LANGUAGES],
      description: 'Primary language visible in the notice or message.',
    },
    document_type: {
      type: Type.STRING,
      enum: [...XRAY_DOCUMENT_TYPES],
      description: 'Category of notice or message.',
    },
    claimed_sender: {
      type: Type.STRING,
      description:
        'Name of the department, court, authority, bank, or sender claimed in the image, written in the detected language of the document (Devanagari for Hindi/Marathi).',
    },
    claimed_sender_en: {
      type: Type.STRING,
      description: 'Claimed sender name in clear, plain English.',
    },
    claimed_sender_hi: {
      type: Type.STRING,
      description: 'Claimed sender name in simple, everyday Hindi (Devanagari script).',
    },
    claimed_sender_mr: {
      type: Type.STRING,
      description: 'Claimed sender name in simple, everyday Marathi (Devanagari script).',
    },
    one_line_summary: {
      type: Type.STRING,
      description:
        'Objective one-line summary of what is visible in the document, written in the detected language of the document (Devanagari for Hindi/Marathi), without stating it is genuine.',
    },
    one_line_summary_en: {
      type: Type.STRING,
      description:
        'Objective one-line summary in clear, plain English without stating the document is genuine.',
    },
    one_line_summary_hi: {
      type: Type.STRING,
      description:
        'Simple, clear one-line Hindi summary (Devanagari) easy for anyone to understand without jargon.',
    },
    one_line_summary_mr: {
      type: Type.STRING,
      description:
        'Simple, clear one-line Marathi summary (Devanagari) easy for anyone to understand without jargon.',
    },
    signals: {
      type: Type.OBJECT,
      properties: {
        mentions_digital_arrest_or_video_arrest: { type: Type.BOOLEAN },
        demands_payment_to_upi_or_personal_account: { type: Type.BOOLEAN },
        personal_mobile_or_free_email_contact: { type: Type.BOOLEAN },
        asks_to_install_app_or_share_screen: { type: Type.BOOLEAN },
        threatens_immediate_arrest_or_disconnection: { type: Type.BOOLEAN },
        asks_for_secrecy: { type: Type.BOOLEAN },
      },
      required: [
        'mentions_digital_arrest_or_video_arrest',
        'demands_payment_to_upi_or_personal_account',
        'personal_mobile_or_free_email_contact',
        'asks_to_install_app_or_share_screen',
        'threatens_immediate_arrest_or_disconnection',
        'asks_for_secrecy',
      ],
    },
    identifiers: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          kind: {
            type: Type.STRING,
            enum: [...XRAY_IDENTIFIER_KINDS],
          },
          value: { type: Type.STRING },
          box_2d: BOX_2D_SCHEMA,
        },
        required: ['kind', 'value', 'box_2d'],
      },
    },
    key_facts: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          kind: {
            type: Type.STRING,
            enum: [...XRAY_KEY_FACT_KINDS],
          },
          text: {
            type: Type.STRING,
            description:
              'Key fact explained in the detected language of the document (Devanagari for Hindi/Marathi).',
          },
          text_en: {
            type: Type.STRING,
            description: 'Key fact explained in clear, plain English.',
          },
          text_hi: {
            type: Type.STRING,
            description: 'Key fact explained in simple, everyday Hindi (Devanagari).',
          },
          text_mr: {
            type: Type.STRING,
            description: 'Key fact explained in simple, everyday Marathi (Devanagari).',
          },
          box_2d: BOX_2D_SCHEMA,
        },
        required: ['kind', 'text', 'text_en', 'text_hi', 'text_mr', 'box_2d'],
      },
    },
    red_flags: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          reason: {
            type: Type.STRING,
            description:
              'Clear explanation of this red flag in the detected language of the document (Devanagari for Hindi/Marathi).',
          },
          reason_en: {
            type: Type.STRING,
            description: 'Clear explanation of this red flag in clear, plain English.',
          },
          reason_hi: {
            type: Type.STRING,
            description:
              'Clear explanation of this red flag in simple, everyday spoken Hindi (Devanagari) for laypeople.',
          },
          reason_mr: {
            type: Type.STRING,
            description:
              'Clear explanation of this red flag in simple, everyday spoken Marathi (Devanagari) for laypeople.',
          },
          box_2d: BOX_2D_SCHEMA,
        },
        required: ['reason', 'reason_en', 'reason_hi', 'reason_mr', 'box_2d'],
      },
    },
    readable: {
      type: Type.BOOLEAN,
      description: 'Whether the text in the image is clear enough to read.',
    },
  },
  required: [
    'language',
    'document_type',
    'claimed_sender',
    'claimed_sender_en',
    'claimed_sender_hi',
    'claimed_sender_mr',
    'one_line_summary',
    'one_line_summary_en',
    'one_line_summary_hi',
    'one_line_summary_mr',
    'signals',
    'identifiers',
    'key_facts',
    'red_flags',
    'readable',
  ],
};
