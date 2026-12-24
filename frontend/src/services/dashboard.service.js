const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
).replace(/\/$/, '');

// GET /api/dashboard
export const getDashboardStats = async () => {
  const response = await fetch(`${API_BASE_URL}/dashboard`);
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    throw new Error(
      payload?.message || `Failed to load dashboard stats (${response.status})`
    );
  }

  return {
    total: payload.total ?? 0,
    pending: payload.pending ?? 0,
    inProgress: payload.inProgress ?? 0,
    resolved: payload.resolved ?? 0,
  };
};
