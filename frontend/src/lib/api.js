const API_BASE_URL =
  import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL || '/api'
const ADMIN_TOKEN_KEY = 'ac_service_admin_token'

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.message || 'Request failed')
  }

  return data
}

export function getAdminToken() {
  return localStorage.getItem(ADMIN_TOKEN_KEY)
}

export function setAdminToken(token) {
  localStorage.setItem(ADMIN_TOKEN_KEY, token)
}

export function clearAdminToken() {
  localStorage.removeItem(ADMIN_TOKEN_KEY)
}

export function createApplication(payload) {
  return request('/applications', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function loginAdmin(payload) {
  return request('/admin/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function fetchApplications() {
  return request('/admin/applications', {
    headers: {
      Authorization: `Bearer ${getAdminToken()}`,
    },
  })
}

export function updateApplicationStatus(id, status) {
  return request(`/admin/applications/${id}/status`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${getAdminToken()}`,
    },
    body: JSON.stringify({ status }),
  })
}

export function deleteApplication(id) {
  return request(`/admin/applications/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${getAdminToken()}`,
    },
  })
}
