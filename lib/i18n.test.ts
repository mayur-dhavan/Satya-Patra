import test from 'node:test';
import assert from 'node:assert/strict';
import { coerceUiLanguage, I18N, UI_LANGUAGES } from './i18n.ts';

test('I18N defines identical keys across English, Hindi, and Marathi', () => {
  const enKeys = Object.keys(I18N.en).sort();
  for (const lang of UI_LANGUAGES) {
    const langKeys = Object.keys(I18N[lang]).sort();
    assert.deepEqual(langKeys, enKeys, `Top-level keys mismatch for ${lang}`);
    for (const nested of ['documentTypes', 'languages', 'identifierKinds', 'keyFactKinds', 'signals'] as const) {
      assert.deepEqual(
        Object.keys(I18N[lang][nested]).sort(),
        Object.keys(I18N.en[nested]).sort(),
        `Nested keys mismatch for ${lang}.${nested}`,
      );
    }
  }
});

test('coerceUiLanguage validates supported languages and falls back to en', () => {
  assert.equal(coerceUiLanguage('en'), 'en');
  assert.equal(coerceUiLanguage('hi'), 'hi');
  assert.equal(coerceUiLanguage('mr'), 'mr');
  assert.equal(coerceUiLanguage('fr'), 'en');
  assert.equal(coerceUiLanguage(undefined), 'en');
});
