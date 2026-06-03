export async function fetchWithRefresh(input, init = {}) {
  init = { ...init, credentials: 'include' };

  const res = await fetch(input, init);
  if (res.status !== 401) return res;

  // attempt to refresh session
  const refresh = await fetch('/api/auth/refresh', { method: 'POST', credentials: 'include' });
  if (!refresh.ok) {
    throw new Error('Authentication required');
  }

  // retry original request once
  const retry = await fetch(input, init);
  return retry;
}
