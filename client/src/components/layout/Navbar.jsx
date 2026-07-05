import { Bell, LogOut, Menu, Search, Sparkles, UserCircle } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth.js';
import Button from '../ui/Button.jsx';

/**
 * Top navigation bar shared by authenticated dashboard screens.
 */
export default function Navbar({ onMenuClick }) {
  const { isAuthenticated, logout, user } = useAuth();
  const location = useLocation();
  const pageLabel = location.pathname.split('/').filter(Boolean)[0] || 'dashboard';

  return (
    <header className="sticky top-0 z-30 border-b border-white/80 bg-white/80 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="grid h-10 w-10 place-items-center rounded-md text-slate-600 transition hover:bg-slate-100 lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu size={21} />
          </button>
          <Link to="/" className="flex items-center gap-2 font-bold text-slate-950">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-ocean text-white shadow-lg shadow-blue-900/20">
              <Sparkles size={18} />
            </span>
            <span className="hidden sm:inline">StudySprint Pro</span>
          </Link>
          <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-xs font-bold capitalize text-slate-600 md:inline-flex">
            {pageLabel}
          </span>
        </div>

        <label className="hidden h-10 min-w-0 max-w-xl flex-1 items-center gap-2 rounded-md border border-slate-200 bg-white/90 px-3 text-slate-500 shadow-sm transition focus-within:border-ocean focus-within:ring-4 focus-within:ring-blue-100 md:flex">
          <Search size={18} />
          <input
            className="h-full min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
            placeholder="Search projects, tasks, notes"
            type="search"
          />
        </label>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-md text-slate-600 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean"
            aria-label="View notifications"
          >
            <Bell size={20} />
          </button>
          <div className="hidden items-center gap-2 rounded-md border border-slate-200 bg-white/90 px-3 py-2 shadow-sm sm:flex">
            <UserCircle size={20} className="text-ocean" />
            <span className="max-w-32 truncate text-sm font-semibold text-slate-700">
              {user?.name || 'Student'}
            </span>
          </div>
          {isAuthenticated ? <Button icon={LogOut} onClick={logout} size="sm" variant="ghost" /> : null}
        </div>
      </div>
    </header>
  );
}
