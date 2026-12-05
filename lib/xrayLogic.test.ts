import test from 'node:test';
import assert from 'node:assert/strict';
import {
  boxToPixelRect,
  normalizeBox2d,
  normalizeXrayResult,
  validateXrayPayload,
} from './xrayLogic.ts';

test('validateXrayPayload accepts valid base64 and mimeType', () => {
  const validB64 = Buffer.from('hello world').toString('base64');
  const res = validateXrayPayload({ image: validB64, mimeType: 'image/jpeg' });
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.equal(res.data.mimeType, 'image/jpeg');
    assert.equal(res.data.image, validB64);
  }
});

test('validateXrayPayload strips data URL prefix and validates', () => {
  const validB64 = Buffer.from('sample image bytes').toString('base64');
  const res = validateXrayPayload({
    image: `data:image/png;base64,${validB64}`,
    mimeType: 'image/png',
  });
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.equal(res.data.image, validB64);
    assert.equal(res.data.mimeType, 'image/png');
  }
});

test('validateXrayPayload rejects invalid mimeType or empty image', () => {
  const empty = validateXrayPayload({ image: '', mimeType: 'image/jpeg' });
  assert.equal(empty.ok, false);
  if (!empty.ok) assert.equal(empty.status, 400);

  const badMime = validateXrayPayload({
    image: Buffer.from('abc').toString('base64'),
    mimeType: 'application/pdf',
  });
  assert.equal(badMime.ok, false);
  if (!badMime.ok) assert.equal(badMime.status, 400);
});

test('validateXrayPayload accepts text/URL payloads with or without an image', () => {
  const textOnly = validateXrayPayload({
    text: 'Urgent: verify KYC at http://sbi-kyc-update.top/login',
  });
  assert.equal(textOnly.ok, true);
  if (textOnly.ok) {
    assert.equal(textOnly.data.image, undefined);
    assert.equal(textOnly.data.text, 'Urgent: verify KYC at http://sbi-kyc-update.top/login');
  }

  const validB64 = Buffer.from('card image').toString('base64');
  const both = validateXrayPayload({
    image: validB64,
    mimeType: 'image/jpeg',
    text: 'http://fake-challan.apk',
  });
  assert.equal(both.ok, true);
  if (both.ok) {
    assert.equal(both.data.image, validB64);
    assert.equal(both.data.text, 'http://fake-challan.apk');
  }

  const tooLong = validateXrayPayload({ text: 'a'.repeat(20001) });
  assert.equal(tooLong.ok, false);
  if (!tooLong.ok) assert.equal(tooLong.status, 413);
});

test('normalizeBox2d clamps values to 0-1000 and orders inverted coordinates', () => {
  assert.deepEqual(normalizeBox2d([800, 900, 100, 200]), [100, 200, 800, 900]);
  assert.deepEqual(normalizeBox2d([-50, 1200, 500.6, 20.4]), [0, 20, 501, 1000]);
  assert.deepEqual(normalizeBox2d(null), [0, 0, 0, 0]);
});

test('boxToPixelRect converts normalised 0-1000 coords to canvas pixels', () => {
  const rect = boxToPixelRect([100, 250, 500, 750], 1000, 800);
  assert.deepEqual(rect, { x: 250, y: 80, w: 500, h: 320 });
});

test('normalizeXrayResult coerces enums, signals, and nested bounding boxes', () => {
  const normalized = normalizeXrayResult({
    language: 'hindi',
    document_type: 'police_or_agency_notice',
    claimed_sender: 'साइबर क्राइम सेल',
    claimed_sender_en: 'Cyber Crime Cell',
    claimed_sender_hi: 'साइबर क्राइम सेल',
    one_line_summary: 'यह नोटिस वीडियो कॉल पर जांच की मांग कर रहा है।',
    one_line_summary_en: 'Notice demanding video call verification.',
    one_line_summary_hi: 'यह नोटिस वीडियो कॉल पर जांच की मांग कर रहा है।',
    one_line_summary_mr: 'ही नोटीस व्हिडिओ कॉलवर तपासणी करायला सांगत आहे.',
    signals: {
      mentions_digital_arrest_or_video_arrest: true,
      demands_payment_to_upi_or_personal_account: false,
      asks_for_secrecy: true,
    },
    identifiers: [
      { kind: 'fir_number', value: 'FIR-99/2026', box_2d: [120, 40, 160, 300] },
    ],
    key_facts: [
      {
        kind: 'amount',
        text: '45,000 रुपये मांग रहा है',
        text_en: 'Rs. 45,000',
        text_hi: '45,000 रुपये मांग रहा है',
        box_2d: [300, 100, 350, 400],
      },
    ],
    red_flags: [
      {
        reason: 'तुरंत व्हाट्सएप वीडियो कॉल पर आने को कह रहा है',
        reason_en: 'Demands immediate WhatsApp video appearance',
        reason_mr: 'लगेच WhatsApp व्हिडिओ कॉलवर यायला सांगत आहे',
        box_2d: [400, 50, 480, 950],
      },
    ],
    readable: true,
  });

  assert.equal(normalized.language, 'hindi');
  assert.equal(normalized.document_type, 'police_or_agency_notice');
  assert.equal(normalized.claimed_sender, 'साइबर क्राइम सेल');
  assert.equal(normalized.claimed_sender_en, 'Cyber Crime Cell');
  assert.equal(normalized.claimed_sender_hi, 'साइबर क्राइम सेल');
  assert.equal(normalized.claimed_sender_mr, 'साइबर क्राइम सेल');
  assert.equal(normalized.one_line_summary, 'यह नोटिस वीडियो कॉल पर जांच की मांग कर रहा है।');
  assert.equal(normalized.one_line_summary_en, 'Notice demanding video call verification.');
  assert.equal(normalized.one_line_summary_hi, 'यह नोटिस वीडियो कॉल पर जांच की मांग कर रहा है।');
  assert.equal(normalized.one_line_summary_mr, 'ही नोटीस व्हिडिओ कॉलवर तपासणी करायला सांगत आहे.');
  assert.equal(normalized.signals.mentions_digital_arrest_or_video_arrest, true);
  assert.equal(normalized.signals.asks_to_install_app_or_share_screen, false);
  assert.equal(normalized.identifiers.length, 1);
  assert.equal(normalized.key_facts.length, 1);
  assert.equal(normalized.key_facts[0].text, '45,000 रुपये मांग रहा है');
  assert.equal(normalized.key_facts[0].text_en, 'Rs. 45,000');
  assert.equal(normalized.key_facts[0].text_hi, '45,000 रुपये मांग रहा है');
  assert.equal(normalized.key_facts[0].text_mr, '45,000 रुपये मांग रहा है');
  assert.equal(normalized.red_flags.length, 1);
  assert.equal(normalized.red_flags[0].reason, 'तुरंत व्हाट्सएप वीडियो कॉल पर आने को कह रहा है');
  assert.equal(normalized.red_flags[0].reason_en, 'Demands immediate WhatsApp video appearance');
  assert.equal(normalized.red_flags[0].reason_mr, 'लगेच WhatsApp व्हिडिओ कॉलवर यायला सांगत आहे');
  assert.equal(normalized.red_flags[0].reason_hi, 'तुरंत व्हाट्सएप वीडियो कॉल पर आने को कह रहा है');
  assert.equal(normalized.readable, true);
});
