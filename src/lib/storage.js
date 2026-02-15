const KEYS = {
  ADMIN: 'tm_admin',
  EMPLOYEES: 'tm_employees',
  PROJECTS: 'tm_projects',
  CLIENTS: 'tm_clients',
  TASKS: 'tm_tasks',
  SESSION: 'tm_session',
};

const getItem = (key, defaultValue = null) => {
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const setItem = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.error(e);
    return false;
  }
};

const initAdmin = () => {
  const existing = getItem(KEYS.ADMIN);
  if (existing) return;
  setItem(KEYS.ADMIN, {
    email: 'admin@task.com',
    password: 'admin123',
  });
};

const initSampleData = () => {
  if (getItem(KEYS.EMPLOYEES)?.length > 0) return;
  setItem(KEYS.EMPLOYEES, [
    { id: 'e1', name: 'Alex Johnson', email: 'alex@company.com', role: 'Senior Dev' },
    { id: 'e2', name: 'Sarah Williams', email: 'sarah@company.com', role: 'UI Designer' },
  ]);
  setItem(KEYS.CLIENTS, [
    { id: 'c1', name: 'TechCorp Solutions', contact: '', email: '' },
    { id: 'c2', name: 'Global Retailers', contact: '', email: '' },
  ]);
  setItem(KEYS.PROJECTS, [
    { id: 'p1', name: 'E-commerce Redesign', clientId: 'c1', status: 'Active' },
    { id: 'p2', name: 'Mobile App Auth', clientId: 'c2', status: 'Pending' },
  ]);
  setItem(KEYS.TASKS, [
    { id: 't1', title: 'Navbar Implementation', projectId: 'p1', clientId: 'c1', employeeId: 'e1', status: 'Completed', priority: 'High', date: '2023-10-25' },
    { id: 't2', title: 'Logo Design', projectId: 'p1', clientId: 'c1', employeeId: 'e2', status: 'In Progress', priority: 'Medium', date: '2023-10-26' },
  ]);
};

initAdmin();
initSampleData();

export const storage = {
  getAdmin: () => getItem(KEYS.ADMIN),
  setAdmin: (data) => setItem(KEYS.ADMIN, data),

  getSession: () => getItem(KEYS.SESSION),
  setSession: (data) => setItem(KEYS.SESSION, data),
  clearSession: () => window.localStorage.removeItem(KEYS.SESSION),

  getEmployees: () => getItem(KEYS.EMPLOYEES, []),
  setEmployees: (data) => setItem(KEYS.EMPLOYEES, data),

  getProjects: () => getItem(KEYS.PROJECTS, []),
  setProjects: (data) => setItem(KEYS.PROJECTS, data),

  getClients: () => getItem(KEYS.CLIENTS, []),
  setClients: (data) => setItem(KEYS.CLIENTS, data),

  getTasks: () => getItem(KEYS.TASKS, []),
  setTasks: (data) => setItem(KEYS.TASKS, data),
};
