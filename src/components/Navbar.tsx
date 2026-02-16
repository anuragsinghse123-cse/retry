import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Bell, ChevronDown, Menu } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import clsx from 'clsx';

interface NavbarProps {
  sidebarCollapsed: boolean;
  onMenuClick?: () => void;
}

export function Navbar({ sidebarCollapsed, onMenuClick }: NavbarProps) {
  const [searchFocused, setSearchFocused] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifications] = useState(3);

  return (
    <header
      className={clsx(
        'sticky top-0 z-30 h-16 rounded-3xl mx-2 mt-2 mb-0',
        'backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10',
        'flex items-center justify-between gap-4 px-4 transition-all duration-300',
        sidebarCollapsed ? 'md:ml-[72px]' : 'md:ml-[240px]'
      )}
    >
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <button
          type="button"
          onClick={onMenuClick}
          className="md:hidden p-2 rounded-2xl hover:bg-white/20"
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6 text-slate-600 dark:text-slate-400" />
        </button>
        <Link
          to="/"
          className="md:hidden font-bold text-lg text-slate-800 dark:text-white"
        >
          SocietyHub
        </Link>
        <div
          className={clsx(
            'flex-1 max-w-md flex items-center gap-2 px-4 py-2 rounded-3xl border transition-all duration-200',
            searchFocused
              ? 'border-neon-cyan/50 bg-white/20 dark:bg-black/20 shadow-soft'
              : 'border-white/20 dark:border-white/10 bg-white/5 dark:bg-black/5'
          )}
        >
          <Search className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
          <input
            type="search"
            placeholder="Search societies, events..."
            className="flex-1 min-w-0 bg-transparent border-none outline-none text-slate-700 dark:text-slate-300 placeholder:text-slate-500 dark:placeholder:text-slate-400 text-sm"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <button
          type="button"
          className="relative p-2 rounded-3xl hover:bg-white/20 dark:hover:bg-white/10 transition-colors"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5 text-slate-600 dark:text-slate-400" />
          {notifications > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
          )}
        </button>
        <div className="relative">
          <button
            type="button"
            onClick={() => setProfileOpen((o) => !o)}
            className="flex items-center gap-2 px-3 py-2 rounded-3xl hover:bg-white/20 dark:hover:bg-white/10 transition-colors"
          >
            <div className="w-8 h-8 rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center text-white font-semibold text-sm">
              JD
            </div>
            <ChevronDown className="w-4 h-4 text-slate-500 dark:text-slate-400 hidden sm:block" />
          </button>
          {profileOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                aria-hidden
                onClick={() => setProfileOpen(false)}
              />
              <div className="absolute right-0 top-full mt-2 py-2 w-48 rounded-3xl backdrop-blur-xl bg-white/20 dark:bg-black/20 border border-white/20 dark:border-white/10 shadow-soft z-50">
                <Link
                  to="/profile"
                  className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-white/20"
                  onClick={() => setProfileOpen(false)}
                >
                  Profile
                </Link>
                <button
                  type="button"
                  className="block w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-white/20"
                  onClick={() => setProfileOpen(false)}
                >
                  Sign out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
