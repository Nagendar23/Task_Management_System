import { apiCall } from "@/lib/api";

/**
 * Task Service - Handles all task related API calls
 */

export const taskService = {
  /**
   * Fetch all tasks for the current user
   */
  async getTasks() {
    try {
      const response = await apiCall("/tasks", {
        method: "GET",
        includeAuth: true,
      });

      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Fetch a single task by ID
   */
  async getTaskById(taskId) {
    try {
      const response = await apiCall(`/tasks/${taskId}`, {
        method: "GET",
        includeAuth: true,
      });

      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Create a new task
   */
  async createTask(taskData) {
    try {
      const response = await apiCall("/tasks", {
        method: "POST",
        body: taskData,
        includeAuth: true,
      });

      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Update an existing task
   */
  async updateTask(taskId, taskData) {
    try {
      const response = await apiCall(`/tasks/${taskId}`, {
        method: "PUT",
        body: taskData,
        includeAuth: true,
      });

      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Delete a task
   */
  async deleteTask(taskId) {
    try {
      const response = await apiCall(`/tasks/${taskId}`, {
        method: "DELETE",
        includeAuth: true,
      });

      return response;
    } catch (error) {
      throw error;
    }
  },
};
