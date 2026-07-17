// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 分页查询部门 GET /system/depts */
export async function listDepartments(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.listDepartmentsParams,
  options?: { [key: string]: any }
) {
  return request<API.ResultPageVODeptVO>("/system/depts", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 新增部门 POST /system/depts */
export async function createDepartment(
  body: API.DeptCreateDTO,
  options?: { [key: string]: any }
) {
  return request<API.ResultLong>("/system/depts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 批量删除部门 DELETE /system/depts */
export async function deleteDepartments(
  body: number[],
  options?: { [key: string]: any }
) {
  return request<API.ResultVoid>("/system/depts", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 获取部门详情 GET /system/depts/${param0} */
export async function getDepartmentById(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getDepartmentByIdParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResultDeptVO>(`/system/depts/${param0}`, {
    method: "GET",
    params: { ...queryParams },
    ...(options || {}),
  });
}

/** 编辑部门 PUT /system/depts/${param0} */
export async function updateDepartment(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.updateDepartmentParams,
  body: API.DeptUpdateDTO,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResultVoid>(`/system/depts/${param0}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    params: { ...queryParams },
    data: body,
    ...(options || {}),
  });
}

/** 获取部门树 GET /system/depts/tree */
export async function getDepartmentTree(options?: { [key: string]: any }) {
  return request<API.ResultListDeptVO>("/system/depts/tree", {
    method: "GET",
    ...(options || {}),
  });
}
