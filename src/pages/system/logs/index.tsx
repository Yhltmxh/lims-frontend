import type { ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import dayjs from 'dayjs';
import { listOperationLogs } from '@/services/mcmis-api/operationLogs';
import { createCursorRequest } from '@/utils/proTableRequest';

const columns: ProColumns<API.LogVO>[] = [
  { title: '用户', dataIndex: 'username' },
  { title: '模块', dataIndex: 'module' },
  { title: '操作', dataIndex: 'action' },
  { title: '方法', dataIndex: 'method', search: false, ellipsis: true },
  { title: 'IP', dataIndex: 'ip', search: false },
  { title: '耗时(ms)', dataIndex: 'duration', search: false },
  {
    title: '状态',
    dataIndex: 'status',
    search: false,
    valueEnum: {
      0: { text: '失败', status: 'Error' },
      1: { text: '成功', status: 'Success' },
    },
  },
  {
    title: '时间',
    dataIndex: 'createTime',
    valueType: 'dateTime',
    search: false,
  },
  {
    title: '时间范围',
    dataIndex: 'createdAtRange',
    valueType: 'dateTimeRange',
    hideInTable: true,
  },
];

const cursorRequest = createCursorRequest<API.LogVO, Record<string, unknown>>(
  (params) => listOperationLogs(params as API.listOperationLogsParams),
);

const request: typeof cursorRequest = (params, sort, filter) => {
  const { createdAtRange, ...query } = params;
  const range = Array.isArray(createdAtRange) ? createdAtRange : undefined;
  return cursorRequest(
    {
      ...query,
      startTime: range?.[0]
        ? dayjs(range[0] as string).format('YYYY-MM-DDTHH:mm:ss')
        : undefined,
      endTime: range?.[1]
        ? dayjs(range[1] as string).format('YYYY-MM-DDTHH:mm:ss')
        : undefined,
    },
    sort,
    filter,
  );
};

export default function LogsPage() {
  return (
    <PageContainer>
      <ProTable<API.LogVO>
        rowKey="id"
        columns={columns}
        request={request}
        pagination={{ defaultPageSize: 20, showSizeChanger: true }}
        search={{ labelWidth: 'auto' }}
      />
    </PageContainer>
  );
}
