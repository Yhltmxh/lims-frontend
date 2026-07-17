const ACCESS_TOKEN_KEY = 'lims.accessToken';
const REFRESH_TOKEN_KEY = 'lims.refreshToken';

const getStorage = (): Storage | undefined => {
  if (typeof window === 'undefined') return undefined;
  return window.localStorage;
};

export const getAccessToken = () =>
  getStorage()?.getItem(ACCESS_TOKEN_KEY) ?? undefined;

export const getRefreshToken = () =>
  getStorage()?.getItem(REFRESH_TOKEN_KEY) ?? undefined;

export const setAuthTokens = (tokens: API.LoginVO) => {
  if (!tokens.accessToken || !tokens.refreshToken) {
    throw new Error('登录响应缺少 Token');
  }
  const storage = getStorage();
  storage?.setItem(ACCESS_TOKEN_KEY, tokens.accessToken);
  storage?.setItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
};

export const clearAuthTokens = () => {
  const storage = getStorage();
  storage?.removeItem(ACCESS_TOKEN_KEY);
  storage?.removeItem(REFRESH_TOKEN_KEY);
};

export const hasAuthTokens = () =>
  Boolean(getAccessToken() && getRefreshToken());
