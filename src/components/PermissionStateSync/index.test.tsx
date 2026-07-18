import { fireEvent, render, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchCurrentUser } from '@/services/authentication';
import PermissionStateSync from './index';

vi.mock('@/services/authentication', () => ({
  fetchCurrentUser: vi.fn(),
}));

const fetchCurrentUserMock = vi.mocked(fetchCurrentUser);

describe('PermissionStateSync', () => {
  beforeEach(() => {
    fetchCurrentUserMock.mockReset();
  });

  it('refreshes authorization state when the window regains focus', async () => {
    const currentUser = {
      userId: 2,
      username: 'liming',
      permissions: ['organize:dept:list'],
      roles: [],
    };
    const latest = {
      ...currentUser,
      permissions: ['organize:dept:add', 'organize:dept:list'],
    };
    fetchCurrentUserMock.mockResolvedValue(latest);
    const onChange = vi.fn();

    render(<PermissionStateSync currentUser={currentUser} onChange={onChange} />);
    fireEvent.focus(window);

    await waitFor(() => expect(onChange).toHaveBeenCalledWith(latest));
  });

  it('does not update state when authorization is unchanged', async () => {
    const currentUser = {
      userId: 2,
      username: 'liming',
      permissions: ['organize:dept:list'],
      roles: [],
    };
    fetchCurrentUserMock.mockResolvedValue(currentUser);
    const onChange = vi.fn();

    render(<PermissionStateSync currentUser={currentUser} onChange={onChange} />);
    fireEvent.focus(window);

    await waitFor(() => expect(fetchCurrentUserMock).toHaveBeenCalled());
    expect(onChange).not.toHaveBeenCalled();
  });
});
