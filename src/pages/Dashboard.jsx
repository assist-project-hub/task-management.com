import { Link } from 'react-router-dom';
import { Briefcase, ClipboardList, Users, UserSquare2, ChevronRight } from 'lucide-react';
import { storage } from '../lib/storage';
import { Card } from '../components/ui/Card';

export function Dashboard() {
  const projects = storage.getProjects();
  const clients = storage.getClients();
  const tasks = storage.getTasks();
  const employees = storage.getEmployees();

  const activeTasks = tasks.filter((t) => t.status !== 'Completed').length;
  const completedPct = tasks.length ? Math.round((tasks.filter((t) => t.status === 'Completed').length / tasks.length) * 100) : 0;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Projects', val: projects.length, icon: Briefcase, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Active Tasks', val: activeTasks, icon: ClipboardList, color: 'text-orange-600', bg: 'bg-orange-50' },
          { label: 'Team Members', val: employees.length, icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'Clients', val: clients.length, icon: UserSquare2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        ].map((stat, i) => (
          <Card key={i} className="flex items-center gap-4">
            <div className={`${stat.bg} ${stat.color} p-3 rounded-2xl`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900">{stat.val}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800 text-lg">Recent Projects</h3>
            <Link to="/projects" className="text-indigo-600 text-sm font-semibold hover:underline">
              View All
            </Link>
          </div>
          <div className="space-y-4">
            {projects.slice(0, 4).map((p) => (
              <Link
                key={p.id}
                to={`/projects/${p.id}`}
                className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                    {p.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">{p.name}</p>
                    <p className="text-xs text-slate-500">{clients.find((c) => c.id === p.clientId)?.name}</p>
                  </div>
                </div>
                <ChevronRight className="text-slate-300 group-hover:text-indigo-500" size={18} />
              </Link>
            ))}
            {projects.length === 0 && (
              <p className="text-slate-400 py-4 text-center">No projects yet.</p>
            )}
          </div>
        </Card>

        <Card>
          <h3 className="font-bold text-slate-800 text-lg mb-6">Task Status Overview</h3>
          <div className="flex items-center justify-center py-4">
            <div className="relative w-40 h-40">
              <svg className="w-full h-full" viewBox="0 0 36 36">
                <path
                  className="text-slate-100 stroke-current"
                  strokeWidth="3"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-indigo-600 stroke-current"
                  strokeWidth="3"
                  strokeDasharray={`${completedPct}, 100`}
                  strokeLinecap="round"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-slate-800">{completedPct}%</span>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Done</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <div className="w-3 h-3 bg-indigo-600 rounded-full" />
              Completed
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <div className="w-3 h-3 bg-slate-200 rounded-full" />
              Remaining
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
