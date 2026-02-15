import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Briefcase } from 'lucide-react';
import { storage } from '../lib/storage';
import { useEntity } from '../hooks/useLocalStorage';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Modal } from '../components/ui/Modal';

const statusOptions = [
  { id: 'Active', name: 'Active' },
  { id: 'Pending', name: 'Pending' },
  { id: 'Completed', name: 'Completed' },
];

export function Projects() {
  const [projects, setProjects] = useEntity(storage.getProjects, storage.setProjects);
  const [clients] = useEntity(storage.getClients, storage.setClients);
  const [tasks] = useEntity(storage.getTasks, storage.setTasks);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', clientId: '', status: 'Active' });

  const openCreate = () => {
    setEditing(null);
    setForm({ name: '', clientId: clients[0]?.id || '', status: 'Active' });
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditing(p);
    setForm({ name: p.name, clientId: p.clientId, status: p.status });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.clientId) return;
    if (editing) {
      setProjects(projects.map((p) => (p.id === editing.id ? { ...p, ...form } : p)));
    } else {
      setProjects([...projects, { id: 'p' + Date.now(), ...form }]);
    }
    setModalOpen(false);
  };

  const handleDelete = (id) => {
    if (confirm('Delete this project?')) setProjects(projects.filter((p) => p.id !== id));
  };

  const clientOptions = clients.map((c) => ({ id: c.id, name: c.name }));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-slate-500">Track and organize project milestones.</p>
        <Button onClick={openCreate} disabled={clients.length === 0}>
          <Plus size={18} /> New Project
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <Card
            key={p.id}
            className="hover:border-indigo-200 transition-all cursor-pointer group relative"
          >
            <Link to={`/projects/${p.id}`} className="block">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                  <Briefcase size={20} />
                </div>
                <span
                  className={`text-[10px] font-bold uppercase px-2 py-1 rounded ${
                    p.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {p.status}
                </span>
              </div>
              <h4 className="text-lg font-bold text-slate-800 mb-1">{p.name}</h4>
              <p className="text-sm text-slate-500 mb-6">
                {clients.find((c) => c.id === p.clientId)?.name || 'Unknown Client'}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <span className="text-xs font-bold text-slate-400">
                  {tasks.filter((t) => t.projectId === p.id).length} Tasks
                </span>
              </div>
            </Link>
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
              <button
                onClick={(e) => { e.preventDefault(); openEdit(p); }}
                className="text-indigo-600 hover:text-indigo-800 text-xs"
              >
                Edit
              </button>
              <button
                onClick={(e) => { e.preventDefault(); handleDelete(p.id); }}
                className="text-red-400 hover:text-red-600 text-xs"
              >
                Delete
              </button>
            </div>
          </Card>
        ))}
        {projects.length === 0 && (
          <div className="col-span-full py-10 text-center text-slate-400">
            No projects yet. Add clients first, then create a project.
          </div>
        )}
      </div>

      <Modal title={editing ? 'Edit Project' : 'New Project'} open={modalOpen} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Project Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Project name"
          />
          <Select
            label="Client"
            options={clientOptions}
            required
            value={form.clientId}
            onChange={(e) => setForm({ ...form, clientId: e.target.value })}
          />
          <Select
            label="Status"
            options={statusOptions}
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          />
          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1 justify-center">
              {editing ? 'Update' : 'Create'} Project
            </Button>
            <Button variant="secondary" type="button" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
