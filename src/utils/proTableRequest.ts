import type { ProTableProps } from '@ant-design/pro-components';
import { type LimsResponse, unwrapResponse } from './apiResponse';

type Params = Record<string, unknown>;

export type PagePayload<T> = {
  records?: T[];
  total?: number;
};

export type CursorPagePayload<T> = {
  records?: T[];
  nextCursor?: number;
  hasMore?: boolean;
};

export const createPageRequest = <T, P extends Params>(
  fetcher: (
    params: P & { pageNum: number; pageSize: number },
  ) => Promise<LimsResponse<PagePayload<T>>>,
): NonNullable<ProTableProps<T, P>['request']> => {
  return async (params) => {
    const { current = 1, pageSize = 20, ...query } = params;
    const page = unwrapResponse(
      await fetcher({
        ...(query as P),
        pageNum: current,
        pageSize,
      }),
    );
    return {
      data: page.records ?? [],
      total: page.total ?? 0,
      success: true,
    };
  };
};

export const createCursorRequest = <T, P extends Params>(
  fetcher: (
    params: P & { lastId?: number; pageSize: number },
  ) => Promise<LimsResponse<CursorPagePayload<T>>>,
): NonNullable<ProTableProps<T, P>['request']> => {
  let queryKey = '';
  const pages = new Map<number, CursorPagePayload<T>>();
  const cursors = new Map<number, number | undefined>([[1, undefined]]);

  const reset = (nextQueryKey: string) => {
    queryKey = nextQueryKey;
    pages.clear();
    cursors.clear();
    cursors.set(1, undefined);
  };

  return async (params) => {
    const { current = 1, pageSize = 20, ...query } = params;
    const nextQueryKey = JSON.stringify({ query, pageSize });
    if (nextQueryKey !== queryKey) reset(nextQueryKey);

    for (let pageNumber = 1; pageNumber <= current; pageNumber += 1) {
      if (pages.has(pageNumber)) continue;
      if (!cursors.has(pageNumber)) break;

      const page = unwrapResponse(
        await fetcher({
          ...(query as P),
          lastId: cursors.get(pageNumber),
          pageSize,
        }),
      );
      pages.set(pageNumber, page);
      if (page.hasMore && page.nextCursor !== undefined) {
        cursors.set(pageNumber + 1, page.nextCursor);
      }
    }

    const page = pages.get(current) ?? { records: [], hasMore: false };
    const records = page.records ?? [];
    const knownCount = (current - 1) * pageSize + records.length;
    return {
      data: records,
      total: page.hasMore ? current * pageSize + 1 : knownCount,
      success: true,
    };
  };
};
