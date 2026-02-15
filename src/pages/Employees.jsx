import { useState } from 'react';
import { Plus } from 'lucide-react';
import { storage } from '../lib/storage';
import { useEntity } from '../hooks/useLocalStorage';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';

export function Employees() {
  const [employees, setEmployees] = useEntity(storage.getEmployees, storage.setEmployees);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', role: '' });

  const openCreate = () => {
    setEditing(null);
    setForm({ name: '', email: '', role: '' });
    setModalOpen(true);
  };

  const openEdit = (emp) => {
    setEditing(emp);
    setForm({ name: emp.name, email: emp.email, role: emp.role || '' });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    if (editing) {
      setEmployees(employees.map((e) => (e.id === editing.id ? { ...e, ...form } : e)));
    } else {
      setEmployees([...employees, { id: Date.now().toString(), ...form }]);
    }
    setModalOpen(false);
  };

  const handleDelete = (id) => {
    if (confirm('Delete this employee?')) setEmployees(employees.filter((e) => e.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-slate-500">Manage your team members and roles.</p>
        <Button onClick={openCreate}>
          <Plus size={18} /> Add Employee
        </Button>
      </div>
      <Card className="overflow-hidden p-0">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold tracking-wider">
            <tr>
              <th className="px-6 py-4">Employee</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {employees.map((emp) => (
              <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-semibold text-slate-800">{emp.name}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-md">{emp.role}</span>
                </td>
                <td className="px-6 py-4 text-slate-500">{emp.email}</td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button onClick={() => openEdit(emp)} className="text-indigo-600 hover:text-indigo-800 text-sm">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(emp.id)} className="text-red-400 hover:text-red-600 text-sm">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {employees.length === 0 && (
              <tr>
                <td colSpan="4" className="px-6 py-10 text-center text-slate-400">
                  No employees yet. Add your first employee.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </Card>

      <Modal title={editing ? 'Edit Employee' : 'Add Employee'} open={modalOpen} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Full name"
          />
          <Input
            label="Email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="email@company.com"
          />
          <Input
            label="Role"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            placeholder="e.g. Senior Dev"
          />
          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1 justify-center">
              {editing ? 'Update' : 'Add'} Employee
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
