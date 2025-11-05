import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();
  const appName = process.env.REACT_APP_NAME || 'AI Code Reviewer';
  const appVersion = process.env.REACT_APP_VERSION || '1.0.0';

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="bg-linear-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <Link
            to="/"
            className="flex items-center space-x-3 group transition-all duration-300 hover:scale-105"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary-500 blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <div className="relative bg-linear-to-br from-primary-500 to-primary-600 p-2.5 rounded-lg shadow-glow">
                <svg
                  className="w-7 h-7 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  />
                </svg>
              </div>
            </div>

            <div className="flex flex-col">
              <h1 className="text-xl font-bold bg-linear-to-r from-white to-slate-300">
                {appName}
              </h1>
              <p className="text-xs text-slate-400">
                Powered by Gemini AI
              </p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${isActive('/')
                  ? 'bg-primary-600 text-white shadow-glow'
                  : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
            >
              <span className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <span>Analyzer</span>
              </span>
            </Link>

            <Link
              to="/history"
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${isActive('/history')
                  ? 'bg-primary-600 text-white shadow-glow'
                  : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
            >
              <span className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>History</span>
              </span>
            </Link>
          </nav>

          {/* Version Badge */}
          <div className="hidden lg:flex items-center space-x-3">
            <div className="flex items-center space-x-2 px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-xs font-mono text-slate-300">v{appVersion}</span>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav className="md:hidden mt-4 pt-4 border-t border-slate-700 flex space-x-2">
          <Link
            to="/"
            className={`flex-1 px-4 py-2 rounded-lg font-medium text-center transition-all duration-200 ${isActive('/')
                ? 'bg-primary-600 text-white shadow-glow'
                : 'text-slate-300 bg-slate-800 hover:bg-slate-700'
              }`}
          >
            Analyzer
          </Link>
          <Link
            to="/history"
            className={`flex-1 px-4 py-2 rounded-lg font-medium text-center transition-all duration-200 ${isActive('/history')
                ? 'bg-primary-600 text-white shadow-glow'
                : 'text-slate-300 bg-slate-800 hover:bg-slate-700'
              }`}
          >
            History
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;