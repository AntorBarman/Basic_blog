import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar({ searchQuery, setSearchQuery }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-slate-900 text-white sticky top-0 z-50 shadow-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <span className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-lg text-white shadow">
              B
            </span>
            <div>
              <span className="text-xl font-bold tracking-tight text-white">PulseBlog</span>
              <span className="hidden sm:block text-[11px] text-slate-400 -mt-1">
                Tech & Developer Stories
              </span>
            </div>
          </Link>

          {/* Desktop Search Bar */}
          {typeof setSearchQuery === 'function' && (
            <div className="hidden md:flex flex-1 max-w-md mx-4">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search blog posts by title or keyword..."
                className="w-full bg-slate-800 text-slate-100 placeholder-slate-400 text-sm rounded-lg px-4 py-2 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          )}

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium shrink-0">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? 'text-indigo-400 font-semibold' : 'text-slate-300 hover:text-white transition'
              }
            >
              Home
            </NavLink>
            <a href="#posts-section" className="text-slate-300 hover:text-white transition">
              Articles
            </a>
            <a href="#footer-section" className="text-slate-300 hover:text-white transition">
              About
            </a>
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="md:hidden p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Menu & Search */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-slate-800 space-y-3">
            {typeof setSearchQuery === 'function' && (
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search blog posts..."
                className="w-full bg-slate-800 text-slate-100 placeholder-slate-400 text-sm rounded-lg px-3.5 py-2 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            )}
            <div className="flex flex-col space-y-2 text-sm font-medium">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg bg-slate-800 text-white"
              >
                Home
              </Link>
              <a
                href="#posts-section"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300"
              >
                Articles
              </a>
              <a
                href="#footer-section"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300"
              >
                About
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}