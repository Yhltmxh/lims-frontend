export default [
  {
    path: '/user',
    layout: false,
    routes: [
      {
        name: '登录',
        path: '/user/login',
        component: './user/login',
      },
    ],
  },
  {
    path: '/welcome',
    name: '欢迎',
    icon: 'smile',
    component: './Welcome',
  },
  {
    path: '/system',
    name: '系统管理',
    icon: 'setting',
    routes: [
      {
        path: '/system',
        redirect: '/system/users',
      },
      {
        path: '/system/users',
        name: '用户管理',
        access: 'canViewUsers',
        component: './system/users',
      },
      {
        path: '/system/roles',
        name: '角色管理',
        access: 'canViewRoles',
        component: './system/roles',
      },
      {
        path: '/system/departments',
        name: '部门管理',
        access: 'canViewDepartments',
        component: './system/departments',
      },
      {
        path: '/system/permissions',
        name: '权限管理',
        access: 'canViewPermissions',
        component: './system/permissions',
      },
      {
        path: '/system/menus',
        name: '菜单管理',
        access: 'canViewMenus',
        component: './system/menus',
      },
      {
        path: '/system/logs',
        name: '操作日志',
        access: 'canViewLogs',
        component: './system/logs',
      },
    ],
  },
  {
    name: '查询表格',
    icon: 'table',
    path: '/list',
    component: './table-list',
  },
  {
    path: '/',
    redirect: '/system/users',
  },
  {
    component: './exception/404',
    layout: false,
    path: './*',
  },
];
