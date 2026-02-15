export function Footer() {
  return (
    <footer className="mt-auto py-6 px-8 border-t border-slate-100 bg-white flex justify-between items-center text-slate-400 text-sm">
      <p>&copy; 2024 ProTask Admin Panel. All rights reserved.</p>
      <div className="flex gap-6">
        <a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a>
        <a href="#" className="hover:text-indigo-600 transition-colors">Terms</a>
        <a href="#" className="hover:text-indigo-600 transition-colors">Support</a>
      </div>
    </footer>
  );
}
