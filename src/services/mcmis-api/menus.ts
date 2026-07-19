// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 分页查询菜单 GET /system/menus */
export async function listMenus(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.listMenusParams,
  options?: { [key: string]: any }
) {
  return request<API.ResultPageVOMenuVO>("/system/menus", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 新增菜单 POST /system/menus */
export async function createMenu(
  body: API.MenuCreateDTO,
  options?: { [key: string]: any }
) {
  return request<API.ResultLong>("/system/menus", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 批量删除菜单 DELETE /system/menus */
export async function deleteMenus(
  body: number[],
  options?: { [key: string]: any }
) {
  return request<API.ResultVoid>("/system/menus", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 获取菜单详情 GET /system/menus/${param0} */
export async function getMenuById(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getMenuByIdParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResultMenuVO>(`/system/menus/${param0}`, {
    method: "GET",
    params: { ...queryParams },
    ...(options || {}),
  });
}

/** 编辑菜单 PUT /system/menus/${param0} */
export async function updateMenu(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.updateMenuParams,
  body: API.MenuUpdateDTO,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResultVoid>(`/system/menus/${param0}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    params: { ...queryParams },
    data: body,
    ...(options || {}),
  });
}

/** 查询菜单可绑定权限 GET /system/menus/permission-options */
export async function listMenuPermissionOptions(options?: {
  [key: string]: any;
}) {
  return request<API.ResultListMenuPermissionOptionVO>(
    "/system/menus/permission-options",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** 获取菜单树 GET /system/menus/tree */
export async function getMenuTree(options?: { [key: string]: any }) {
  return request<API.ResultListMenuVO>("/system/menus/tree", {
    method: "GET",
    ...(options || {}),
  });
}
