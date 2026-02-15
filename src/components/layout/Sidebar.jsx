import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  UserSquare2,
  ClipboardList,
  PieChart,
  Plus,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/employees', label: 'Employees', icon: Users },
  { to: '/projects', label: 'Projects', icon: Briefcase },
  { to: '/clients', label: 'Clients', icon: UserSquare2 },
  { to: '/tasks/create', label: 'Create Task', icon: Plus },
  { to: '/tasks', label: 'Task List', icon: ClipboardList },
  { to: '/reports', label: 'Task Reports', icon: PieChart },
];

export function Sidebar() {
  const { logout } = useAuth();

  return (
    <aside className="w-64 bg-gradient-to-b from-indigo-600 via-violet-600 to-purple-700 flex flex-col sticky top-0 h-screen shadow-xl">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shadow-lg backdrop-blur-sm">
          <LayoutDashboard className="text-white w-6 h-6" />
        </div>
        <span className="font-bold text-xl tracking-tight text-white">ProTask</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive ? 'bg-white/20 text-white font-semibold shadow-md' : 'text-indigo-100 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <Icon size={20} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/20">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 text-indigo-100 hover:text-white hover:bg-red-500/30 rounded-xl transition-all"
        >
          <LogOut size={20} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
