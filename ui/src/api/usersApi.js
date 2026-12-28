const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
    ...options,
  })

  const contentType = response.headers.get('content-type') || ''
  const body = contentType.includes('application/json')
    ? await response.json()
    : await response.text()

  if (!response.ok) {
    throw new Error(typeof body === 'string' && body ? body : 'The request could not be completed.')
  }

  return body
}

export const usersApi = {
  list: () => request('/users'),
  create: (employee) => request('/users', { method: 'POST', body: JSON.stringify(employee) }),
  update: (id, employee) => request(`/users/${id}`, { method: 'PUT', body: JSON.stringify(employee) }),
  remove: (id) => request(`/users/${id}`, { method: 'DELETE' }),
}
