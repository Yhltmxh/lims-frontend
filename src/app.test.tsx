import { beforeEach, describe, expect, it, vi } from 'vitest';

// Mock all heavy dependencies before importing app
const mockReplace = vi.fn();
const mockHistory = {
  location: {
    pathname: '/welcome',
    search: '',
    hash: '',
  },
  replace: mockReplace,
};

const mockFetchCurrentUser = vi.fn();
const mockFetchCurrentUserMenus = vi.fn();

vi.mock('@umijs/max', () => ({
  history: mockHistory,
  Link: ({ children }: any) => children,
}));

vi.mock('@/services/authentication', () => ({
  fetchCurrentUser: mockFetchCurrentUser,
  fetchCurrentUserMenus: mockFetchCurrentUserMenus,
}));

vi.mock('@/components', () => ({
  AvatarDropdown: () => null,
  DocLink: () => null,
  ErrorBoundary: ({ children }: any) => children,
  Footer: () => null,
  OfflineBanner: () => null,
  VersionDropdown: () => null,
}));

vi.mock('@ant-design/pro-components', () => ({
  SettingDrawer: () => null,
}));

vi.mock('@ant-design/icons', () => ({
  ApartmentOutlined: () => null,
  FileSearchOutlined: () => null,
  HomeOutlined: () => null,
  LinkOutlined: () => null,
  MenuOutlined: () => null,
  SafetyOutlined: () => null,
  SettingOutlined: () => null,
  TeamOutlined: () => null,
  UserOutlined: () => null,
}));

vi.mock('./requestErrorConfig', () => ({
  errorConfig: {},
}));

vi.mock('../config/defaultSettings', () => ({
  default: { navTheme: 'light' },
}));

describe('app getInitialState', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockHistory.location = {
      pathname: '/welcome',
      search: '',
      hash: '',
    };
  });

  it('should fetch currentUser when not on login page', async () => {
    const { getInitialState } = await import('./app');
    mockFetchCurrentUser.mockResolvedValue({
      realName: 'Test User',
      roles: ['ROLE_ADMIN'],
    });

    const state = await getInitialState();

    expect(mockFetchCurrentUser).toHaveBeenCalled();
    expect(state.currentUser).toEqual({
      realName: 'Test User',
      roles: ['ROLE_ADMIN'],
    });
    expect(state.settingDrawerOpen).toBe(false);
    expect(state.fetchUserInfo).toBeDefined();
  });

  it('should redirect to login when currentUser fetch fails (401)', async () => {
    const { getInitialState } = await import('./app');
    mockFetchCurrentUser.mockRejectedValue(new Error('401 Unauthorized'));

    const state = await getInitialState();

    expect(mockReplace).toHaveBeenCalledWith(
      expect.stringContaining('/user/login?redirect='),
    );
    expect(state.currentUser).toBeUndefined();
  });

  it('should not fetch currentUser on login page', async () => {
    const { getInitialState } = await import('./app');
    mockHistory.location = {
      pathname: '/user/login',
      search: '',
      hash: '',
    };

    const state = await getInitialState();

    expect(mockFetchCurrentUser).not.toHaveBeenCalled();
    expect(state.currentUser).toBeUndefined();
    expect(state.fetchUserInfo).toBeDefined();
  });

  it('should encode redirect path correctly on 401', async () => {
    const { getInitialState } = await import('./app');
    mockHistory.location = {
      pathname: '/admin/users',
      search: '?page=2',
      hash: '#section',
    };
    mockFetchCurrentUser.mockRejectedValue(new Error('401'));

    await getInitialState();

    expect(mockReplace).toHaveBeenCalledWith(
      `/user/login?redirect=${encodeURIComponent('/admin/users?page=2#section')}`,
    );
  });

  it('should include default settings in initial state', async () => {
    const { getInitialState } = await import('./app');
    mockFetchCurrentUser.mockResolvedValue({ realName: 'User' });

    const state = await getInitialState();

    expect(state.settings).toEqual({ navTheme: 'light' });
  });

  it('fetchUserInfo should return user data on success', async () => {
    const { getInitialState } = await import('./app');
    mockFetchCurrentUser.mockResolvedValue({
      realName: 'Fetched User',
      roles: ['ROLE_USER'],
    });

    const state = await getInitialState();

    const user = await state.fetchUserInfo?.();
    expect(user).toEqual({
      realName: 'Fetched User',
      roles: ['ROLE_USER'],
    });
  });

  it('should render backend menu names without React Intl lookup', async () => {
    const { layout } = await import('./app');
    mockFetchCurrentUserMenus.mockResolvedValue([
      {
        name: '系统管理',
        path: '/system',
        icon: 'system',
        children: [{ name: '用户管理', path: '/system/users' }],
      },
    ]);

    const layoutConfig = layout({
      initialState: { settings: {} },
      setInitialState: vi.fn(),
    } as any);
    const menuData = await (layoutConfig.menu as any).request();

    expect(layoutConfig.menu).toMatchObject({ locale: false });
    expect(menuData[0]).toMatchObject({
      name: '系统管理',
      locale: false,
      children: [{ name: '用户管理', locale: false }],
    });
    expect(menuData[0].icon).toBeDefined();
  });
});
