import test from 'node:test';
import assert from 'node:assert/strict';
import { I18N } from './i18n.ts';
import {
  buildShareWarningText,
  buildSpeechScript,
  computeRiskVerdict,
  getNeverDoRules,
  getOfficialPortals,
} from './guidanceLogic.ts';
import type { XrayResult } from './xraySchema.ts';

function makeResult(overrides: Partial<XrayResult> = {}): XrayResult {
  return {
    language: 'mixed',
    document_type: 'police_or_agency_notice',
    claimed_sender: 'CYBER CRIME CELL',
    claimed_sender_en: 'Cyber Crime Cell',
    claimed_sender_hi: 'साइबर क्राइम सेल',
    claimed_sender_mr: 'सायबर क्राइम सेल',
    one_line_summary: 'Demands digital arrest.',
    one_line_summary_en: 'Demands digital arrest.',
    one_line_summary_hi: 'डिजिटल अरेस्ट की धमकी दी गई है।',
    one_line_summary_mr: 'डिजिटल अटकेची धमकी दिली आहे.',
    signals: {
      mentions_digital_arrest_or_video_arrest: true,
      demands_payment_to_upi_or_personal_account: true,
      personal_mobile_or_free_email_contact: false,
      asks_to_install_app_or_share_screen: false,
      threatens_immediate_arrest_or_disconnection: true,
      asks_for_secrecy: false,
    },
    identifiers: [{ kind: 'fir_number', value: 'FIR-409/2026', box_2d: [100, 100, 140, 300] }],
    key_facts: [],
    red_flags: [
      {
        reason: 'Threatens video arrest.',
        reason_en: 'Threatens video arrest.',
        reason_hi: 'वीडियो कॉल पर गिरफ्तारी की धमकी देता है।',
        reason_mr: 'व्हिडिओ कॉलवर अटकेची धमकी देत आहे.',
        box_2d: [200, 100, 260, 600],
      },
    ],
    readable: true,
    ...overrides,
  };
}

test('computeRiskVerdict classifies high, medium, and low risk levels accurately', () => {
  const high = computeRiskVerdict(makeResult());
  assert.equal(high.level, 'high');
  assert.equal(high.signalCount, 3);

  const medium = computeRiskVerdict(
    makeResult({
      signals: {
        mentions_digital_arrest_or_video_arrest: false,
        demands_payment_to_upi_or_personal_account: false,
        personal_mobile_or_free_email_contact: true,
        asks_to_install_app_or_share_screen: false,
        threatens_immediate_arrest_or_disconnection: false,
        asks_for_secrecy: false,
      },
      red_flags: [],
    }),
  );
  assert.equal(medium.level, 'medium');

  const low = computeRiskVerdict(
    makeResult({
      signals: {
        mentions_digital_arrest_or_video_arrest: false,
        demands_payment_to_upi_or_personal_account: false,
        personal_mobile_or_free_email_contact: false,
        asks_to_install_app_or_share_screen: false,
        threatens_immediate_arrest_or_disconnection: false,
        asks_for_secrecy: false,
      },
      red_flags: [],
    }),
  );
  assert.equal(low.level, 'low');
});

test('getOfficialPortals maps document types and identifiers to official portals', () => {
  const courtPortals = getOfficialPortals(
    makeResult({
      document_type: 'court_summons_or_notice',
      identifiers: [{ kind: 'cnr', value: 'MHPU010012342026', box_2d: [100, 100, 130, 300] }],
    }),
    'en',
  );
  assert.ok(courtPortals.some((p) => p.id === 'ecourts'));
  assert.ok(courtPortals.some((p) => p.id === 'helpline_1930'));

  const powerPortals = getOfficialPortals(
    makeResult({
      document_type: 'electricity_bill_or_disconnection',
      identifiers: [{ kind: 'consumer_number', value: '1234567890', box_2d: [100, 100, 130, 300] }],
    }),
    'mr',
  );
  assert.ok(powerPortals.some((p) => p.id === 'power_1912'));
  assert.match(powerPortals[0].title, /1912/);
});

test('getNeverDoRules returns 3 localized bullets per document category', () => {
  const hiRules = getNeverDoRules(makeResult({ document_type: 'electricity_bill_or_disconnection' }), 'hi');
  assert.equal(hiRules.length, 3);
  assert.ok(/1912|AnyDesk/.test(hiRules.join(' ')));
});

test('buildSpeechScript and buildShareWarningText generate localized text without raw coordinates', () => {
  const result = makeResult();
  const speech = buildSpeechScript(result, 'hi', I18N.hi);
  assert.ok(speech.includes('साइबर क्राइम सेल'));
  assert.ok(!speech.includes('[200, 100'));

  const share = buildShareWarningText(result, 'mr', I18N.mr);
  assert.ok(share.includes('सायबर क्राइम सेल'));
  assert.ok(share.includes('1930'));
});
