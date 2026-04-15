const BASE = '/api/v1/questionnaire'

export const questionnaireApi = {
  list: () =>
    fetch(`${BASE}/`).then(r => r.json()),

  getForm: (slug) =>
    fetch(`${BASE}/${slug}/`).then(r => r.json()),

  respond: (slug, data, token = null) =>
    fetch(`${BASE}/${slug}/respond/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(data),
    }).then(r => r.json()),

  myResponses: (token, params = {}) => {
    const qs = new URLSearchParams(params).toString()
    return fetch(`${BASE}/my/${qs ? '?' + qs : ''}`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then(r => r.json())
  },

  getResponse: (id, token) =>
    fetch(`${BASE}/my/${id}/`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then(r => r.json()),

  copy: (id, token) =>
    fetch(`${BASE}/my/${id}/copy/`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    }).then(r => r.json()),
}