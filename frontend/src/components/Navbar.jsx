"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { authService } from "@/services/authService";
import { isAuthenticated, getCurrentUser, clearAuth } from "@/lib/api";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState(null);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    // Check authentication status
    setIsAuth(isAuthenticated());
    
    // Get user from localStorage
    const userData = getCurrentUser();
    if (userData) {
      setUser(userData);
    }
  }, []);

  const handleLogout = () => {
    clearAuth();
    setUser(null);
    setIsAuth(false);
    router.push("/login");
  };

  // Don't show navbar on login/register pages
  if (pathname === "/login" || pathname === "/register") {
    return null;
  }

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href={isAuth ? "/dashboard" : "/"} className="text-2xl font-bold">
              Task Manager
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuth && user ? (
              <>
                <span className="text-sm">Welcome, <span className="font-semibold">{user.name}</span></span>
                <Link href="/dashboard" className="hover:bg-blue-700 px-3 py-2 rounded transition">
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition font-medium"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="hover:bg-blue-700 px-3 py-2 rounded transition">
                  Login
                </Link>
                <Link href="/register" className="hover:bg-blue-700 px-3 py-2 rounded transition">
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            {isAuth && user ? (
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 px-3 py-2 rounded text-sm font-medium"
              >
                Logout
              </button>
            ) : (
              <Link href="/login" className="hover:bg-blue-700 px-3 py-2 rounded">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
