"use client";

import { useState } from "react";
import { taskService } from "@/services/taskService";
import EditTaskModal from "@/components/EditTaskModal";

export default function TaskTable({ tasks, onTasksChange, loading }) {
  const [editingTask, setEditingTask] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [error, setError] = useState("");

  const handleDelete = async (taskId) => {
    if (!confirm("Are you sure you want to delete this task?")) {
      return;
    }

    setDeleting(taskId);
    setError("");

    try {
      const response = await taskService.deleteTask(taskId);
      if (response.success) {
        onTasksChange();
      } else {
        setError(response.message || "Failed to delete task");
      }
    } catch (err) {
      setError(err.message || "Failed to delete task");
    } finally {
      setDeleting(null);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case "high":
        return "bg-red-100 text-red-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "low":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "in-progress":
        return "bg-blue-100 text-blue-800";
      case "pending":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p className="mt-2 text-gray-800">Loading tasks...</p>
      </div>
    );
  }

  if (!tasks || tasks.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md text-center">
        <p className="text-gray-700">No tasks yet. Create your first task!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-x-auto">
      {error && (
        <div className="p-4 bg-red-100 text-red-700">
          {error}
        </div>
      )}

      {editingTask && (
        <EditTaskModal
          task={editingTask}
          onClose={() => setEditingTask(null)}
          onTaskUpdated={() => {
            setEditingTask(null);
            onTasksChange();
          }}
        />
      )}

      <table className="w-full">
        <thead className="bg-gray-100 border-b">
          <tr>
            <th className="px-6 py-3 text-left text-sm text-black  font-semibold">Title</th>
            <th className="px-6 py-3 text-left text-sm  text-black font-semibold">Description</th>
            <th className="px-6 py-3 text-left text-sm  text-black font-semibold">Status</th>
            <th className="px-6 py-3 text-left text-sm text-black  font-semibold">Priority</th>
            <th className="px-6 py-3 text-left text-sm  text-black font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task._id} className="border-b hover:bg-gray-50">
              <td className="px-6 py-4 text-sm font-medium text-gray-900">{task.title}</td>
              <td className="px-6 py-4 text-sm text-gray-800">
                {task.description || "-"}
              </td>
              <td className="px-6 py-4 text-sm">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(task.status)}`}>
                  {task.status || "Pending"}
                </span>
              </td>
              <td className="px-6 py-4 text-sm">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPriorityColor(task.priority)}`}>
                  {task.priority || "Medium"}
                </span>
              </td>
              <td className="px-6 py-4 text-sm">
                <button
                  onClick={() => setEditingTask(task)}
                  className="text-blue-600 hover:text-blue-800 mr-4 font-medium"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(task._id)}
                  disabled={deleting === task._id}
                  className="text-red-600 hover:text-red-800 font-medium disabled:text-gray-400"
                >
                  {deleting === task._id ? "Deleting..." : "Delete"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
