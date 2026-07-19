declare namespace API {
  type assignRoleMenusParams = {
    id: number;
  };

  type assignRolePermissionsParams = {
    id: number;
  };

  type createUserPermissionGrantParams = {
    userId: number;
  };

  type CursorPageVOLogVO = {
    records: LogVO[];
    nextCursor?: number;
    hasMore: boolean;
  };

  type DeptCreateDTO = {
    parentId?: number;
    name: string;
    sortOrder?: number;
    leader?: string;
    phone?: string;
    status?: number;
  };

  type DeptUpdateDTO = {
    parentId?: number;
    name?: string;
    sortOrder?: number;
    leader?: string;
    phone?: string;
    status?: number;
    version?: number;
  };

  type DeptVO = {
    id?: number;
    parentId?: number;
    name?: string;
    sortOrder?: number;
    leader?: string;
    phone?: string;
    status?: number;
    version?: number;
    createTime?: string;
  };

  type EffectivePermissionVO = {
    permissions?: string[];
    rolePermissions?: string[];
    allowPermissions?: string[];
    denyPermissions?: string[];
    roles?: string[];
    superAdmin?: boolean;
    nextBoundary?: string;
  };

  type ForceLogoutDTO = {
    reason: string;
  };

  type forceLogoutUserParams = {
    userId: number;
  };

  type getDepartmentByIdParams = {
    id: number;
  };

  type getMenuByIdParams = {
    id: number;
  };

  type getPermissionByIdParams = {
    id: number;
  };

  type getRoleByIdParams = {
    id: number;
  };

  type getUserByIdParams = {
    id: number;
  };

  type getUserEffectivePermissionsParams = {
    userId: number;
  };

  type listDepartmentsParams = {
    name?: string;
    status?: number;
    pageNum?: number;
    pageSize?: number;
  };

  type listMenusParams = {
    name?: string;
    status?: number;
    pageNum?: number;
    pageSize?: number;
  };

  type listOperationLogsParams = {
    lastId?: number;
    pageSize?: number;
    username?: string;
    module?: string;
    action?: string;
    startTime?: string;
    endTime?: string;
  };

  type listPermissionsParams = {
    name?: string;
    code?: string;
    status?: number;
    pageNum?: number;
    pageSize?: number;
  };

  type listRolesParams = {
    name?: string;
    status?: number;
    pageNum?: number;
    pageSize?: number;
  };

  type listUserPermissionAuditsParams = {
    userId: number;
  };

  type listUserPermissionGrantsParams = {
    userId: number;
  };

  type listUsersParams = {
    username?: string;
    status?: number;
    deptId?: number;
    pageNum?: number;
    pageSize?: number;
  };

  type LoginRequest = {
    username: string;
    cipherPwd: string;
    keyId?: string;
  };

  type LoginVO = {
    accessToken?: string;
    refreshToken?: string;
    expiresIn?: number;
  };

  type LogVO = {
    id?: number;
    userId?: number;
    username?: string;
    module?: string;
    action?: string;
    method?: string;
    params?: string;
    result?: string;
    ip?: string;
    duration?: number;
    status?: number;
    createTime?: string;
  };

  type MenuCreateDTO = {
    parentId?: number;
    name: string;
    path?: string;
    component?: string;
    icon?: string;
    sortOrder?: number;
    hidden?: number;
    status?: number;
    requiredPermissionId?: number;
  };

  type MenuPermissionOptionVO = {
    id?: number;
    name?: string;
    code?: string;
  };

  type MenuRouteVO = {
    key?: string;
    name?: string;
    path?: string;
    icon?: string;
    hideInMenu?: boolean;
  };

  type MenuUpdateDTO = {
    parentId?: number;
    name?: string;
    path?: string;
    component?: string;
    icon?: string;
    sortOrder?: number;
    hidden?: number;
    status?: number;
    requiredPermissionId?: number;
    version?: number;
  };

  type MenuVO = {
    id?: number;
    parentId?: number;
    name?: string;
    path?: string;
    component?: string;
    icon?: string;
    sortOrder?: number;
    hidden?: number;
    status?: number;
    requiredPermissionId?: number;
    version?: number;
    createTime?: string;
  };

  type PageVODeptVO = {
    records: DeptVO[];
    total: number;
    pageNum: number;
    pageSize: number;
    totalPages: number;
  };

  type PageVOMenuVO = {
    records: MenuVO[];
    total: number;
    pageNum: number;
    pageSize: number;
    totalPages: number;
  };

  type PageVOPermissionVO = {
    records: PermissionVO[];
    total: number;
    pageNum: number;
    pageSize: number;
    totalPages: number;
  };

  type PageVORoleVO = {
    records: RoleVO[];
    total: number;
    pageNum: number;
    pageSize: number;
    totalPages: number;
  };

  type PageVOUserVO = {
    records: UserVO[];
    total: number;
    pageNum: number;
    pageSize: number;
    totalPages: number;
  };

  type PermissionCreateDTO = {
    name: string;
    code: string;
    type: number;
    parentId?: number;
    sortOrder?: number;
    status?: number;
  };

  type PermissionOptionVO = {
    id?: number;
    name?: string;
    code?: string;
  };

  type PermissionUpdateDTO = {
    name?: string;
    code?: string;
    type?: number;
    parentId?: number;
    sortOrder?: number;
    status?: number;
    version?: number;
  };

  type PermissionVO = {
    id?: number;
    name?: string;
    code?: string;
    type?: number;
    parentId?: number;
    sortOrder?: number;
    status?: number;
    version?: number;
    createTime?: string;
  };

  type RefreshRequest = {
    refreshToken: string;
  };

  type ResultCursorPageVOLogVO = {
    code: number;
    message: string;
    data?: CursorPageVOLogVO;
  };

  type ResultDeptVO = {
    code: number;
    message: string;
    data?: DeptVO;
  };

  type ResultEffectivePermissionVO = {
    code: number;
    message: string;
    data?: EffectivePermissionVO;
  };

  type ResultListDeptVO = {
    code: number;
    message: string;
    data?: DeptVO[];
  };

  type ResultListMenuPermissionOptionVO = {
    code: number;
    message: string;
    data?: MenuPermissionOptionVO[];
  };

  type ResultListMenuRouteVO = {
    code: number;
    message: string;
    data?: MenuRouteVO[];
  };

  type ResultListMenuVO = {
    code: number;
    message: string;
    data?: MenuVO[];
  };

  type ResultListPermissionOptionVO = {
    code: number;
    message: string;
    data?: PermissionOptionVO[];
  };

  type ResultListUserPermissionAuditVO = {
    code: number;
    message: string;
    data?: UserPermissionAuditVO[];
  };

  type ResultListUserPermissionVO = {
    code: number;
    message: string;
    data?: UserPermissionVO[];
  };

  type ResultLoginVO = {
    code: number;
    message: string;
    data?: LoginVO;
  };

  type ResultLong = {
    code: number;
    message: string;
    data?: number;
  };

  type ResultMenuVO = {
    code: number;
    message: string;
    data?: MenuVO;
  };

  type ResultPageVODeptVO = {
    code: number;
    message: string;
    data?: PageVODeptVO;
  };

  type ResultPageVOMenuVO = {
    code: number;
    message: string;
    data?: PageVOMenuVO;
  };

  type ResultPageVOPermissionVO = {
    code: number;
    message: string;
    data?: PageVOPermissionVO;
  };

  type ResultPageVORoleVO = {
    code: number;
    message: string;
    data?: PageVORoleVO;
  };

  type ResultPageVOUserVO = {
    code: number;
    message: string;
    data?: PageVOUserVO;
  };

  type ResultPermissionVO = {
    code: number;
    message: string;
    data?: PermissionVO;
  };

  type ResultRoleVO = {
    code: number;
    message: string;
    data?: RoleVO;
  };

  type ResultRsaKeyPair = {
    code: number;
    message: string;
    data?: RsaKeyPair;
  };

  type ResultUserInfoVO = {
    code: number;
    message: string;
    data?: UserInfoVO;
  };

  type ResultUserVO = {
    code: number;
    message: string;
    data?: UserVO;
  };

  type ResultVoid = {
    code: number;
    message: string;
    data?: Record<string, any>;
  };

  type revokeUserPermissionGrantParams = {
    userId: number;
    grantId: number;
  };

  type RoleCreateDTO = {
    name: string;
    label: string;
    description?: string;
    status: number;
    permissionIds?: number[];
    menuIds?: number[];
  };

  type RoleUpdateDTO = {
    label?: string;
    description?: string;
    status?: number;
    permissionIds?: number[];
    menuIds?: number[];
    version?: number;
  };

  type RoleVO = {
    id?: number;
    name?: string;
    label?: string;
    description?: string;
    status?: number;
    version?: number;
    createTime?: string;
    permissionIds?: number[];
    menuIds?: number[];
    permissions?: string[];
    menus?: string[];
  };

  type RsaKeyPair = {
    keyId?: string;
    publicKey?: string;
  };

  type updateDepartmentParams = {
    id: number;
  };

  type updateMenuParams = {
    id: number;
  };

  type updatePermissionParams = {
    id: number;
  };

  type updateRoleParams = {
    id: number;
  };

  type updateUserParams = {
    id: number;
  };

  type updateUserPermissionGrantParams = {
    userId: number;
    grantId: number;
  };

  type UserCreateDTO = {
    username: string;
    password: string;
    realName: string;
    phone?: string;
    email?: string;
    gender?: number;
    deptId?: number;
    roleIds: number[];
  };

  type UserInfoVO = {
    userId?: number;
    username?: string;
    realName?: string;
    avatar?: string;
    permissions?: string[];
    roles?: string[];
    nextPermissionBoundary?: string;
  };

  type UserPermissionAuditVO = {
    id?: number;
    grantId?: number;
    userId?: number;
    permissionId?: number;
    operation?: string;
    beforeData?: string;
    afterData?: string;
    reason?: string;
    operatorId?: number;
    operatorUsername?: string;
    requestId?: string;
    ip?: string;
    createTime?: string;
  };

  type UserPermissionCreateDTO = {
    permissionId: number;
    effect: number;
    validFrom?: string;
    expiresAt?: string;
    reason: string;
  };

  type UserPermissionRevokeDTO = {
    reason: string;
  };

  type UserPermissionUpdateDTO = {
    effect?: number;
    validFrom?: string;
    expiresAt?: string;
    reason: string;
    version?: number;
  };

  type UserPermissionVO = {
    id?: number;
    userId?: number;
    permissionId?: number;
    permissionName?: string;
    permissionCode?: string;
    effect?: number;
    validFrom?: string;
    expiresAt?: string;
    reason?: string;
    grantBy?: number;
    grantByName?: string;
    effective?: boolean;
    version?: number;
    createTime?: string;
  };

  type UserUpdateDTO = {
    realName?: string;
    phone?: string;
    email?: string;
    gender?: number;
    deptId?: number;
    status?: number;
    roleIds?: number[];
    version?: number;
  };

  type UserVO = {
    id?: number;
    username?: string;
    realName?: string;
    phone?: string;
    email?: string;
    gender?: number;
    status?: number;
    deptId?: number;
    deptName?: string;
    roleIds?: number[];
    roleNames?: string[];
    version?: number;
    createTime?: string;
  };
}
