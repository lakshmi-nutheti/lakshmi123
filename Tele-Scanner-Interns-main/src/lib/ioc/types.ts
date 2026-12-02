export type IOCType = 'ip' | 'email';

export interface IOC {
  type: IOCType;
  value: string;
  normalizedValue: string;
  confidence: number;
}