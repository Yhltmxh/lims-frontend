import type { ProColumns } from '@ant-design/pro-components';
import { ProFormSelect, ProFormText } from '@ant-design/pro-components';
import { useAccess } from '@umijs/max';
import { App, Button, Input, Tag } from 'antd';
import { useState } from 'react';
import SystemCrudPage from '@/components/SystemCrudPage';
import { getDepartmentTree } from '@/services/mcmis-api/departments';
import { listRoles } from '@/services/mcmis-api/roles';
import {
  createUser,
  deleteUsers,
  listUsers,
  updateUser,
} from '@/services/mcmis-api/users';
import { assertSuccessfulResponse, unwrapResponse } from '@/utils/apiResponse';
import { createPageRequest } from '@/utils/proTableRequest';
import { flattenTree, type TreeNode } from '@/utils/tree';
import { forceLogoutUser } from '@/services/mcmis-api/userPermissions';
import UserPermissionDrawer from './UserPermissionDrawer';

const columns: ProColumns<API.UserVO>[] = [
  { title: '用户名', dataIndex: 'username' },
  { title: '姓名', dataIndex: 'realName', search: false },
  { title: '部门', dataIndex: 'deptName', search: false },
  {
    title: '角色',
    dataIndex: 'roleNames',
    search: false,
    render: (_, record) =>
      record.roleNames?.map((role) => <Tag key={role}>{role}</Tag>),
  },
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

const request = createPageRequest<API.UserVO, Record<string, unknown>>(
  (params) => listUsers(params as API.listUsersParams),
);

export default function UsersPage() {
  const access = useAccess();
  const { message, modal } = App.useApp();
  const [permissionUser, setPermissionUser] = useState<API.UserVO>();

  const forceLogout = (user: API.UserVO) => {
    let reason = '';
    modal.confirm({
      title: `强制 ${user.realName ?? user.username ?? '该用户'} 下线？`,
      content: (
        <Input.TextArea
          className="mt-4"
          rows={3}
          maxLength={256}
          showCount
          placeholder="请输入强制下线原因"
          onChange={(event) => {
            reason = event.target.value;
          }}
        />
      ),
      okText: '强制下线',
      okButtonProps: { danger: true },
      async onOk() {
        if (!reason.trim()) {
          throw new Error('请输入强制下线原因');
        }
        if (!user.id) return;
        assertSuccessfulResponse(
          await forceLogoutUser({ userId: user.id }, { reason: reason.trim() }),
        );
        message.success('用户全部会话已下线');
      },
    });
  };

  return (
    <>
      <SystemCrudPage<API.UserVO, Record<string, unknown>>
        title="用户"
        columns={columns}
        request={request}
        permissionPrefix="organize:user"
        can={access.hasPermission}
        onCreate={async (values) => {
          assertSuccessfulResponse(
            await createUser(values as unknown as API.UserCreateDTO),
          );
        }}
        onUpdate={async (id, values) => {
          assertSuccessfulResponse(
            await updateUser({ id }, values as unknown as API.UserUpdateDTO),
          );
        }}
        onDelete={async (id) => {
          assertSuccessfulResponse(await deleteUsers([id]));
        }}
        renderActions={(record) => [
          access.hasPermission('organize:user-permission:list') ? (
            <Button key="permissions" type="link" onClick={() => setPermissionUser(record)}>
              权限
            </Button>
          ) : null,
          access.hasPermission('organize:user:force-logout') ? (
            <Button key="force-logout" danger type="link" onClick={() => forceLogout(record)}>
              强制下线
            </Button>
          ) : null,
        ].filter(Boolean)}
        renderForm={(editing) => (
          <>
          {!editing && (
            <>
              <ProFormText
                name="username"
                label="用户名"
                rules={[{ required: true }]}
              />
              <ProFormText.Password
                name="password"
                label="初始密码"
                rules={[{ required: true, min: 6 }]}
              />
            </>
          )}
          <ProFormText
            name="realName"
            label="姓名"
            rules={[{ required: true }]}
          />
          <ProFormText name="phone" label="手机号" />
          <ProFormText name="email" label="邮箱" />
          <ProFormSelect
            name="gender"
            label="性别"
            options={[
              { label: '未知', value: 0 },
              { label: '男', value: 1 },
              { label: '女', value: 2 },
            ]}
          />
          <ProFormSelect
            name="deptId"
            label="部门"
            request={async () =>
              flattenTree(
                unwrapResponse(
                  await getDepartmentTree(),
                ) as TreeNode<API.DeptVO>[],
              ).map((dept) => ({ label: dept.name, value: dept.id }))
            }
          />
          <ProFormSelect
            name="roleIds"
            label="角色"
            mode="multiple"
            rules={[{ required: !editing }]}
            request={async () =>
              unwrapResponse(
                await listRoles({ pageNum: 1, pageSize: 200 }),
              ).records.map((role) => ({ label: role.label, value: role.id }))
            }
          />
          {editing && (
            <ProFormSelect
              name="status"
              label="状态"
              options={[
                { label: '启用', value: 1 },
                { label: '禁用', value: 0 },
              ]}
            />
          )}
          {editing && <ProFormText name="version" hidden />}
          </>
        )}
      />
      <UserPermissionDrawer
        open={Boolean(permissionUser)}
        user={permissionUser}
        can={access.hasPermission}
        onClose={() => setPermissionUser(undefined)}
      />
    </>
  );
}
