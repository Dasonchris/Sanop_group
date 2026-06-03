import { fetchWithRefresh } from './fetchWithRefresh.js';

export async function fetchAdminActivities() {
  const response = await fetchWithRefresh('/api/admin/activities', { method: 'GET' });
  if (!response.ok) {
    throw new Error('Unable to load admin activity.');
  }
  return response.json();
}
