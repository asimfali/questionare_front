const BASE = '/api/v1/accounts'

export const authApi = {
  login: (email, password) =>
    fetch(`${BASE}/login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    }).then(r => r.json()),

  register: (email, password, role_code = 'customer') =>
    fetch(`${BASE}/register/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, role_code }),
    }).then(r => r.json()),

  confirmEmail: (email, code) =>
    fetch(`${BASE}/confirm-email/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, code }),
    }).then(r => r.json()),

  verify2fa: (temp_token, code) =>
    fetch(`${BASE}/2fa/verify/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ temp_token, code }),
    }).then(r => r.json()),

  profile: (token) =>
    fetch(`${BASE}/profile/`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then(r => r.json()),
}