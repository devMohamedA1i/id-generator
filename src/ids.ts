import { randomBytes } from 'node:crypto';

const CROCKFORD = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const NANOID_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';

export function encodeTime26(nowMs: number): string {
  let value = nowMs;
  let out = '';
  for (let i = 0; i < 10; i += 1) {
    out = CROCKFORD[value % 32] + out;
    value = Math.floor(value / 32);
  }
  return out;
}

export function ulid(nowMs: number = Date.now(), randomPart?: string): string {
  const timePart = encodeTime26(nowMs);
  let rand = randomPart;
  if (!rand) {
    const bytes = randomBytes(16);
    rand = Array.from(bytes).map((b) => CROCKFORD[b % 32]).join('');
  }
  return (timePart + rand).slice(0, 26);
}

export function isUlid(value: string): boolean {
  return /^[0-9A-HJKMNP-TV-Z]{26}$/.test(value);
}

export function decodeUlidTime(value: string): number {
  let time = 0;
  for (const ch of value.slice(0, 10)) {
    time = time * 32 + CROCKFORD.indexOf(ch);
  }
  return time;
}

export function nanoid(size = 21, randomBytesFn: (n: number) => Uint8Array = randomBytes): string {
  const bytes = randomBytesFn(size);
  let out = '';
  for (let i = 0; i < size; i += 1) {
    out += NANOID_ALPHABET[bytes[i] % 64];
  }
  return out;
}

export interface PrefixedIdOptions {
  alphabet?: string;
  length?: number;
}

export function prefixedId(prefix: string, options: PrefixedIdOptions = {}): string {
  const alphabet = options.alphabet ?? '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const length = options.length ?? 24;
  const bytes = randomBytes(length);
  let body = '';
  for (let i = 0; i < length; i += 1) body += alphabet[bytes[i] % alphabet.length];
  return `${prefix.replace(/_$/, '')}_${body}`;
}

export function parsePrefixedId(id: string): { prefix: string; body: string } | null {
  const idx = id.indexOf('_');
  if (idx <= 0) return null;
  return { prefix: id.slice(0, idx), body: id.slice(idx + 1) };
}
