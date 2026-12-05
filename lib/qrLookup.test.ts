import test from 'node:test';
import assert from 'node:assert/strict';
import { buildReferenceQrPayload } from './qrLookup.ts';

test('buildReferenceQrPayload builds search URL in lookup mode', () => {
  const url = buildReferenceQrPayload('fir_number', 'FIR-409/2026', 'lookup');
  assert.equal(
    url,
    'https://www.google.com/search?q=FIR-409%2F2026%20FIR%20number',
  );
});

test('buildReferenceQrPayload returns trimmed value in raw mode', () => {
  const raw = buildReferenceQrPayload('din', '  2026112988412  ', 'raw');
  assert.equal(raw, '2026112988412');
});

test('buildReferenceQrPayload returns empty string when value is blank', () => {
  assert.equal(buildReferenceQrPayload('other', '   ', 'lookup'), '');
});
