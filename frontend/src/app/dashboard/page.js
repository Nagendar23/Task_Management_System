"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { taskService } from "@/services/taskService";
import { adminService } from "@/services/adminService";
import TaskForm from "@/components/TaskForm";
import TaskTable from "@/components/TaskTable";
import AdminUsersTable from "@/components/AdminUsersTable";
import AdminTasksTable from "@/components/AdminTasksTable";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [adminUsers, setAdminUsers] = useState([]);
  const [adminTasks, setAdminTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tasksLoading, setTasksLoading] = useState(false);
  const [adminLoading, setAdminLoading] = useState(false);
  const [error, setError] = useState("");
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [activeTab, setActiveTab] = useState("tasks"); // tasks, admin
  const [isHydrated, setIsHydrated] = useState(false);

  // Check authentication and load user (only on client)
  useEffect(() => {
    setIsHydrated(true);
    
    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");
    
    if (!token || !userStr) {
      router.push("/login");
      return;
    }

    try {
      const userData = JSON.parse(userStr);
      setUser(userData);
    } catch (e) {
      console.error("Failed to parse user data");
      router.push("/login");
      return;
    }
    
    setLoading(false);
  }, [router]);

  // Fetch user's tasks
  useEffect(() => {
    if (user) {
      fetchTasks();
    }
  }, [user]);

  const fetchTasks = async () => {
    setTasksLoading(true);
    setError("");

    try {
      const response = await taskService.getTasks();
      if (response.success) {
        setTasks(response.tasks || []);
      } else {
        setError(response.message || "Failed to load tasks");
      }
    } catch (err) {
      setError(err.message || "Failed to load tasks");
    } finally {
      setTasksLoading(false);
    }
  };

  // Fetch admin data
  const fetchAdminData = async () => {
    setAdminLoading(true);

    try {
      const [usersResponse, tasksResponse] = await Promise.all([
        adminService.getAllUsers(),
        adminService.getAllTasks(),
      ]);

      if (usersResponse.success) {
        setAdminUsers(usersResponse.users || []);
      }

      if (tasksResponse.success) {
        setAdminTasks(tasksResponse.tasks || []);
      }
    } catch (err) {
      setError(err.message || "Failed to load admin data");
    } finally {
      setAdminLoading(false);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === "admin" && adminUsers.length === 0 && adminTasks.length === 0) {
      fetchAdminData();
    }
  };

  const handleTaskCreated = () => {
    fetchTasks();
    setShowTaskForm(false);
  };

  if (!isHydrated || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-800">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-blue-700 mb-2">Dashboard</h1>
          <p className="text-gray-800">Welcome, {user?.name}!</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 text-red-700 rounded border border-red-300">
            {error}
          </div>
        )}

        {/* User Profile Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600">
            <p className="text-black bold text-xs font-medium mb-2">Full Name</p>
            <p className="text-xl text-black  font-bold">{user?.name}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-600">
            <p className=" text-black text-xs font-medium mb-2">Email</p>
            <p className="text-lg font-semibold text-black  break-all">{user?.email}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-600 flex flex-col justify-between">
            <div>
              <p className="text-gray-700 text-xs font-medium mb-2">Role</p>
              <p className={`text-lg font-bold ${user?.role === "admin" ? "text-purple-600" : "text-blue-600"}`}>
                {user?.role === "admin" ? "Administrator" : "User"}
              </p>
            </div>
            <button
              onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                router.push("/login");
              }}
              className="mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition font-medium text-sm"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <div className="flex gap-4">
            <button
              onClick={() => handleTabChange("tasks")}
              className={`px-4 py-2 font-medium border-b-2 transition ${
                activeTab === "tasks"
                  ? "text-blue-600 border-blue-600"
                  : "text-gray-700 border-transparent hover:text-gray-900"
              }`}
            >
              My Tasks
            </button>
            {user?.role === "admin" && (
              <button
                onClick={() => handleTabChange("admin")}
                className={`px-4 py-2 font-medium border-b-2 transition ${
                  activeTab === "admin"
                    ? "text-blue-600 border-blue-600"
                    : "text-gray-700 border-transparent hover:text-gray-900"
                }`}
              >
                Admin Panel
              </button>
            )}
          </div>
        </div>

        {/* Tasks Tab */}
        {activeTab === "tasks" && (
          <div className="space-y-8">
            {/* Create Task Section */}
            {!showTaskForm ? (
              <button
                onClick={() => setShowTaskForm(true)}
                className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition font-medium"
              >
                + Create New Task
              </button>
            ) : (
              <TaskForm
                onTaskCreated={handleTaskCreated}
                onCancel={() => setShowTaskForm(false)}
              />
            )}

            {/* Tasks Table */}
            <div>
              <h2 className="text-2xl text-black font-bold mb-6">Your Tasks</h2>
              <TaskTable
                tasks={tasks}
                onTasksChange={fetchTasks}
                loading={tasksLoading}
              />
            </div>
          </div>
        )}

        {/* Admin Tab */}
        {activeTab === "admin" && user?.role === "admin" && (
          <div className="space-y-12">
            {/* All Users Section */}
            <div>
              <h2 className="text-2xl text-black  font-bold mb-6">All Users</h2>
              <AdminUsersTable
                users={adminUsers}
                loading={adminLoading}
              />
            </div>

            {/* All Tasks Section */}
            <div>
              <h2 className="text-2xl text-black font-bold mb-6">All Tasks</h2>
              <AdminTasksTable
                tasks={adminTasks}
                loading={adminLoading}
              />
            </div>
          </div>
        )}

        {/* Unauthorized Admin Access */}
        {activeTab === "admin" && user?.role !== "admin" && (
          <div className="bg-red-100 text-red-700 p-6 rounded border border-red-300">
            <p className="font-semibold">Access Denied</p>
            <p>You do not have permission to access the admin panel.</p>
          </div>
        )}
      </div>
    </div>
  );
}
