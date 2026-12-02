import type { IOC } from './types';

const EMAIL_REGEX =
  /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{1,63}\b/gi;

export function detectEmails(text: string): IOC[] {
  const matches = text.match(EMAIL_REGEX) ?? [];

  return [...new Set(matches)].map((email) => ({
    type: 'email' as const,
    value: email,
    normalizedValue: email.toLowerCase(),
    confidence: 1,
  }));
}