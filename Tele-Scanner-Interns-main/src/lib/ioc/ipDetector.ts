import type { IOC } from './types';

const IPV4_REGEX =
  /\b(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}\b/g;

function isValidIPv4(ip: string): boolean {
  const parts = ip.split('.').map(Number);

  return (
    parts.length === 4 &&
    parts.every(
      (part) =>
        Number.isInteger(part) &&
        part >= 0 &&
        part <= 255
    )
  );
}

export function detectIPs(text: string): IOC[] {
  const matches = text.match(IPV4_REGEX) ?? [];

  return [...new Set(matches)]
    .filter(isValidIPv4)
    .map((ip) => ({
      type: 'ip' as const,
      value: ip,
      normalizedValue: ip,
      confidence: 1,
    }));
}