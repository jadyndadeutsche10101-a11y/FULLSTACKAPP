import { useState } from 'react';
import Navbar from './Navbar.jsx';
import Sidebar from './Sidebar.jsx';

/**
 * Main dashboard frame combining navigation, sidebar, and responsive content spacing.
 */
export default function DashboardLayout({ children, eyebrow, title, actions }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-mist surface-grid">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="lg:pl-72">
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="px-4 py-6 sm:px-6 lg:px-8">
          {(title || actions) && (
            <div className="mb-6 rounded-lg border border-white/80 bg-white/75 p-5 shadow-sm backdrop-blur sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                {eyebrow ? <p className="text-sm font-bold uppercase tracking-[0.16em] text-coral">{eyebrow}</p> : null}
                {title ? <h1 className="mt-2 text-3xl font-bold tracking-normal text-slate-950 sm:text-4xl">{title}</h1> : null}
              </div>
              {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
              </div>
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}
