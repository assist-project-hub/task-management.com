import { storage } from '../lib/storage';
import { useEntity } from '../hooks/useLocalStorage';
import { Card } from '../components/ui/Card';

export function TaskReport() {
  const [employees] = useEntity(storage.getEmployees, storage.setEmployees);
  const [tasks] = useEntity(storage.getTasks, storage.setTasks);

  return (
    <div className="space-y-6">
      <Card>
        <h3 className="font-bold text-lg text-slate-800 mb-6">Employee Performance Report</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-[10px] uppercase font-bold tracking-widest">
              <tr>
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Total Tasks</th>
                <th className="px-6 py-4">Completed</th>
                <th className="px-6 py-4">Pending</th>
                <th className="px-6 py-4">Completion Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {employees.map((emp) => {
                const empTasks = tasks.filter((t) => t.employeeId === emp.id);
                const completed = empTasks.filter((t) => t.status === 'Completed').length;
                const pending = empTasks.length - completed;
                const rate = empTasks.length ? Math.round((completed / empTasks.length) * 100) : 0;
                return (
                  <tr key={emp.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-slate-800">{emp.name}</td>
                    <td className="px-6 py-4">{empTasks.length}</td>
                    <td className="px-6 py-4 text-emerald-600 font-bold">{completed}</td>
                    <td className="px-6 py-4 text-orange-500 font-bold">{pending}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-indigo-600 rounded-full transition-all"
                            style={{ width: `${rate}%` }}
                          />
                        </div>
                        <span className="text-sm font-bold text-slate-600">{rate}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {employees.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-10 text-center text-slate-400">
                    No employees to report.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
