// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 分页查询日志 GET /system/logs */
export async function listOperationLogs(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.listOperationLogsParams,
  options?: { [key: string]: any }
) {
  return request<API.ResultCursorPageVOLogVO>("/system/logs", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}
