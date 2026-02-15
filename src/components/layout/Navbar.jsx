import { useLocation } from 'react-router-dom';
import { Search } from 'lucide-react';

const routeTitles = {
  '/': 'Dashboard',
  '/employees': 'Employees',
  '/projects': 'Projects',
  '/clients': 'Clients',
  '/tasks/create': 'Create Task',
  '/tasks': 'Task List',
  '/reports': 'Task Reports',
};

function getPageTitle(pathname) {
  if (pathname.startsWith('/projects/') && pathname !== '/projects') {
    return 'Project Details';
  }
  return routeTitles[pathname] || pathname.slice(1);
}

export function Navbar() {
  const { pathname } = useLocation();
  const title = getPageTitle(pathname);

  return (
    <header className="h-20 bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-600 backdrop-blur-md border-b border-white/20 px-8 flex items-center justify-between sticky top-0 z-10 shadow-lg">
      <h2 className="text-xl font-bold text-white capitalize drop-shadow-sm">{title.replace(/-/g, ' ')}</h2>
      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-indigo-300" size={18} />
          <input
            type="text"
            placeholder="Global search..."
            className="pl-10 pr-4 py-2 bg-white/20 border border-white/30 text-white placeholder-indigo-200 rounded-full text-sm focus:ring-2 focus:ring-white/50 focus:outline-none w-64"
          />
        </div>
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-indigo-600 font-bold border-2 border-indigo-200 shadow-md">
          AD
        </div>
      </div>
    </header>
  );
}
