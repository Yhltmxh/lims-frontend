import type { ProColumns } from '@ant-design/pro-components';
import {
  ProFormDigit,
  ProFormSelect,
  ProFormText,
} from '@ant-design/pro-components';
import { useAccess } from '@umijs/max';
import SystemCrudPage from '@/components/SystemCrudPage';
import {
  createDepartment,
  deleteDepartments,
  getDepartmentTree,
  listDepartments,
  updateDepartment,
} from '@/services/mcmis-api/departments';
import { assertSuccessfulResponse, unwrapResponse } from '@/utils/apiResponse';
import { createPageRequest } from '@/utils/proTableRequest';
import { flattenTree, type TreeNode } from '@/utils/tree';

const columns: ProColumns<API.DeptVO>[] = [
  { title: '部门名称', dataIndex: 'name' },
  { title: '负责人', dataIndex: 'leader', search: false },
  { title: '联系电话', dataIndex: 'phone', search: false },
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

const request = createPageRequest<API.DeptVO, Record<string, unknown>>(
  (params) => listDepartments(params as API.listDepartmentsParams),
);

export default function DepartmentsPage() {
  const access = useAccess();
  return (
    <SystemCrudPage<API.DeptVO, Record<string, unknown>>
      title="部门"
      columns={columns}
      request={request}
      permissionPrefix="organize:dept"
      can={access.hasPermission}
      onCreate={async (values) => {
        assertSuccessfulResponse(
          await createDepartment(values as unknown as API.DeptCreateDTO),
        );
      }}
      onUpdate={async (id, values) => {
        assertSuccessfulResponse(
          await updateDepartment(
            { id },
            values as unknown as API.DeptUpdateDTO,
          ),
        );
      }}
      onDelete={async (id) => {
        assertSuccessfulResponse(await deleteDepartments([id]));
      }}
      renderForm={(editing) => (
        <>
          <ProFormSelect
            name="parentId"
            label="上级部门"
            allowClear
            request={async () => [
              { label: '顶级部门', value: 0 },
              ...flattenTree(
                unwrapResponse(
                  await getDepartmentTree(),
                ) as TreeNode<API.DeptVO>[],
              )
                .filter((item) => item.id !== editing?.id)
                .map((item) => ({ label: item.name, value: item.id })),
            ]}
          />
          <ProFormText
            name="name"
            label="部门名称"
            rules={[{ required: true }]}
          />
          <ProFormText name="leader" label="负责人" />
          <ProFormText name="phone" label="联系电话" />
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
