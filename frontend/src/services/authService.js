import { apiCall, setAuth } from "@/lib/api";

/**
 * Auth Service - Handles all authentication related API calls
 */

export const authService = {
  /**
   * Register a new user
   */
  async register(name, email, password) {
    try {
      const response = await apiCall("/auth/register", {
        method: "POST",
        body: { name, email, password },
        includeAuth: false,
      });

      console.log("Register response:", response);

      if (response.success) {
        setAuth(response.token, response.user);
      }

      return response;
    } catch (error) {
      console.error("Register error:", error);
      throw error;
    }
  },

  /**
   * Login user with email and password
   */
  async login(email, password) {
    try {
      const response = await apiCall("/auth/login", {
        method: "POST",
        body: { email, password },
        includeAuth: false,
      });

      console.log("Login response:", response);

      if (response.success) {
        setAuth(response.token, response.user);
      }

      return response;
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  },

  /**
   * Get current user profile
   */
  async getProfile() {
    try {
      const response = await apiCall("/auth/profile", {
        method: "GET",
        includeAuth: true,
      });

      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Logout user (client-side only, clears localStorage)
   */
  logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },
};
