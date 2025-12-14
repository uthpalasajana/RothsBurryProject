"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);
  const [isBlogOpen, setIsBlogOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isMobileMenuOpen && !e.target.closest(".mobile-menu")) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [isMobileMenuOpen]);

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "bg-[#0A3D62] shadow-lg" : "bg-[#0A3D62]"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Left: Logo & Brand Name */}
          <div className="flex items-center">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
                <span className="text-white font-bold text-xl">R</span>
              </div>
              <span className="text-white font-bold text-xl tracking-tight">
                Rothsbery
              </span>
            </div>
          </div>

          {/* Center: Navigation Links - Desktop */}
          <div className="hidden lg:flex items-center justify-center flex-1 max-w-2xl">
            <div className="flex items-center space-x-8">
              <Link
                href="/"
                className="text-gray-300 hover:text-white transition-colors duration-200 font-medium text-sm"
              >
                Home
              </Link>

              {/* Courses Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsCoursesOpen(!isCoursesOpen)}
                  onMouseEnter={() => setIsCoursesOpen(true)}
                  onMouseLeave={() => setIsCoursesOpen(false)}
                  className="flex items-center text-gray-300 hover:text-white transition-colors duration-200 font-medium text-sm"
                >
                  Courses
                  <svg
                    className={`ml-1 h-4 w-4 transition-transform duration-200 ${
                      isCoursesOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {isCoursesOpen && (
                  <div
                    onMouseEnter={() => setIsCoursesOpen(true)}
                    onMouseLeave={() => setIsCoursesOpen(false)}
                    className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 z-20 animate-fadeIn"
                  >
                    <Link
                      href="/courses/web-dev"
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150 text-sm"
                    >
                      Web Development
                    </Link>
                    <Link
                      href="/courses/data-science"
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150 text-sm"
                    >
                      Data Science
                    </Link>
                    <Link
                      href="/courses/design"
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150 text-sm"
                    >
                      UI/UX Design
                    </Link>
                    <Link
                      href="/courses/business"
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150 text-sm"
                    >
                      Business
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/aboutus"
                className="text-gray-300 hover:text-white transition-colors duration-200 font-medium text-sm"
              >
                About Us
              </Link>

              {/* Blog Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsBlogOpen(!isBlogOpen)}
                  onMouseEnter={() => setIsBlogOpen(true)}
                  onMouseLeave={() => setIsBlogOpen(false)}
                  className="flex items-center text-gray-300 hover:text-white transition-colors duration-200 font-medium text-sm"
                >
                  Blog
                  <svg
                    className={`ml-1 h-4 w-4 transition-transform duration-200 ${
                      isBlogOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {isBlogOpen && (
                  <div
                    onMouseEnter={() => setIsBlogOpen(true)}
                    onMouseLeave={() => setIsBlogOpen(false)}
                    className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 z-20 animate-fadeIn"
                  >
                    <Link
                      href="/blog/all"
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150 text-sm"
                    >
                      All Articles
                    </Link>
                    <Link
                      href="/blog/tutorials"
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150 text-sm"
                    >
                      Tutorials
                    </Link>
                    <Link
                      href="/blog/insights"
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150 text-sm"
                    >
                      Industry Insights
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/contact"
                className="text-gray-300 hover:text-white transition-colors duration-200 font-medium text-sm"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Right: CTA Button - Desktop */}
          <div className="hidden lg:block">
            <button className="group relative px-6 py-3 font-medium text-sm rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg">
              <span className="flex items-center">
                Join with Rothsburry
                <svg
                  className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-300 hover:text-white p-2"
              aria-label="Toggle menu"
            >
              <div className="w-6 h-6 flex flex-col justify-center items-center">
                <span
                  className={`block h-0.5 w-6 bg-current transform transition-all duration-300 ${
                    isMobileMenuOpen
                      ? "rotate-45 translate-y-1.5"
                      : "-translate-y-1"
                  }`}
                ></span>
                <span
                  className={`block h-0.5 w-6 bg-current transition-all duration-300 ${
                    isMobileMenuOpen ? "opacity-0" : "opacity-100"
                  }`}
                ></span>
                <span
                  className={`block h-0.5 w-6 bg-current transform transition-all duration-300 ${
                    isMobileMenuOpen
                      ? "-rotate-45 -translate-y-1.5"
                      : "translate-y-1"
                  }`}
                ></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="mobile-menu lg:hidden bg-[#0A3D62] border-t border-blue-800/50">
            <div className="py-4 px-2 space-y-1">
              <Link
                href="/"
                className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-blue-800/30 rounded-lg transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>

              <div className="px-4 py-3">
                <div className="text-gray-300 font-medium mb-2">Courses</div>
                <div className="pl-4 space-y-2">
                  <Link
                    href="/courses/web-dev"
                    className="block py-2 text-gray-400 hover:text-white transition-colors duration-200"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Web Development
                  </Link>
                  <Link
                    href="/courses/data-science"
                    className="block py-2 text-gray-400 hover:text-white transition-colors duration-200"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Data Science
                  </Link>
                  <Link
                    href="/courses/design"
                    className="block py-2 text-gray-400 hover:text-white transition-colors duration-200"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    UI/UX Design
                  </Link>
                  <Link
                    href="/courses/business"
                    className="block py-2 text-gray-400 hover:text-white transition-colors duration-200"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Business
                  </Link>
                </div>
              </div>

              <Link
                href="/about"
                className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-blue-800/30 rounded-lg transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About Us
              </Link>

              <div className="px-4 py-3">
                <div className="text-gray-300 font-medium mb-2">Blog</div>
                <div className="pl-4 space-y-2">
                  <Link
                    href="/blog/all"
                    className="block py-2 text-gray-400 hover:text-white transition-colors duration-200"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    All Articles
                  </Link>
                  <Link
                    href="/blog/tutorials"
                    className="block py-2 text-gray-400 hover:text-white transition-colors duration-200"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Tutorials
                  </Link>
                  <Link
                    href="/blog/insights"
                    className="block py-2 text-gray-400 hover:text-white transition-colors duration-200"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Industry Insights
                  </Link>
                </div>
              </div>

              <Link
                href="/contact"
                className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-blue-800/30 rounded-lg transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </Link>

              <div className="pt-4 px-4">
                <button className="w-full px-6 py-3 font-medium text-sm rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white transition-all duration-300">
                  <span className="flex items-center justify-center">
                    Try Whitespace free
                    <svg
                      className="ml-2 h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Custom animations */}
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;