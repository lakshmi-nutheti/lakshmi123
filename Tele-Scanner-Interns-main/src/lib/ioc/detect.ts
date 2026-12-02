import { detectIPs } from './ipDetector';
import { detectEmails } from './emailDetector';

export function detectIPAndEmail(text: string) {
  return [
    ...detectIPs(text),
    ...detectEmails(text),
  ];
}