import { describe, expect, it } from 'vitest';
import access from './access';

describe('access', () => {
  const currentUser: API.UserInfoVO = {
    userId: 1,
    username: 'admin',
    roles: ['ROLE_ADMIN'],
    permissions: ['organize:user', 'organize:user:add'],
  };

  it('builds role and permission checks from current user', () => {
    const result = access({ currentUser });

    expect(result.canAdmin).toBe(true);
    expect(result.isAuthenticated).toBe(true);
    expect(result.hasRole('ROLE_ADMIN')).toBe(true);
    expect(result.hasPermission('organize:user:add')).toBe(true);
    expect(result.hasAnyPermission(['missing', 'organize:user'])).toBe(true);
  });

  it('denies checks without a current user', () => {
    const result = access(undefined);

    expect(result.canAdmin).toBe(false);
    expect(result.isAuthenticated).toBe(false);
    expect(result.hasRole('ROLE_ADMIN')).toBe(false);
    expect(result.hasPermission('organize:user')).toBe(false);
  });
});
