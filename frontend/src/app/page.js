"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Home() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
    // Check if user is authenticated by checking token in localStorage
    const token = localStorage.getItem("token");
    if (token) {
      setIsAuthenticated(true);
      router.push("/dashboard");
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center px-4">
      <div className="text-center max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Task Management System
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8">
            Organize your tasks efficiently and boost your productivity
          </p>
          <p className="text-lg text-blue-200 mb-12">
            Manage your tasks, collaborate with your team, and stay organized with our
            powerful task management solution.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white bg-opacity-10 rounded-lg p-6 backdrop-blur-sm">
            <div className="text-3xl mb-3">✓</div>
            <h3 className="text-white font-semibold text-lg mb-2">Easy Task Creation</h3>
            <p className="text-blue-100">Create tasks quickly with titles, descriptions, and priority levels</p>
          </div>

          <div className="bg-white bg-opacity-10 rounded-lg p-6 backdrop-blur-sm">
            <div className="text-3xl mb-3">📊</div>
            <h3 className="text-white font-semibold text-lg mb-2">Track Progress</h3>
            <p className="text-blue-100">Monitor task status and keep track of your productivity</p>
          </div>

          <div className="bg-white bg-opacity-10 rounded-lg p-6 backdrop-blur-sm">
            <div className="text-3xl mb-3">👥</div>
            <h3 className="text-white font-semibold text-lg mb-2">Admin Panel</h3>
            <p className="text-blue-100">Admins can manage users and view all tasks across the system</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/login"
            className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition shadow-lg"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="px-8 py-4 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-400 transition shadow-lg border-2 border-white"
          >
            Register
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-16 text-blue-200 text-sm">
          <p>Secure • Fast • Reliable</p>
        </div>
      </div>
    </div>
  );
}
