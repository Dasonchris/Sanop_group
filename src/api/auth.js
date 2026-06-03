const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
};

function parseResponse(response) {
  if (!response.ok) {
    return response.json().then((body) => {
      throw new Error(body?.message || 'API request failed');
    });
  }
  return response.json();
}

export async function loginApi(username, password) {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: DEFAULT_HEADERS,
    credentials: 'include',
    body: JSON.stringify({ username, password }),
  });
  return parseResponse(response);
}

export async function refreshSessionApi() {
  const response = await fetch('/api/auth/refresh', {
    method: 'POST',
    headers: DEFAULT_HEADERS,
    credentials: 'include',
  });
  return parseResponse(response);
}

export async function logoutApi() {
  const response = await fetch('/api/auth/logout', {
    method: 'POST',
    credentials: 'include',
  });
  return parseResponse(response);
}
