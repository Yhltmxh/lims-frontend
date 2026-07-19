import type { ProColumns } from '@ant-design/pro-components';
import {
  ProFormDigit,
  ProFormSelect,
  ProFormText,
} from '@ant-design/pro-components';
import { useAccess } from '@umijs/max';
import SystemCrudPage from '@/components/SystemCrudPage';
import {
  createMenu,
  deleteMenus,
  getMenuTree,
  listMenuPermissionOptions,
  listMenus,
  updateMenu,
} from '@/services/mcmis-api/menus';
import { assertSuccessfulResponse, unwrapResponse } from '@/utils/apiResponse';
import { createPageRequest } from '@/utils/proTableRequest';
import { flattenTree, type TreeNode } from '@/utils/tree';

const columns: ProColumns<API.MenuVO>[] = [
  { title: '菜单名称', dataIndex: 'name' },
  { title: '路由', dataIndex: 'path', search: false },
  { title: '组件', dataIndex: 'component', search: false },
  { title: '图标', dataIndex: 'icon', search: false },
  { title: '排序', dataIndex: 'sortOrder', search: false },
  {
    title: '状态',
    dataIndex: 'status',
    valueEnum: {
      0: { text: '禁用', status: 'Error' },
      1: { text: '启用', status: 'Success' },
    },
  },
];

const request = createPageRequest<API.MenuVO, Record<string, unknown>>(
  (params) => listMenus(params as API.listMenusParams),
);

export default function MenusPage() {
  const access = useAccess();
  return (
    <SystemCrudPage<API.MenuVO, Record<string, unknown>>
      title="菜单"
      columns={columns}
      request={request}
      permissionPrefix="organize:menu"
      can={access.hasPermission}
      onCreate={async (values) => {
        assertSuccessfulResponse(
          await createMenu(values as unknown as API.MenuCreateDTO),
        );
      }}
      onUpdate={async (id, values) => {
        assertSuccessfulResponse(
          await updateMenu({ id }, values as unknown as API.MenuUpdateDTO),
        );
      }}
      onDelete={async (id) => {
        assertSuccessfulResponse(await deleteMenus([id]));
      }}
      renderForm={(editing) => (
        <>
          <ProFormSelect
            name="parentId"
            label="上级菜单"
            request={async () => [
              { label: '顶级菜单', value: 0 },
              ...flattenTree(
                unwrapResponse(await getMenuTree()) as TreeNode<API.MenuVO>[],
              )
                .filter((item) => item.id !== editing?.id)
                .map((item) => ({ label: item.name, value: item.id })),
            ]}
          />
          <ProFormText
            name="name"
            label="菜单名称"
            rules={[{ required: true }]}
          />
          <ProFormText name="path" label="路由路径" />
          <ProFormText name="component" label="组件路径" />
          <ProFormText name="icon" label="图标" />
          <ProFormSelect
            name="requiredPermissionId"
            label="所需权限"
            initialValue={0}
            showSearch={{ optionFilterProp: 'label' }}
            request={async () => [
              { label: '无需权限（仅作为目录）', value: 0 },
              ...unwrapResponse(await listMenuPermissionOptions()).map(
                (permission) => ({
                  label: `${permission.name}（${permission.code}）`,
                  value: permission.id,
                }),
              ),
            ]}
            rules={[{ required: true }]}
          />
          <ProFormDigit
            name="sortOrder"
            label="排序"
            min={0}
            initialValue={0}
          />
          <ProFormSelect
            name="hidden"
            label="菜单显示"
            initialValue={0}
            options={[
              { label: '显示', value: 0 },
              { label: '隐藏', value: 1 },
            ]}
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
