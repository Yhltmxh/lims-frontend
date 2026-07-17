import type { ProColumns } from '@ant-design/pro-components';
import { ProFormSelect, ProFormText } from '@ant-design/pro-components';
import { useAccess } from '@umijs/max';
import SystemCrudPage from '@/components/SystemCrudPage';
import { listMenus } from '@/services/lims-api/menus';
import { listPermissions } from '@/services/lims-api/permissions';
import {
  createRole,
  deleteRoles,
  listRoles,
  updateRole,
} from '@/services/lims-api/roles';
import { assertSuccessfulResponse, unwrapResponse } from '@/utils/apiResponse';
import { createPageRequest } from '@/utils/proTableRequest';

const columns: ProColumns<API.RoleVO>[] = [
  { title: '角色标识', dataIndex: 'name' },
  { title: '角色名称', dataIndex: 'label', search: false },
  { title: '说明', dataIndex: 'description', search: false, ellipsis: true },
  {
    title: '状态',
    dataIndex: 'status',
    valueEnum: {
      0: { text: '禁用', status: 'Error' },
      1: { text: '启用', status: 'Success' },
    },
  },
  {
    title: '创建时间',
    dataIndex: 'createTime',
    valueType: 'dateTime',
    search: false,
  },
];

const request = createPageRequest<API.RoleVO, Record<string, unknown>>(
  (params) => listRoles(params as API.listRolesParams),
);

export default function RolesPage() {
  const access = useAccess();
  return (
    <SystemCrudPage<API.RoleVO, Record<string, unknown>>
      title="角色"
      columns={columns}
      request={request}
      permissionPrefix="organize:role"
      can={access.hasPermission}
      onCreate={async (values) => {
        assertSuccessfulResponse(
          await createRole(values as unknown as API.RoleCreateDTO),
        );
      }}
      onUpdate={async (id, values) => {
        assertSuccessfulResponse(
          await updateRole({ id }, values as API.RoleUpdateDTO),
        );
      }}
      onDelete={async (id) => {
        assertSuccessfulResponse(await deleteRoles([id]));
      }}
      renderForm={(editing) => (
        <>
          <ProFormText
            name="name"
            label="角色标识"
            disabled={Boolean(editing)}
            rules={[{ required: true }]}
          />
          <ProFormText
            name="label"
            label="角色名称"
            rules={[{ required: true }]}
          />
          <ProFormText name="description" label="说明" />
          <ProFormSelect
            name="status"
            label="状态"
            initialValue={1}
            options={[
              { label: '启用', value: 1 },
              { label: '禁用', value: 0 },
            ]}
            rules={[{ required: true }]}
          />
          <ProFormSelect
            name="permissionIds"
            label="权限"
            mode="multiple"
            request={async () =>
              unwrapResponse(
                await listPermissions({ pageNum: 1, pageSize: 200 }),
              ).records.map((item) => ({
                label: `${item.name}（${item.code}）`,
                value: item.id,
              }))
            }
          />
          <ProFormSelect
            name="menuIds"
            label="菜单"
            mode="multiple"
            request={async () =>
              unwrapResponse(
                await listMenus({ pageNum: 1, pageSize: 200 }),
              ).records.map((item) => ({ label: item.name, value: item.id }))
            }
          />
          {editing && <ProFormText name="version" hidden />}
        </>
      )}
    />
  );
}
