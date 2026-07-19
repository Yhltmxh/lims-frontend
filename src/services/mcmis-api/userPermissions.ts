// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 强制用户全部会话下线 POST /system/users/${param0}/force-logout */
export async function forceLogoutUser(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.forceLogoutUserParams,
  body: API.ForceLogoutDTO,
  options?: { [key: string]: any }
) {
  const { userId: param0, ...queryParams } = params;
  return request<API.ResultVoid>(`/system/users/${param0}/force-logout`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    params: { ...queryParams },
    data: body,
    ...(options || {}),
  });
}

/** 查询用户直接授权 GET /system/users/${param0}/permission-grants */
export async function listUserPermissionGrants(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.listUserPermissionGrantsParams,
  options?: { [key: string]: any }
) {
  const { userId: param0, ...queryParams } = params;
  return request<API.ResultListUserPermissionVO>(
    `/system/users/${param0}/permission-grants`,
    {
      method: "GET",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** 新增用户直接授权 POST /system/users/${param0}/permission-grants */
export async function createUserPermissionGrant(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.createUserPermissionGrantParams,
  body: API.UserPermissionCreateDTO,
  options?: { [key: string]: any }
) {
  const { userId: param0, ...queryParams } = params;
  return request<API.ResultLong>(`/system/users/${param0}/permission-grants`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    params: { ...queryParams },
    data: body,
    ...(options || {}),
  });
}

/** 编辑用户直接授权 PUT /system/users/${param0}/permission-grants/${param1} */
export async function updateUserPermissionGrant(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.updateUserPermissionGrantParams,
  body: API.UserPermissionUpdateDTO,
  options?: { [key: string]: any }
) {
  const { userId: param0, grantId: param1, ...queryParams } = params;
  return request<API.ResultVoid>(
    `/system/users/${param0}/permission-grants/${param1}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      params: { ...queryParams },
      data: body,
      ...(options || {}),
    }
  );
}

/** 撤销用户直接授权 DELETE /system/users/${param0}/permission-grants/${param1} */
export async function revokeUserPermissionGrant(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.revokeUserPermissionGrantParams,
  body: API.UserPermissionRevokeDTO,
  options?: { [key: string]: any }
) {
  const { userId: param0, grantId: param1, ...queryParams } = params;
  return request<API.ResultVoid>(
    `/system/users/${param0}/permission-grants/${param1}`,
    {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      params: { ...queryParams },
      data: body,
      ...(options || {}),
    }
  );
}

/** 查询用户权限审计 GET /system/users/${param0}/permission-grants/audit */
export async function listUserPermissionAudits(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.listUserPermissionAuditsParams,
  options?: { [key: string]: any }
) {
  const { userId: param0, ...queryParams } = params;
  return request<API.ResultListUserPermissionAuditVO>(
    `/system/users/${param0}/permission-grants/audit`,
    {
      method: "GET",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** 查询用户最终有效权限 GET /system/users/${param0}/permissions/effective */
export async function getUserEffectivePermissions(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getUserEffectivePermissionsParams,
  options?: { [key: string]: any }
) {
  const { userId: param0, ...queryParams } = params;
  return request<API.ResultEffectivePermissionVO>(
    `/system/users/${param0}/permissions/effective`,
    {
      method: "GET",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** 查询直接授权可选权限 GET /system/users/permission-options */
export async function listUserPermissionOptions(options?: {
  [key: string]: any;
}) {
  return request<API.ResultListPermissionOptionVO>(
    "/system/users/permission-options",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}
