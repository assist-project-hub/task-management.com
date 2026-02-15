import { useState } from 'react';
import { X } from 'lucide-react';
import { storage } from '../lib/storage';
import { useEntity } from '../hooks/useLocalStorage';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';

const statusOptions = [
  { id: 'Pending', name: 'Pending' },
  { id: 'In Progress', name: 'In Progress' },
  { id: 'On Hold', name: 'On Hold' },
  { id: 'Completed', name: 'Completed' },
];

export function TaskList() {
  const [tasks, setTasks] = useEntity(storage.getTasks, storage.setTasks);
  const [projects] = useEntity(storage.getProjects, storage.setProjects);
  const [employees] = useEntity(storage.getEmployees, storage.setEmployees);

  const [filters, setFilters] = useState({ title: '', projectId: '', status: '', employeeId: '' });

  const filteredTasks = tasks.filter((task) => {
    const titleMatch = task.title.toLowerCase().includes(filters.title.toLowerCase());
    const projectMatch = !filters.projectId || task.projectId === filters.projectId;
    const statusMatch = !filters.status || task.status === filters.status;
    const employeeMatch = !filters.employeeId || task.employeeId === filters.employeeId;
    return titleMatch && projectMatch && statusMatch && employeeMatch;
  });

  const projectOptions = projects.map((p) => ({ id: p.id, name: p.name }));
  const employeeOptions = employees.map((e) => ({ id: e.id, name: e.name }));

  const handleDelete = (id) => {
    if (confirm('Delete this task?')) setTasks(tasks.filter((t) => t.id !== id));
  };

  const resetFilters = () => setFilters({ title: '', projectId: '', status: '', employeeId: '' });

  return (
    <div className="space-y-6">
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
          <Input
            label="Search Title"
            placeholder="Filter by title..."
            value={filters.title}
            onChange={(e) => setFilters({ ...filters, title: e.target.value })}
          />
          <Select
            label="Project"
            options={projectOptions}
            value={filters.projectId}
            onChange={(e) => setFilters({ ...filters, projectId: e.target.value })}
          />
          <Select
            label="Status"
            options={statusOptions}
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          />
          <Select
            label="Employee"
            options={employeeOptions}
            value={filters.employeeId}
            onChange={(e) => setFilters({ ...filters, employeeId: e.target.value })}
          />
          <Button variant="secondary" className="justify-center" onClick={resetFilters}>
            <X size={16} /> Reset
          </Button>
        </div>
      </Card>

      <Card className="overflow-hidden p-0">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold tracking-wider">
            <tr>
              <th className="px-6 py-4">Task</th>
              <th className="px-6 py-4">Project</th>
              <th className="px-6 py-4">Assignee</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Priority</th>
              <th className="px-6 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredTasks.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-6 py-10 text-center text-slate-400">
                  No tasks found.
                </td>
              </tr>
            ) : (
              filteredTasks.map((task) => (
                <tr key={task.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-slate-800">{task.title}</p>
                    <p className="text-[10px] text-slate-400">{task.date}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {projects.find((p) => p.id === task.projectId)?.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {employees.find((e) => e.id === task.employeeId)?.name}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 text-[10px] font-bold rounded-md ${
                        task.status === 'Completed'
                          ? 'bg-emerald-50 text-emerald-600'
                          : task.status === 'In Progress'
                            ? 'bg-blue-50 text-blue-600'
                            : 'bg-orange-50 text-orange-600'
                      }`}
                    >
                      {task.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`text-[10px] font-black uppercase ${
                        task.priority === 'High' ? 'text-red-500' : 'text-blue-500'
                      }`}
                    >
                      {task.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleDelete(task.id)}
                      className="text-red-400 hover:text-red-600 text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
