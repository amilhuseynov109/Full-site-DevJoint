const API_URL = 'http://localhost:3000';

export const fetchWithAuth = async (endpoint, options = {}, onUnauthorized) => {
  const token = localStorage.getItem('token');

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (response.status === 401) {
      if (onUnauthorized) onUnauthorized();
      throw new Error('Sessiyanın vaxtı bitdi (401). Yenidən daxil olun.');
    }

    if (!response.ok) {
      throw new Error(`Server xətası: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
};