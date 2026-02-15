import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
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

const priorityOptions = [
  { id: 'High', name: 'High' },
  { id: 'Medium', name: 'Medium' },
  { id: 'Low', name: 'Low' },
];

export function TaskCreate() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useEntity(storage.getTasks, storage.setTasks);
  const [projects] = useEntity(storage.getProjects, storage.setProjects);
  const [clients] = useEntity(storage.getClients, storage.setClients);
  const [employees] = useEntity(storage.getEmployees, storage.setEmployees);

  const [form, setForm] = useState({
    title: '',
    projectId: '',
    clientId: '',
    employeeId: '',
    priority: 'Medium',
    status: 'Pending',
    date: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    if (form.projectId) {
      const project = projects.find((p) => p.id === form.projectId);
      if (project) setForm((f) => ({ ...f, clientId: project.clientId }));
    }
  }, [form.projectId, projects]);

  const projectOptions = projects.map((p) => ({ id: p.id, name: p.name }));
  const clientOptions = clients.map((c) => ({ id: c.id, name: c.name }));
  const employeeOptions = employees.map((e) => ({ id: e.id, name: e.name }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.projectId || !form.clientId || !form.employeeId) return;
    setTasks([...tasks, { id: 't' + Date.now(), ...form }]);
    navigate('/tasks');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <h3 className="text-xl font-bold text-slate-800 mb-6">Create New Task</h3>
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Task Title"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. Design Dashboard UI"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Project"
              options={projectOptions}
              required
              value={form.projectId}
              onChange={(e) => setForm({ ...form, projectId: e.target.value })}
            />
            <Select
              label="Client"
              options={clientOptions}
              required
              value={form.clientId}
              onChange={(e) => setForm({ ...form, clientId: e.target.value })}
            />
          </div>
          <Select
            label="Assign Employee"
            options={employeeOptions}
            required
            value={form.employeeId}
            onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Priority"
              options={priorityOptions}
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
            />
            <Select
              label="Status"
              options={statusOptions}
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            />
          </div>
          <Input
            label="Date"
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
          <div className="pt-4 flex gap-3">
            <Button type="submit" className="flex-1 justify-center">
              Create Task
            </Button>
            <Button variant="secondary" type="button" onClick={() => navigate('/')}>
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
