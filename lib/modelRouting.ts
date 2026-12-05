export const DEFAULT_PRIMARY_MODEL = 'gemini-4-hydrogen';
export const DEFAULT_FALLBACK_MODELS: readonly string[] = ['gemini-3.1-flash-lite'];

export function buildModelCandidates(
  primaryModel?: string,
  fallbackModelsEnv?: string,
): string[] {
  const primary = (primaryModel || '').trim() || DEFAULT_PRIMARY_MODEL;
  const parsedFallbacks =
    fallbackModelsEnv !== undefined
      ? fallbackModelsEnv
          .split(',')
          .map((m) => m.trim())
          .filter(Boolean)
      : [...DEFAULT_FALLBACK_MODELS];

  const seen = new Set<string>();
  const ordered: string[] = [];
  for (const model of [primary, ...parsedFallbacks]) {
    if (!seen.has(model)) {
      seen.add(model);
      ordered.push(model);
    }
  }
  return ordered;
}

export interface ParsedGeminiError {
  statusCode: number;
  message: string;
  retryableWithFallback: boolean;
}

export function extractGeminiErrorInfo(err: unknown): ParsedGeminiError {
  const rawCode =
    typeof (err as { statusCode?: unknown })?.statusCode === 'number'
      ? (err as { statusCode: number }).statusCode
      : typeof (err as { status?: unknown })?.status === 'number'
        ? (err as { status: number }).status
        : 0;

  let rawMessage = err instanceof Error ? err.message : String(err || 'Failed to inspect document.');
  let parsedCode = rawCode;
  let parsedStatusText = '';

  const trimmed = rawMessage.trim();
  if (trimmed.startsWith('{')) {
    try {
      const json = JSON.parse(trimmed) as {
        error?: { code?: number; message?: string; status?: string };
      };
      if (json?.error) {
        if (typeof json.error.code === 'number') {
          parsedCode = json.error.code;
        }
        if (typeof json.error.message === 'string' && json.error.message.trim()) {
          rawMessage = json.error.message.trim();
        }
        if (typeof json.error.status === 'string') {
          parsedStatusText = json.error.status;
        }
      }
    } catch {
      // Keep original message if not JSON
    }
  }

  const upper = `${rawMessage} ${parsedStatusText}`.toUpperCase();

  if (!parsedCode) {
    if (upper.includes('503') || upper.includes('UNAVAILABLE')) parsedCode = 503;
    else if (upper.includes('429') || upper.includes('RESOURCE_EXHAUSTED')) parsedCode = 429;
    else if (upper.includes('404') || upper.includes('NOT_FOUND')) parsedCode = 404;
    else if (upper.includes('403') || upper.includes('PERMISSION_DENIED')) parsedCode = 403;
    else if (upper.includes('401')) parsedCode = 401;
    else if (upper.includes('504') || upper.includes('DEADLINE_EXCEEDED')) parsedCode = 504;
    else if (upper.includes('500') || upper.includes('INTERNAL')) parsedCode = 500;
    else parsedCode = 500;
  }

  const isAuthKeyError =
    upper.includes('API_KEY_INVALID') ||
    upper.includes('API KEY NOT VALID') ||
    upper.includes('GEMINI_API_KEY IS NOT CONFIGURED');

  const retryableWithFallback =
    !isAuthKeyError &&
    (parsedCode === 503 ||
      parsedCode === 429 ||
      parsedCode === 500 ||
      parsedCode === 502 ||
      parsedCode === 504 ||
      parsedCode === 404 ||
      upper.includes('UNAVAILABLE') ||
      upper.includes('HIGH DEMAND') ||
      upper.includes('OVERLOADED') ||
      upper.includes('RESOURCE_EXHAUSTED') ||
      upper.includes('TRY AGAIN LATER'));

  let friendlyMessage = rawMessage;
  if (isAuthKeyError) {
    friendlyMessage = 'Gemini API key is missing or invalid on the server.';
  } else if (parsedCode === 503 || upper.includes('UNAVAILABLE') || upper.includes('HIGH DEMAND')) {
    friendlyMessage =
      'AI models are temporarily busy right now. Please tap Retry in a few seconds.';
  } else if (parsedCode === 429 || upper.includes('RESOURCE_EXHAUSTED')) {
    friendlyMessage =
      'API quota limit reached for the current key/model. Please retry shortly or use a higher-quota key.';
  }

  return {
    statusCode: parsedCode >= 400 && parsedCode < 600 ? parsedCode : 500,
    message: friendlyMessage,
    retryableWithFallback,
  };
}
