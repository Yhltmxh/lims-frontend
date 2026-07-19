import { JSEncrypt } from 'jsencrypt';
import {
  getCurrentUser,
  getCurrentUserMenus,
  getRsaPublicKey,
  login,
  logout,
} from '@/services/mcmis-api/auth';
import { clearAuthTokens, setAuthTokens } from '@/utils/auth';
import {
  assertSuccessfulResponse,
  unwrapResponse,
} from '@/utils/apiResponse';

const encryptPassword = (password: string, publicKey: string) => {
  const encryptor = new JSEncrypt();
  encryptor.setPublicKey(publicKey);
  const cipherPwd = encryptor.encrypt(password);
  if (!cipherPwd) throw new Error('密码加密失败');
  return cipherPwd;
};

export const loginWithPassword = async (username: string, password: string) => {
  const keyPair = unwrapResponse(await getRsaPublicKey());
  if (!keyPair.keyId || !keyPair.publicKey) {
    throw new Error('公钥响应不完整');
  }

  const tokens = unwrapResponse(
    await login({
      username,
      keyId: keyPair.keyId,
      cipherPwd: encryptPassword(password, keyPair.publicKey),
    }),
  );
  setAuthTokens(tokens);
  return tokens;
};

export const fetchCurrentUser = async () =>
  unwrapResponse(await getCurrentUser({ skipErrorHandler: true }));

export const fetchCurrentUserMenus = async () =>
  unwrapResponse(await getCurrentUserMenus({ skipErrorHandler: true }));

export const logoutCurrentUser = async () => {
  try {
    assertSuccessfulResponse(await logout({ skipErrorHandler: true }));
  } finally {
    clearAuthTokens();
  }
};
