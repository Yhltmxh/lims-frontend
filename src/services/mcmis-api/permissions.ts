// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 分页查询权限 GET /system/permissions */
export async function listPermissions(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.listPermissionsParams,
  options?: { [key: string]: any }
) {
  return request<API.ResultPageVOPermissionVO>("/system/permissions", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 新增权限 POST /system/permissions */
export async function createPermission(
  body: API.PermissionCreateDTO,
  options?: { [key: string]: any }
) {
  return request<API.ResultLong>("/system/permissions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 批量删除权限 DELETE /system/permissions */
export async function deletePermissions(
  body: number[],
  options?: { [key: string]: any }
) {
  return request<API.ResultVoid>("/system/permissions", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 获取权限详情 GET /system/permissions/${param0} */
export async function getPermissionById(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getPermissionByIdParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResultPermissionVO>(`/system/permissions/${param0}`, {
    method: "GET",
    params: { ...queryParams },
    ...(options || {}),
  });
}

/** 编辑权限 PUT /system/permissions/${param0} */
export async function updatePermission(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.updatePermissionParams,
  body: API.PermissionUpdateDTO,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResultVoid>(`/system/permissions/${param0}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    params: { ...queryParams },
    data: body,
    ...(options || {}),
  });
}
