import { useState } from 'react';
import { Plus, UserSquare2 } from 'lucide-react';
import { storage } from '../lib/storage';
import { useEntity } from '../hooks/useLocalStorage';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';

export function Clients() {
  const [clients, setClients] = useEntity(storage.getClients, storage.setClients);
  const [projects] = useEntity(storage.getProjects, storage.setProjects);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', contact: '', email: '' });

  const openCreate = () => {
    setEditing(null);
    setForm({ name: '', contact: '', email: '' });
    setModalOpen(true);
  };

  const openEdit = (client) => {
    setEditing(client);
    setForm({ name: client.name, contact: client.contact || '', email: client.email || '' });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name) return;
    if (editing) {
      setClients(clients.map((c) => (c.id === editing.id ? { ...c, ...form } : c)));
    } else {
      setClients([...clients, { id: 'c' + Date.now(), ...form }]);
    }
    setModalOpen(false);
  };

  const handleDelete = (id) => {
    if (confirm('Delete this client?')) setClients(clients.filter((c) => c.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-slate-500">Manage external client relationships.</p>
        <Button onClick={openCreate}>
          <Plus size={18} /> Add Client
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clients.map((client) => (
          <Card key={client.id} className="flex flex-col items-center text-center relative group">
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity space-x-2">
              <button
                onClick={() => openEdit(client)}
                className="text-indigo-600 hover:text-indigo-800 text-sm"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(client.id)}
                className="text-red-400 hover:text-red-600 text-sm"
              >
                Delete
              </button>
            </div>
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4 text-slate-400">
              <UserSquare2 size={32} />
            </div>
            <h4 className="font-bold text-slate-800 text-lg">{client.name}</h4>
            <p className="text-sm text-slate-500 mb-4">ID: {client.id}</p>
            <div className="pt-4 border-t border-slate-50 w-full mt-2">
              <p className="text-xs font-bold text-indigo-600">
                {projects.filter((p) => p.clientId === client.id).length} Active Projects
              </p>
            </div>
          </Card>
        ))}
        {clients.length === 0 && (
          <div className="col-span-full py-10 text-center text-slate-400">No clients yet.</div>
        )}
      </div>

      <Modal title={editing ? 'Edit Client' : 'Add Client'} open={modalOpen} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Client name"
          />
          <Input
            label="Contact"
            value={form.contact}
            onChange={(e) => setForm({ ...form, contact: e.target.value })}
            placeholder="Contact person"
          />
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="client@email.com"
          />
          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1 justify-center">
              {editing ? 'Update' : 'Add'} Client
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
