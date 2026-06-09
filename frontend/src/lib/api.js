const API_BASE_URL = "http://localhost:8000/api/v1";

/**
 * Fetch wrapper with token handling
 */
export async function apiCall(
  endpoint,
  options = {}
) {
  const {
    method = "GET",
    body = null,
    includeAuth = true,
  } = options;

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  // Add JWT token if authentication is required
  if (includeAuth) {
    const token = localStorage.getItem("token");
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  const config = {
    method,
    headers,
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

    // Check if response is OK
    if (!response.ok) {
      const errorData = await response.json();
      throw {
        status: response.status,
        message: errorData.message || "An error occurred",
        data: errorData,
      };
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
}

/**
 * Get the authorization header for axios or other clients
 */
export function getAuthHeader() {
  const token = localStorage.getItem("token");
  if (token) {
    return {
      Authorization: `Bearer ${token}`,
    };
  }
  return {};
}

/**
 * Clear authentication data
 */
export function clearAuth() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

/**
 * Set authentication data
 */
export function setAuth(token, user) {
  console.log("setAuth called with:", { token: token ? token.substring(0, 50) : 'no token', user });
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
  console.log("After setAuth, localStorage token:", localStorage.getItem("token") ? 'saved' : 'NOT saved');
}

/**
 * Get current user from localStorage
 */
export function getCurrentUser() {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated() {
  return !!localStorage.getItem("token");
}
