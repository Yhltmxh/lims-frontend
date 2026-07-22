import { useEffect, useRef } from 'react';
import { fetchCurrentUser } from '@/services/authentication';

type Props = {
  currentUser?: API.UserInfoVO;
  onChange: (user: API.UserInfoVO) => void;
};

const authorizationSignature = (user?: API.UserInfoVO) =>
  JSON.stringify({
    permissions: [...(user?.permissions ?? [])].sort(),
    roles: [...(user?.roles ?? [])].sort(),
    nextPermissionBoundary: user?.nextPermissionBoundary ?? null,
  });

export const permissionStateKey = authorizationSignature;

export default function PermissionStateSync({ currentUser, onChange }: Props) {
  const signature = authorizationSignature(currentUser);
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    if (!currentUser?.userId) return;
    let disposed = false;
    let refreshing = false;

    const refresh = async () => {
      if (refreshing) return;
      refreshing = true;
      try {
        const latest = await fetchCurrentUser();
        if (!disposed && authorizationSignature(latest) !== signature) {
          onChangeRef.current(latest);
        }
      } catch {
        // Authentication failures are handled by the global request interceptor.
      } finally {
        refreshing = false;
      }
    };

    const interval = window.setInterval(() => void refresh(), 60_000);
    const onFocus = () => void refresh();
    window.addEventListener('focus', onFocus);

    let boundaryTimer: number | undefined;
    if (currentUser.nextPermissionBoundary) {
      const delay = new Date(currentUser.nextPermissionBoundary).getTime() - Date.now() + 1_100;
      boundaryTimer = window.setTimeout(
        () => void refresh(),
        Math.max(0, Math.min(delay, 2_147_483_647)),
      );
    }

    return () => {
      disposed = true;
      window.clearInterval(interval);
      if (boundaryTimer !== undefined) window.clearTimeout(boundaryTimer);
      window.removeEventListener('focus', onFocus);
    };
  }, [currentUser?.nextPermissionBoundary, currentUser?.userId, signature]);

  return null;
}
