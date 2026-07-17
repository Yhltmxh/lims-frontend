export type LimsResponse<T> = {
  code?: number;
  message?: string;
  data?: T;
};

export class LimsApiError extends Error {
  code: number;

  constructor(code: number, message: string) {
    super(message);
    this.name = 'LimsApiError';
    this.code = code;
  }
}

export const assertSuccessfulResponse = <T>(response: LimsResponse<T>) => {
  if (response.code !== 200) {
    throw new LimsApiError(
      response.code ?? 500,
      response.message ?? '请求失败',
    );
  }
  return response;
};

export const unwrapResponse = <T>(response: LimsResponse<T>): T => {
  assertSuccessfulResponse(response);
  if (response.data === undefined || response.data === null) {
    throw new LimsApiError(500, '接口响应缺少 data');
  }
  return response.data;
};
