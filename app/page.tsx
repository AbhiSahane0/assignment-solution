"use client";

import {
  Lock,
  Search,
  Database,
  Calendar,
  HelpCircle,
  LogIn,
} from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Next router
  const router = useRouter();

  // Keeping the signin simple
  const handleSubmit = (e: { preventDefault: () => void }) => {
    e.preventDefault();

    if (email === "test@test.com" && password === "test1234") {
      router.push("/economicMonitor");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      <nav className="bg-indigo-950 px-4 sm:px-6 py-3 sm:py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded flex items-center justify-center">
              <Database className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-950" />
            </div>
            <div className="text-white">
              <div className="font-bold text-base sm:text-lg">IndiaDataHub</div>
              <div className="text-xs text-gray-300 hidden sm:block">
                Data | Analytics | Intelligence
              </div>
            </div>
          </div>

          {/* Search Bar - Hidden on small screens */}
          <div className="hidden lg:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search for data and analytics"
                className="w-full pl-10 pr-20 py-2 rounded bg-indigo-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 px-3 py-1 text-sm text-indigo-300 hover:text-white cursor-pointer">
                Search
              </button>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-3 sm:space-x-4 lg:space-x-6 text-white text-sm">
            <button className="hidden md:flex items-center space-x-1 hover:text-gray-300 cursor-pointer">
              <span>Database</span>
              <span className="text-xs">▼</span>
            </button>
            <button className="hidden md:flex items-center space-x-1 hover:text-gray-300 cursor-pointer">
              <Calendar className="w-4 h-4" />
              <span className="hidden lg:inline">Calendar</span>
            </button>
            <button className="hidden sm:flex items-center space-x-1 hover:text-gray-300 cursor-pointer">
              <HelpCircle className="w-4 h-4" />
              <span className="hidden lg:inline">Help</span>
            </button>
            <button className="flex items-center space-x-1 hover:text-gray-300 cursor-pointer">
              <LogIn className="w-4 h-4" />
              <span>Login</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4">
        <div className="w-full max-w-md">
          {/* Lock Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-indigo-950 rounded-full flex items-center justify-center">
              <Lock className="w-8 h-8 text-white" />
            </div>
          </div>

          {/* Sign in Title */}
          <h1 className="text-3xl font-normal text-center text-gray-800 mb-8">
            Sign in
          </h1>

          {/* Sign in Form */}
          <div className="space-y-4">
            <div>
              <input
                type="email"
                placeholder="Email Address *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div>
              <input
                type="password"
                placeholder="Password *"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-indigo-950 text-white py-3 rounded font-medium hover:bg-indigo-900 transition-colors cursor-pointer"
            >
              Sign In
            </button>
          </div>

          {/* Links */}
          <div className="flex justify-center space-x-4 mt-6 text-sm">
            <a href="#" className="text-indigo-700 hover:underline">
              Forgot password?
            </a>
            <span className="text-gray-400">|</span>
            <a href="#" className="text-indigo-700 hover:underline">
              Don&apos;t have an account? Sign Up
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
