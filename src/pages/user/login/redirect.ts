const defaultLoginTarget = '/welcome';

/** Only allow same-origin relative redirects retained after an authentication interruption. */
export const getSafeRedirectUrl = (redirect: string | null): string => {
  if (!redirect?.startsWith('/') || redirect.startsWith('//')) {
    return defaultLoginTarget;
  }

  try {
    const parsed = new URL(redirect, window.location.origin);
    if (parsed.origin !== window.location.origin) return defaultLoginTarget;
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return defaultLoginTarget;
  }
};
