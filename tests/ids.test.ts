import { describe, expect, it } from 'vitest';
import { decodeUlidTime, isUlid, nanoid, parsePrefixedId, prefixedId, ulid } from '../src/index';

describe('ULID', () => {
  it('has 26 Crockford chars and decodes its timestamp', () => {
    const id = ulid(1700000000000);
    expect(id).toHaveLength(26);
    expect(isUlid(id)).toBe(true);
    expect(decodeUlidTime(id)).toBe(1700000000000);
    expect(isUlid('short')).toBe(false);
  });

  it('sorts lexicographically by time', () => {
    const later = ulid(1700000001000);
    const earlier = ulid(1700000000000);
    expect(later > earlier).toBe(true);
  });
});

describe('nanoid + prefixed ids', () => {
  it('generates requested lengths with url-safe alphabet', () => {
    const id = nanoid(10);
    expect(id).toHaveLength(10);
    expect(/^[A-Za-z0-9_-]+$/.test(id)).toBe(true);
  });

  it('prefixed ids round-trip prefix and body', () => {
    const id = prefixedId('usr');
    expect(id.startsWith('usr_')).toBe(true);
    const parsed = parsePrefixedId(id);
    expect(parsed?.prefix).toBe('usr');
    expect(parsed?.body).toBe(id.slice(4));
    expect(parsePrefixedId('noprefix')).toBeNull();
  });
});
