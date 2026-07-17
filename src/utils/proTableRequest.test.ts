import { describe, expect, it, vi } from 'vitest';
import { createCursorRequest, createPageRequest } from './proTableRequest';

describe('ProTable request adapters', () => {
  it('maps ProTable pagination to the backend page contract', async () => {
    const fetcher = vi.fn().mockResolvedValue({
      code: 200,
      data: { records: [{ id: 1 }], total: 12 },
    });
    const request = createPageRequest<{ id: number }, { username?: string }>(
      fetcher,
    );

    const result = await request(
      { current: 2, pageSize: 5, username: 'admin' },
      {},
      {},
    );

    expect(fetcher).toHaveBeenCalledWith({
      pageNum: 2,
      pageSize: 5,
      username: 'admin',
    });
    expect(result).toEqual({ data: [{ id: 1 }], total: 12, success: true });
  });

  it('uses the previous cursor when loading the next log page', async () => {
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce({
        code: 200,
        data: { records: [{ id: 9 }], nextCursor: 9, hasMore: true },
      })
      .mockResolvedValueOnce({
        code: 200,
        data: { records: [{ id: 8 }], hasMore: false },
      });
    const request = createCursorRequest<{ id: number }, { module?: string }>(
      fetcher,
    );

    await request({ current: 1, pageSize: 1, module: '用户' }, {}, {});
    const second = await request(
      { current: 2, pageSize: 1, module: '用户' },
      {},
      {},
    );

    expect(fetcher).toHaveBeenLastCalledWith({
      lastId: 9,
      pageSize: 1,
      module: '用户',
    });
    expect(second).toEqual({ data: [{ id: 8 }], total: 2, success: true });
  });
});
