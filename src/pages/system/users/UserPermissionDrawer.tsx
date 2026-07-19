import { PlusOutlined } from '@ant-design/icons';
import {
  Alert,
  App,
  Button,
  DatePicker,
  Descriptions,
  Drawer,
  Form,
  Input,
  Modal,
  Select,
  Space,
  Table,
  Tabs,
  Tag,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import dayjs, { type Dayjs } from 'dayjs';
import { useCallback, useEffect, useState } from 'react';
import {
  createUserPermissionGrant,
  getUserEffectivePermissions,
  listUserPermissionAudits,
  listUserPermissionGrants,
  listUserPermissionOptions,
  revokeUserPermissionGrant,
  updateUserPermissionGrant,
} from '@/services/mcmis-api/userPermissions';
import { assertSuccessfulResponse, unwrapResponse } from '@/utils/apiResponse';

type GrantFormValues = {
  permissionId: number;
  effect: number;
  validFrom?: Dayjs;
  expiresAt?: Dayjs;
  reason: string;
};

type Props = {
  open: boolean;
  user?: API.UserVO;
  can: (permission: string) => boolean;
  onClose: () => void;
};

const dateTime = (value?: string) =>
  value ? dayjs(value).format('YYYY-MM-DD HH:mm:ss') : '永久';

const PermissionTags = ({ values, color }: { values?: string[]; color?: string }) =>
  values?.length ? (
    <Space size={[4, 6]} wrap>
      {values.map((value) => (
        <Tag key={value} color={color}>
          {value}
        </Tag>
      ))}
    </Space>
  ) : (
    <span>无</span>
  );

export default function UserPermissionDrawer({ open, user, can, onClose }: Props) {
  const { message } = App.useApp();
  const [loading, setLoading] = useState(false);
  const [grants, setGrants] = useState<API.UserPermissionVO[]>([]);
  const [effective, setEffective] = useState<API.EffectivePermissionVO>();
  const [audits, setAudits] = useState<API.UserPermissionAuditVO[]>([]);
  const [permissions, setPermissions] = useState<API.PermissionOptionVO[]>([]);
  const [editing, setEditing] = useState<API.UserPermissionVO>();
  const [grantOpen, setGrantOpen] = useState(false);
  const [revokeTarget, setRevokeTarget] = useState<API.UserPermissionVO>();
  const [form] = Form.useForm<GrantFormValues>();
  const [revokeForm] = Form.useForm<{ reason: string }>();

  const load = useCallback(async () => {
    if (!user?.id) return;
    setLoading(true);
    try {
      const [grantResponse, effectiveResponse, auditResponse, permissionResponse] =
        await Promise.all([
          listUserPermissionGrants({ userId: user.id }),
          getUserEffectivePermissions({ userId: user.id }),
          can('organize:user-permission:audit')
            ? listUserPermissionAudits({ userId: user.id })
            : Promise.resolve(undefined),
          listUserPermissionOptions(),
        ]);
      setGrants(unwrapResponse(grantResponse));
      setEffective(unwrapResponse(effectiveResponse));
      setAudits(auditResponse ? unwrapResponse(auditResponse) : []);
      setPermissions(unwrapResponse(permissionResponse));
    } finally {
      setLoading(false);
    }
  }, [can, user?.id]);

  useEffect(() => {
    if (open) void load();
  }, [load, open]);

  const openGrantForm = (record?: API.UserPermissionVO) => {
    setEditing(record);
    form.setFieldsValue({
      permissionId: record?.permissionId,
      effect: record?.effect ?? 1,
      validFrom: record?.validFrom ? dayjs(record.validFrom) : undefined,
      expiresAt: record?.expiresAt ? dayjs(record.expiresAt) : undefined,
      reason: '',
    });
    setGrantOpen(true);
  };

  const saveGrant = async () => {
    if (!user?.id) return;
    const values = await form.validateFields();
    const payload = {
      effect: values.effect,
      validFrom: values.validFrom?.second(0).format('YYYY-MM-DDTHH:mm:ss'),
      expiresAt: values.expiresAt?.second(0).format('YYYY-MM-DDTHH:mm:ss'),
      reason: values.reason,
    };
    if (editing?.id) {
      assertSuccessfulResponse(
        await updateUserPermissionGrant(
          { userId: user.id, grantId: editing.id },
          { ...payload, version: editing.version },
        ),
      );
    } else {
      assertSuccessfulResponse(
        await createUserPermissionGrant(
          { userId: user.id },
          { ...payload, permissionId: values.permissionId },
        ),
      );
    }
    message.success('授权保存成功');
    setGrantOpen(false);
    await load();
  };

  const revoke = async () => {
    if (!user?.id || !revokeTarget?.id) return;
    const { reason } = await revokeForm.validateFields();
    assertSuccessfulResponse(
      await revokeUserPermissionGrant(
        { userId: user.id, grantId: revokeTarget.id },
        { reason },
      ),
    );
    message.success('授权已撤销');
    setRevokeTarget(undefined);
    revokeForm.resetFields();
    await load();
  };

  const grantColumns: ColumnsType<API.UserPermissionVO> = [
    { title: '权限', dataIndex: 'permissionName', width: 130 },
    { title: '编码', dataIndex: 'permissionCode', ellipsis: true },
    {
      title: '效果',
      dataIndex: 'effect',
      width: 80,
      render: (value: number) => (
        <Tag color={value === 2 ? 'error' : 'success'}>{value === 2 ? 'DENY' : 'ALLOW'}</Tag>
      ),
    },
    {
      title: '有效期',
      width: 290,
      render: (_, record) => `${record.validFrom ? dateTime(record.validFrom) : '立即'} ～ ${dateTime(record.expiresAt)}`,
    },
    {
      title: '当前状态',
      dataIndex: 'effective',
      width: 90,
      render: (value: boolean) => <Tag color={value ? 'processing' : 'default'}>{value ? '生效中' : '未生效'}</Tag>,
    },
    { title: '原因', dataIndex: 'reason', ellipsis: true },
    {
      title: '操作',
      width: 120,
      render: (_, record) => (
        <Space size={0}>
          {can('organize:user-permission:edit') && (
            <Button type="link" onClick={() => openGrantForm(record)}>编辑</Button>
          )}
          {can('organize:user-permission:del') && (
            <Button danger type="link" onClick={() => setRevokeTarget(record)}>撤销</Button>
          )}
        </Space>
      ),
    },
  ];

  const auditColumns: ColumnsType<API.UserPermissionAuditVO> = [
    { title: '时间', dataIndex: 'createTime', width: 170, render: dateTime },
    { title: '操作', dataIndex: 'operation', width: 120 },
    { title: '权限ID', dataIndex: 'permissionId', width: 90 },
    { title: '操作人', dataIndex: 'operatorUsername', width: 120 },
    { title: '原因', dataIndex: 'reason', ellipsis: true },
    { title: 'IP', dataIndex: 'ip', width: 130 },
  ];

  return (
    <>
      <Drawer
        title={`${user?.realName ?? user?.username ?? ''} · 权限配置`}
        open={open}
        onClose={onClose}
        size="large"
        destroyOnHidden
        loading={loading}
      >
        {effective?.superAdmin && (
          <Alert
            className="mb-4"
            type="info"
            showIcon
            title="该用户是超级管理员，自动拥有全部已启用权限，DENY 不生效。"
          />
        )}
        <Tabs
          items={[
            {
              key: 'grants',
              label: '直接授权',
              children: (
                <>
                  {can('organize:user-permission:add') && (
                    <Button className="mb-4" type="primary" icon={<PlusOutlined />} onClick={() => openGrantForm()}>
                      新增授权时间段
                    </Button>
                  )}
                  <Table rowKey="id" size="small" columns={grantColumns} dataSource={grants} pagination={false} scroll={{ x: 1100 }} />
                </>
              ),
            },
            {
              key: 'effective',
              label: '最终权限',
              children: (
                <Descriptions column={1} bordered size="small">
                  <Descriptions.Item label="角色"><PermissionTags values={effective?.roles} color="blue" /></Descriptions.Item>
                  <Descriptions.Item label="角色权限"><PermissionTags values={effective?.rolePermissions} /></Descriptions.Item>
                  <Descriptions.Item label="直接 ALLOW"><PermissionTags values={effective?.allowPermissions} color="success" /></Descriptions.Item>
                  <Descriptions.Item label="直接 DENY"><PermissionTags values={effective?.denyPermissions} color="error" /></Descriptions.Item>
                  <Descriptions.Item label="最终有效权限"><PermissionTags values={effective?.permissions} color="processing" /></Descriptions.Item>
                  <Descriptions.Item label="下一权限边界">{effective?.nextBoundary ? dateTime(effective.nextBoundary) : '无'}</Descriptions.Item>
                </Descriptions>
              ),
            },
            ...(can('organize:user-permission:audit')
              ? [{ key: 'audit', label: '权限审计', children: <Table rowKey="id" size="small" columns={auditColumns} dataSource={audits} pagination={{ pageSize: 20 }} /> }]
              : []),
          ]}
        />
      </Drawer>

      <Modal
        title={editing ? '编辑直接授权' : '新增直接授权'}
        open={grantOpen}
        onCancel={() => setGrantOpen(false)}
        onOk={saveGrant}
        destroyOnHidden
      >
        <Form form={form} layout="vertical">
          <Form.Item name="permissionId" label="权限" rules={[{ required: true }]}> 
            <Select
              disabled={Boolean(editing)}
              showSearch={{ optionFilterProp: 'label' }}
              options={permissions.map((permission) => ({
                label: `${permission.name} (${permission.code})`,
                value: permission.id,
              }))}
            />
          </Form.Item>
          <Form.Item name="effect" label="授权效果" rules={[{ required: true }]}> 
            <Select options={[
              { label: 'ALLOW（额外授予）', value: 1 },
              { label: 'DENY（覆盖角色权限）', value: 2, disabled: effective?.superAdmin },
            ]} />
          </Form.Item>
          <Form.Item name="validFrom" label="生效时间">
            <DatePicker showTime={{ format: 'HH:mm' }} format="YYYY-MM-DD HH:mm" className="w-full" />
          </Form.Item>
          <Form.Item name="expiresAt" label="过期时间" dependencies={['validFrom']} rules={[{
            validator: (_, value?: Dayjs) => {
              const from = form.getFieldValue('validFrom') as Dayjs | undefined;
              return !from || !value || value.isAfter(from)
                ? Promise.resolve()
                : Promise.reject(new Error('过期时间必须晚于生效时间'));
            },
          }]}>
            <DatePicker showTime={{ format: 'HH:mm' }} format="YYYY-MM-DD HH:mm" className="w-full" />
          </Form.Item>
          <Form.Item name="reason" label={editing ? '变更原因' : '授权原因'} rules={[{ required: true, whitespace: true, max: 256 }]}> 
            <Input.TextArea rows={3} showCount maxLength={256} />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="撤销直接授权"
        open={Boolean(revokeTarget)}
        onCancel={() => setRevokeTarget(undefined)}
        onOk={revoke}
        destroyOnHidden
      >
        <Form form={revokeForm} layout="vertical">
          <Form.Item name="reason" label="撤销原因" rules={[{ required: true, whitespace: true, max: 256 }]}> 
            <Input.TextArea rows={3} showCount maxLength={256} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
