/**
 * Shared API client for Afterclass-Super FastAPI backend.
 * Requests go through Next.js rewrites (/api/v1/* -> AFTERCLASS_API_URL/api/v1/*)
 * so there are zero CORS issues in dev or production.
 */

async function request(path, options = {}) {
  const res = await fetch(path, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const payload = await res.json().catch(() => null);
  if (!res.ok) {
    const message =
      payload?.error ||
      payload?.detail ||
      `Request failed (${res.status})`;
    const err = new Error(typeof message === 'string' ? message : JSON.stringify(message));
    err.status = res.status;
    err.payload = payload;
    throw err;
  }

  return payload;
}

export const afterclassApi = {
  health: () => request('/api/health'),
  getClubs: (campusId = 'auk') => request(`/api/v1/clubs?campus_id=${encodeURIComponent(campusId)}`),
  getEvents: (campusId = 'auk') => request(`/api/v1/events?campus_id=${encodeURIComponent(campusId)}`),
  getNotices: (campusId = 'auk') => request(`/api/v1/notices?campus_id=${encodeURIComponent(campusId)}`),
  getDhandaListings: (campusId = 'auk') => request(`/api/v1/dhanda/listings?campus_id=${encodeURIComponent(campusId)}`),
  getForms: (campusId = 'auk') => request(`/api/v1/forms?campus_id=${encodeURIComponent(campusId)}`),
  registerDhanda: (data) =>
    request('/api/v1/dhanda/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  verifyDhandaRegistration: (email, token) =>
    request('/api/v1/dhanda/register/verify', {
      method: 'POST',
      body: JSON.stringify({ email, token }),
    }),
};
