import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Calendar, Sparkles } from 'lucide-react';
import clsx from 'clsx';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/societies', label: 'Societies', icon: Users },
  { path: '/events', label: 'Events', icon: Calendar },
  { path: '/ai', label: 'AI', icon: Sparkles },
];

export function BottomNav() {
  const location = useLocation();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 p-2 rounded-t-3xl backdrop-blur-xl bg-white/10 dark:bg-black/10 border-t border-white/20 dark:border-white/10">
      <div className="flex items-center justify-around gap-1">
        {navItems.map(({ path, label, icon: Icon }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={clsx(
                'flex flex-col items-center gap-1 py-2 px-4 rounded-3xl min-w-[64px] transition-colors',
                isActive
                  ? 'bg-neon-cyan/20 text-neon-cyan'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-white'
              )}
            >
              <Icon className="w-5 h-5" strokeWidth={2} />
              <span className="text-xs font-medium">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
