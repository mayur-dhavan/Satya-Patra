import test from 'node:test';
import assert from 'node:assert/strict';
import { I18N } from './i18n.ts';
import { buildPdfFilename, buildPdfReportModel, pickLocalizedField, wrapCanvasText } from './pdfReport.ts';
import type { XrayResult } from './xraySchema.ts';

const SAMPLE_RESULT: XrayResult = {
  language: 'mixed',
  document_type: 'police_or_agency_notice',
  claimed_sender: 'CYBER CRIME CELL',
  claimed_sender_en: 'Cyber Crime Cell',
  claimed_sender_hi: 'साइबर क्राइम सेल',
  claimed_sender_mr: 'सायबर क्राइम सेल',
  one_line_summary: 'Notice claims digital arrest and demands UPI payment.',
  one_line_summary_en: 'Notice claims digital arrest and demands UPI payment.',
  one_line_summary_hi: 'नोटिस में डिजिटल अरेस्ट की धमकी देकर UPI से पैसे मांगे गए हैं।',
  one_line_summary_mr: 'नोटिशीत डिजिटल अटक करण्याची धमकी देऊन UPI ने पैसे मागितले आहेत.',
  signals: {
    mentions_digital_arrest_or_video_arrest: true,
    demands_payment_to_upi_or_personal_account: true,
    personal_mobile_or_free_email_contact: false,
    asks_to_install_app_or_share_screen: false,
    threatens_immediate_arrest_or_disconnection: true,
    asks_for_secrecy: true,
  },
  identifiers: [{ kind: 'fir_number', value: 'FIR-409/2026', box_2d: [200, 100, 230, 350] }],
  key_facts: [
    {
      kind: 'amount',
      text: 'Rs. 48,500',
      text_en: 'Rs. 48,500',
      text_hi: '48,500 रुपये',
      text_mr: '४८,५०० रुपये',
      box_2d: [500, 100, 540, 400],
    },
  ],
  red_flags: [
    {
      reason: 'Threatens digital arrest over video call.',
      reason_en: 'Threatens digital arrest over video call.',
      reason_hi: 'वीडियो कॉल पर डिजिटल अरेस्ट की धमकी दे रहा है।',
      reason_mr: 'व्हिडिओ कॉलवर डिजिटल अटकेची धमकी देत आहे.',
      box_2d: [300, 80, 380, 750],
    },
  ],
  readable: true,
};

test('pickLocalizedField resolves uiLang with clean fallbacks', () => {
  const rec = SAMPLE_RESULT as unknown as Record<string, unknown>;
  assert.equal(pickLocalizedField(rec, 'claimed_sender', 'en'), 'Cyber Crime Cell');
  assert.equal(pickLocalizedField(rec, 'claimed_sender', 'hi'), 'साइबर क्राइम सेल');
  assert.equal(pickLocalizedField(rec, 'claimed_sender', 'mr'), 'सायबर क्राइम सेल');
});

test('buildPdfFilename formats deterministic sanitized PDF filename', () => {
  const filename = buildPdfFilename(SAMPLE_RESULT, new Date('2026-11-30T08:00:00Z'));
  assert.equal(filename, 'notice-xray-police_or_agency_notice-2026-11-30.pdf');
});

test('buildPdfReportModel produces localized report sections in English, Hindi, and Marathi', () => {
  const enModel = buildPdfReportModel(SAMPLE_RESULT, 'en', I18N.en);
  assert.equal(enModel.claimedSender, 'Cyber Crime Cell');
  assert.equal(enModel.redFlags.length, 1);
  assert.equal(enModel.redFlags[0].label, 'Flag 1');
  assert.equal(enModel.signals.filter((s) => s.detected).length, 4);

  const hiModel = buildPdfReportModel(SAMPLE_RESULT, 'hi', I18N.hi);
  assert.equal(hiModel.claimedSender, 'साइबर क्राइम सेल');
  assert.equal(hiModel.summary, 'नोटिस में डिजिटल अरेस्ट की धमकी देकर UPI से पैसे मांगे गए हैं।');
  assert.equal(hiModel.redFlags[0].label, 'खतरा 1');
  assert.equal(hiModel.keyFacts[0].body, '48,500 रुपये');

  const mrModel = buildPdfReportModel(SAMPLE_RESULT, 'mr', I18N.mr);
  assert.equal(mrModel.claimedSender, 'सायबर क्राइम सेल');
  assert.equal(mrModel.redFlags[0].label, 'धोका 1');
  assert.equal(mrModel.keyFacts[0].body, '४८,५०० रुपये');
});

test('wrapCanvasText wraps long sentences and unbroken tokens cleanly', () => {
  const measure = (text: string) => text.length * 10;
  const wrapped = wrapCanvasText(measure, 'One two three four five', 90);
  assert.deepEqual(wrapped, ['One two', 'three', 'four five']);

  const brokenToken = wrapCanvasText(measure, 'ABCDEFGHIJKL', 50);
  assert.deepEqual(brokenToken, ['ABCDE', 'FGHIJ', 'KL']);
});
