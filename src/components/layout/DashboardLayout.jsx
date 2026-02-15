import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function DashboardLayout() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex font-sans">
      <Sidebar />
      <main className="flex-1 flex flex-col">
        <Navbar />
        <div className="p-8 max-w-7xl mx-auto w-full flex-1">
          <Outlet />
        </div>
        <Footer />
      </main>
    </div>
  );
}
