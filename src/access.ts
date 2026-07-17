/**
 * @see https://umijs.org/docs/max/access#access
 * */
export default function access(
  initialState: { currentUser?: API.UserInfoVO } | undefined,
) {
  const { currentUser } = initialState ?? {};
  const permissions = new Set(currentUser?.permissions ?? []);
  const roles = new Set(currentUser?.roles ?? []);
  return {
    canAdmin: roles.has('ROLE_ADMIN'),
    isAuthenticated: Boolean(currentUser?.userId),
    hasRole: (role: string) => roles.has(role),
    hasPermission: (permission: string) => permissions.has(permission),
    hasAnyPermission: (required: string[]) =>
      required.some((permission) => permissions.has(permission)),
    canViewUsers: permissions.has('organize:user:list'),
    canViewRoles: permissions.has('organize:role:list'),
    canViewDepartments: permissions.has('organize:dept:list'),
    canViewPermissions: permissions.has('organize:permission:list'),
    canViewMenus: permissions.has('organize:menu:list'),
    canViewLogs: permissions.has('organize:log:list'),
  };
}
