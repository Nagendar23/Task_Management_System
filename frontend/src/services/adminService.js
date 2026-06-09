import { apiCall } from "@/lib/api";

/**
 * Admin Service - Handles all admin related API calls
 */

export const adminService = {
  /**
   * Fetch all users (admin only)
   */
  async getAllUsers() {
    try {
      const response = await apiCall("/admin/users", {
        method: "GET",
        includeAuth: true,
      });

      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Fetch all tasks across all users (admin only)
   */
  async getAllTasks() {
    try {
      const response = await apiCall("/admin/tasks", {
        method: "GET",
        includeAuth: true,
      });

      return response;
    } catch (error) {
      throw error;
    }
  },
};
