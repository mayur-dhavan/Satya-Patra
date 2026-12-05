import test from 'node:test';
import assert from 'node:assert/strict';
import { buildModelCandidates, extractGeminiErrorInfo } from './modelRouting.ts';

test('buildModelCandidates builds deduplicated primary + fallback model list', () => {
  assert.deepEqual(buildModelCandidates(undefined, undefined), [
    'gemini-4-hydrogen',
    'gemini-3.1-flash-lite',
  ]);
  assert.deepEqual(
    buildModelCandidates('gemini-4-hydrogen', 'gemini-3.1-flash-lite, gemini-4-neon, gemini-4-hydrogen'),
    ['gemini-4-hydrogen', 'gemini-3.1-flash-lite', 'gemini-4-neon'],
  );
  assert.deepEqual(buildModelCandidates('gemini-4-neon', ''), ['gemini-4-neon']);
});

test('extractGeminiErrorInfo parses raw JSON 503 errors and marks them fallback-eligible', () => {
  const err = new Error(
    '{"error":{"code":503,"message":"This model is currently experiencing high demand. Spikes in demand are usually temporary.","status":"UNAVAILABLE"}}',
  );
  const info = extractGeminiErrorInfo(err);
  assert.equal(info.statusCode, 503);
  assert.equal(info.retryableWithFallback, true);
  assert.ok(!info.message.startsWith('{'));
});

test('extractGeminiErrorInfo does not retry invalid API key errors', () => {
  const err = Object.assign(new Error('API_KEY_INVALID: API key not valid.'), { status: 400 });
  const info = extractGeminiErrorInfo(err);
  assert.equal(info.statusCode, 400);
  assert.equal(info.retryableWithFallback, false);
});
