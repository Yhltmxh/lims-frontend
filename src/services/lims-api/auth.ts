// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 用户登录（dev环境可不传keyId，cipherPwd直接作为明文密码） POST /auth/login */
export async function login(
  body: API.LoginRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultLoginVO>("/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 注销 POST /auth/logout */
export async function logout(options?: { [key: string]: any }) {
  return request<API.ResultVoid>("/auth/logout", {
    method: "POST",
    ...(options || {}),
  });
}

/** 获取当前用户信息 GET /auth/me */
export async function getCurrentUser(options?: { [key: string]: any }) {
  return request<API.ResultUserInfoVO>("/auth/me", {
    method: "GET",
    ...(options || {}),
  });
}

/** 获取当前用户菜单 GET /auth/menus */
export async function getCurrentUserMenus(options?: { [key: string]: any }) {
  return request<API.ResultListMenuRouteVO>("/auth/menus", {
    method: "GET",
    ...(options || {}),
  });
}

/** 获取RSA公钥 GET /auth/public-key */
export async function getRsaPublicKey(options?: { [key: string]: any }) {
  return request<API.ResultRsaKeyPair>("/auth/public-key", {
    method: "GET",
    ...(options || {}),
  });
}

/** 刷新Token POST /auth/refresh */
export async function refreshToken(
  body: API.RefreshRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultLoginVO>("/auth/refresh", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
