import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle2, Clock } from 'lucide-react';
import { storage } from '../lib/storage';
import { useEntity } from '../hooks/useLocalStorage';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [projects] = useEntity(storage.getProjects, storage.setProjects);
  const [clients] = useEntity(storage.getClients, storage.setClients);
  const [employees] = useEntity(storage.getEmployees, storage.setEmployees);
  const [tasks] = useEntity(storage.getTasks, storage.setTasks);

  const project = projects.find((p) => p.id === id);
  const projectTasks = tasks.filter((t) => t.projectId === id);

  if (!project) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-500">Project not found.</p>
        <Button variant="secondary" className="mt-4" onClick={() => navigate('/projects')}>
          Back to Projects
        </Button>
      </div>
    );
  }

  const client = clients.find((c) => c.id === project.clientId);
  const completed = projectTasks.filter((t) => t.status === 'Completed').length;

  return (
    <div className="space-y-6">
      <Button variant="secondary" onClick={() => navigate('/projects')} className="mb-4">
        Back to Projects
      </Button>

      <Card className="bg-gradient-to-br from-indigo-600 to-indigo-800 border-none text-white p-8">
        <h2 className="text-3xl font-bold mb-2">{project.name}</h2>
        <p className="text-indigo-100 opacity-80">{client?.name}</p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <p className="text-xs uppercase font-bold text-indigo-300 mb-1 tracking-wider">Total Tasks</p>
            <p className="text-2xl font-bold">{projectTasks.length}</p>
          </div>
          <div>
            <p className="text-xs uppercase font-bold text-indigo-300 mb-1 tracking-wider">Completed</p>
            <p className="text-2xl font-bold">{completed}</p>
          </div>
          <div>
            <p className="text-xs uppercase font-bold text-indigo-300 mb-1 tracking-wider">Status</p>
            <p className="text-2xl font-bold">{project.status}</p>
          </div>
        </div>
      </Card>

      <h3 className="font-bold text-lg text-slate-800 mt-8 mb-4">Task List</h3>
      <div className="space-y-3">
        {projectTasks.length === 0 ? (
          <p className="text-slate-400 py-10 text-center">No tasks for this project.</p>
        ) : (
          projectTasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`p-2 rounded-lg ${
                    task.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'
                  }`}
                >
                  {task.status === 'Completed' ? <CheckCircle2 size={20} /> : <Clock size={20} />}
                </div>
                <div>
                  <p className="font-semibold text-slate-800">{task.title}</p>
                  <p className="text-xs text-slate-500">
                    Assigned to: {employees.find((e) => e.id === task.employeeId)?.name}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <span
                  className={`text-[10px] font-black uppercase px-2 py-1 rounded ${
                    task.priority === 'High' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'
                  }`}
                >
                  {task.priority}
                </span>
                <span className="text-sm font-medium text-slate-400">{task.date}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
