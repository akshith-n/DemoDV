"use client";

import { GraduationCap, User, Home } from "lucide-react"; // ✅ Home icon add chesam
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-blue-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => (window.location.href = "/")}>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center animate-pulse-soft">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              11+ SmartPrep
            </span>
          </div>

          {/* Links */}
          <div className="hidden md:flex items-center gap-6">
            <a href="/" className="hover:text-blue-600 transition-colors font-medium flex items-center gap-1">
              <Home className="h-4 w-4" /> Home
            </a>
            <a href="/schools" className="hover:text-blue-600 transition-colors font-medium">
              Schools
            </a>
            <a href="/regions" className="hover:text-blue-600 transition-colors font-medium">
              Region Profile
            </a>
            <a href="/practice" className="hover:text-blue-600 transition-colors font-medium">
              Practice Tests
            </a>
            <a href="/resources" className="hover:text-blue-600 transition-colors font-medium">
              Resources
            </a>
            <a href="/tutors" className="hover:text-blue-600 transition-colors font-medium">
              Tutors
            </a>
            <Button
              variant="outline"
              className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white rounded-full"
              onClick={() => (window.location.href = "/auth/login")}
            >
              Sign In
            </Button>
            <Button
              className="bg-blue-600 hover:bg-blue-700 rounded-full"
              onClick={() => (window.location.href = "/auth/signup")}
            >
              Get Started
            </Button>
          </div>

          {/* Profile */}
          <div className="flex items-center gap-2 ml-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => (window.location.href = "/profile")}
              className="text-blue-600 hover:bg-blue-50 rounded-full"
            >
              <User className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
