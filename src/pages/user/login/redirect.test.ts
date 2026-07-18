import { describe, expect, it } from 'vitest';
import { getSafeRedirectUrl } from './redirect';

describe('getSafeRedirectUrl', () => {
  it('opens the welcome page for a normal login', () => {
    expect(getSafeRedirectUrl(null)).toBe('/welcome');
  });

  it('keeps a same-origin path after an authentication interruption', () => {
    expect(getSafeRedirectUrl('/system/departments?page=2#detail')).toBe(
      '/system/departments?page=2#detail',
    );
  });

  it('rejects protocol-relative external redirects', () => {
    expect(getSafeRedirectUrl('//example.com/system/users')).toBe('/welcome');
  });
});
