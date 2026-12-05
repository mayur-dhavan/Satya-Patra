import type { XrayIdentifierKind } from './xraySchema.ts';

export type QrMode = 'lookup' | 'raw';

const KIND_SEARCH_HINT: Record<XrayIdentifierKind, string> = {
  cnr: 'eCourts CNR number',
  din: 'DIN verification',
  challan_number: 'Parivahan eChallan',
  consumer_number: 'electricity consumer number',
  case_number: 'court case number',
  fir_number: 'FIR number',
  other: 'reference number',
};

export function buildReferenceQrPayload(
  kind: XrayIdentifierKind,
  value: string,
  mode: QrMode = 'lookup',
): string {
  const cleanValue = value.trim();
  if (!cleanValue) {
    return '';
  }
  if (mode === 'raw') {
    return cleanValue;
  }
  const hint = KIND_SEARCH_HINT[kind] || 'reference number';
  const query = `${cleanValue} ${hint}`.trim();
  return `https://www.google.com/search?q=${encodeURIComponent(query)}`;
}
