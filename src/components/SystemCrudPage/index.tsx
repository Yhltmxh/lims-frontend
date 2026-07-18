import { PlusOutlined } from '@ant-design/icons';
import type {
  ActionType,
  ProColumns,
  ProTableProps,
} from '@ant-design/pro-components';
import { ModalForm, PageContainer, ProTable } from '@ant-design/pro-components';
import { App, Button, Popconfirm } from 'antd';
import type { ReactNode } from 'react';
import { useRef, useState } from 'react';

type Row = { id?: number };
type Params = Record<string, unknown>;

export type SystemCrudPageProps<T extends Row, P extends Params> = {
  title: string;
  columns: ProColumns<T>[];
  request: NonNullable<ProTableProps<T, P>['request']>;
  permissionPrefix: string;
  can: (permission: string) => boolean;
  renderForm: (editing?: T) => ReactNode;
  onCreate: (values: Record<string, unknown>) => Promise<void>;
  onUpdate: (id: number, values: Record<string, unknown>) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
  renderActions?: (record: T) => ReactNode[];
};

export default function SystemCrudPage<T extends Row, P extends Params>({
  title,
  columns,
  request,
  permissionPrefix,
  can,
  renderForm,
  onCreate,
  onUpdate,
  onDelete,
  renderActions,
}: SystemCrudPageProps<T, P>) {
  const actionRef = useRef<ActionType | undefined>(undefined);
  const [editing, setEditing] = useState<T>();
  const [formOpen, setFormOpen] = useState(false);
  const { message } = App.useApp();

  const actionColumns: ProColumns<T>[] = [
    ...columns,
    {
      title: '操作',
      valueType: 'option',
      width: renderActions ? 300 : 140,
      render: (_, record) =>
        [
          can(`${permissionPrefix}:edit`) && (
            <Button
              key="edit"
              type="link"
              onClick={() => {
                setEditing(record);
                setFormOpen(true);
              }}
            >
              编辑
            </Button>
          ),
          can(`${permissionPrefix}:del`) && record.id !== undefined && (
            <Popconfirm
              key="delete"
              title="确认删除？"
              description="删除后不可恢复"
              onConfirm={async () => {
                await onDelete(record.id as number);
                message.success('删除成功');
                actionRef.current?.reload();
              }}
            >
              <Button danger type="link">
                删除
              </Button>
            </Popconfirm>
          ),
          ...(renderActions?.(record) ?? []),
        ].filter(Boolean),
    },
  ];

  return (
    <PageContainer>
      <ProTable<T, P>
        rowKey="id"
        actionRef={actionRef}
        columns={actionColumns}
        request={request}
        pagination={{ defaultPageSize: 20, showSizeChanger: true }}
        search={{ labelWidth: 'auto' }}
        toolBarRender={() =>
          can(`${permissionPrefix}:add`)
            ? [
                <Button
                  key="create"
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={() => {
                    setEditing(undefined);
                    setFormOpen(true);
                  }}
                >
                  新增
                </Button>,
              ]
            : []
        }
      />
      <ModalForm<Record<string, unknown>>
        key={editing?.id ?? 'create'}
        title={`${editing ? '编辑' : '新增'}${title}`}
        open={formOpen}
        initialValues={editing}
        modalProps={{ destroyOnHidden: true }}
        onOpenChange={setFormOpen}
        onFinish={async (values) => {
          if (editing?.id !== undefined) {
            await onUpdate(editing.id, values);
          } else {
            await onCreate(values);
          }
          message.success('保存成功');
          setFormOpen(false);
          actionRef.current?.reload();
          return true;
        }}
      >
        {renderForm(editing)}
      </ModalForm>
    </PageContainer>
  );
}
