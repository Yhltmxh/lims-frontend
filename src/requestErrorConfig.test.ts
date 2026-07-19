import { beforeEach, describe, expect, it, vi } from 'vitest';
import { clearAuthTokens, setAuthTokens } from '@/utils/auth';
import { showError } from '@/utils/feedback';
import { errorConfig } from './requestErrorConfig';

vi.mock('@/utils/feedback', () => ({
  showError: vi.fn(),
}));

describe('requestErrorConfig', () => {
  const errorThrower = errorConfig.errorConfig?.errorThrower;
  const errorHandler = errorConfig.errorConfig?.errorHandler;
  const requestInterceptor = errorConfig.requestInterceptors?.[0] as (
    config: Record<string, any>,
  ) => Record<string, any>;

  beforeEach(() => {
    vi.clearAllMocks();
    clearAuthTokens();
  });

  it('throws for a non-200 MCMIS response', () => {
    expect(() => errorThrower?.({ code: 409, message: '数据冲突' })).toThrow(
      '数据冲突',
    );
  });

  it('accepts a successful MCMIS response', () => {
    expect(() => errorThrower?.({ code: 200, data: {} })).not.toThrow();
  });

  it('attaches the access token to protected requests', () => {
    setAuthTokens({ accessToken: 'access', refreshToken: 'refresh' });
    const result = requestInterceptor({ url: '/system/users', headers: {} });

    expect(result.headers.Authorization).toBe('Bearer access');
  });

  it('does not attach a token to login', () => {
    setAuthTokens({ accessToken: 'access', refreshToken: 'refresh' });
    const result = requestInterceptor({ url: '/auth/login', headers: {} });

    expect(result.headers.Authorization).toBeUndefined();
  });

  it('uses the backend message for HTTP errors', () => {
    errorHandler?.(
      { response: { status: 403, data: { message: '无访问权限' } } } as any,
      {},
    );

    expect(showError).toHaveBeenCalledWith('无访问权限');
  });

  it('rethrows when skipErrorHandler is enabled', () => {
    const error = new Error('expected');
    expect(() => errorHandler?.(error, { skipErrorHandler: true })).toThrow(
      'expected',
    );
  });
});
