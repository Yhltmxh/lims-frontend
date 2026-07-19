import type { ProColumns } from '@ant-design/pro-components';
import {
  ProFormDigit,
  ProFormSelect,
  ProFormText,
} from '@ant-design/pro-components';
import { useAccess } from '@umijs/max';
import SystemCrudPage from '@/components/SystemCrudPage';
import {
  createPermission,
  deletePermissions,
  listPermissions,
  updatePermission,
} from '@/services/mcmis-api/permissions';
import { assertSuccessfulResponse } from '@/utils/apiResponse';
import { createPageRequest } from '@/utils/proTableRequest';

const columns: ProColumns<API.PermissionVO>[] = [
  { title: '权限名称', dataIndex: 'name' },
  { title: '权限编码', dataIndex: 'code', copyable: true },
  {
    title: '类型',
    dataIndex: 'type',
    search: false,
    valueEnum: {
      1: { text: '菜单' },
      2: { text: '按钮' },
      3: { text: '接口' },
    },
  },
  {
    title: '状态',
    dataIndex: 'status',
    valueEnum: {
      0: { text: '禁用', status: 'Error' },
      1: { text: '启用', status: 'Success' },
    },
  },
];

const request = createPageRequest<API.PermissionVO, Record<string, unknown>>(
  (params) => listPermissions(params as API.listPermissionsParams),
);

export default function PermissionsPage() {
  const access = useAccess();
  return (
    <SystemCrudPage<API.PermissionVO, Record<string, unknown>>
      title="权限"
      columns={columns}
      request={request}
      permissionPrefix="organize:permission"
      can={access.hasPermission}
      onCreate={async (values) => {
        assertSuccessfulResponse(
          await createPermission(values as unknown as API.PermissionCreateDTO),
        );
      }}
      onUpdate={async (id, values) => {
        assertSuccessfulResponse(
          await updatePermission(
            { id },
            values as unknown as API.PermissionUpdateDTO,
          ),
        );
      }}
      onDelete={async (id) => {
        assertSuccessfulResponse(await deletePermissions([id]));
      }}
      renderForm={(editing) => (
        <>
          <ProFormText
            name="name"
            label="权限名称"
            rules={[{ required: true }]}
          />
          <ProFormText
            name="code"
            label="权限编码"
            rules={[{ required: true }]}
          />
          <ProFormSelect
            name="type"
            label="类型"
            rules={[{ required: true }]}
            options={[
              { label: '菜单', value: 1 },
              { label: '按钮', value: 2 },
              { label: '接口', value: 3 },
            ]}
          />
          <ProFormDigit
            name="parentId"
            label="父权限 ID"
            min={0}
            initialValue={0}
          />
          <ProFormDigit
            name="sortOrder"
            label="排序"
            min={0}
            initialValue={0}
          />
          <ProFormSelect
            name="status"
            label="状态"
            initialValue={1}
            options={[
              { label: '启用', value: 1 },
              { label: '禁用', value: 0 },
            ]}
          />
          {editing && <ProFormText name="version" hidden />}
        </>
      )}
    />
  );
}
