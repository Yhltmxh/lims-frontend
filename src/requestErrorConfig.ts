import type { RequestOptions } from '@@/plugin-request/request';
import type { RequestConfig } from '@umijs/max';
import axios, { type AxiosError, type AxiosRequestConfig } from 'axios';
import { LimsApiError, type LimsResponse } from '@/utils/apiResponse';
import {
  clearAuthTokens,
  getAccessToken,
  getRefreshToken,
  setAuthTokens,
} from '@/utils/auth';
import { showError } from '@/utils/feedback';

type RetryableRequestConfig = AxiosRequestConfig & {
  _limsRetry?: boolean;
};

const publicAuthPaths = ['/auth/login', '/auth/public-key'];
let refreshPromise: Promise<string> | undefined;

const getPathname = (url?: string) => {
  if (!url) return '';
  try {
    return new URL(url, window.location.origin).pathname;
  } catch {
    return url;
  }
};

const redirectToLogin = () => {
  if (
    typeof window === 'undefined' ||
    window.location.pathname === '/user/login'
  ) {
    return;
  }
  const redirect = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  window.location.href = `/user/login?redirect=${encodeURIComponent(redirect)}`;
};

const refreshAccessToken = async (config: RetryableRequestConfig) => {
  const accessToken = getAccessToken();
  const refreshToken = getRefreshToken();
  if (!accessToken || !refreshToken) throw new Error('缺少刷新凭证');

  const response = await axios.post<LimsResponse<API.LoginVO>>(
    '/auth/refresh',
    { refreshToken },
    {
      baseURL: config.baseURL,
      headers: { Authorization: `Bearer ${accessToken}` },
    },
  );
  if (response.data.code !== 200 || !response.data.data?.accessToken) {
    throw new Error(response.data.message ?? 'Token 刷新失败');
  }
  setAuthTokens(response.data.data);
  return response.data.data.accessToken;
};

const handleUnauthorized = async (error: AxiosError) => {
  const config = error.config as RetryableRequestConfig | undefined;
  const pathname = getPathname(config?.url);
  if (
    !config ||
    config._limsRetry ||
    pathname === '/auth/refresh' ||
    publicAuthPaths.includes(pathname)
  ) {
    if (!publicAuthPaths.includes(pathname)) {
      clearAuthTokens();
      redirectToLogin();
    }
    return Promise.reject(error);
  }

  config._limsRetry = true;
  try {
    refreshPromise ??= refreshAccessToken(config).finally(() => {
      refreshPromise = undefined;
    });
    const accessToken = await refreshPromise;
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${accessToken}`,
    } as AxiosRequestConfig['headers'];
    return axios.request(config);
  } catch (refreshError) {
    clearAuthTokens();
    redirectToLogin();
    return Promise.reject(refreshError);
  }
};

export const errorConfig: RequestConfig = {
  errorConfig: {
    errorThrower: (res) => {
      const response = res as unknown as LimsResponse<unknown>;
      if (response.code !== undefined && response.code !== 200) {
        throw new LimsApiError(response.code, response.message ?? '请求失败');
      }
    },
    errorHandler: (error: any, opts: any) => {
      if (opts?.skipErrorHandler) throw error;
      if (error instanceof LimsApiError) {
        showError(error.message);
      } else if (error.response) {
        if (error.response.status !== 401) {
          showError(
            error.response.data?.message ??
              `请求失败（${error.response.status}）`,
          );
        }
      } else if (typeof navigator !== 'undefined' && !navigator.onLine) {
        showError('网络不可用，请检查网络连接后重试。');
      } else if (error.request) {
        showError('服务暂时不可用，请稍后重试。');
      } else {
        showError(error.message ?? '请求失败，请重试。');
      }
    },
  },
  requestInterceptors: [
    (config: RequestOptions) => {
      const token = getAccessToken();
      if (token && !publicAuthPaths.includes(getPathname(config.url))) {
        config.headers = {
          ...config.headers,
          Authorization: `Bearer ${token}`,
        } as typeof config.headers;
      }
      return config;
    },
  ],
  responseInterceptors: [[(response) => response, handleUnauthorized as any]],
};
