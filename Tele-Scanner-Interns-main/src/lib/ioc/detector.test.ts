import { describe, expect, it } from 'vitest';
import { detectIPs } from './ipDetector';
import { detectEmails } from './emailDetector';
import { detectIPAndEmail } from './detect';

describe('IP detector', () => {
  it('detects a valid IPv4 address', () => {
    expect(detectIPs('Server: 192.168.1.10')).toEqual([
      {
        type: 'ip',
        value: '192.168.1.10',
        normalizedValue: '192.168.1.10',
        confidence: 1,
      },
    ]);
  });

  it('rejects an invalid IPv4 address', () => {
    expect(detectIPs('Invalid: 999.999.999.999')).toEqual([]);
  });
});

describe('Email detector', () => {
  it('detects and normalizes an email address', () => {
    expect(detectEmails('Contact Admin@Example.com')).toEqual([
      {
        type: 'email',
        value: 'Admin@Example.com',
        normalizedValue: 'admin@example.com',
        confidence: 1,
      },
    ]);
  });

  it('accepts a single-character TLD', () => {
    expect(detectEmails('Contact user@test.c')).toEqual([
      {
        type: 'email',
        value: 'user@test.c',
        normalizedValue: 'user@test.c',
        confidence: 1,
      },
    ]);
  });
});

describe('Combined IOC detector', () => {
  it('detects both IP and email from the same message', () => {
    expect(
      detectIPAndEmail('Server 8.8.8.8 contact Admin@Example.com'),
    ).toEqual([
      {
        type: 'ip',
        value: '8.8.8.8',
        normalizedValue: '8.8.8.8',
        confidence: 1,
      },
      {
        type: 'email',
        value: 'Admin@Example.com',
        normalizedValue: 'admin@example.com',
        confidence: 1,
      },
    ]);
  });
});