import { CheckSquare, FolderKanban, Home, Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import Button from '../ui/Button.jsx';

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: Home },
  { label: 'Projects', href: '/projects', icon: FolderKanban },
  { label: 'Tasks', href: '/tasks', icon: CheckSquare }
];

function SidebarContent({ onClose }) {
  return (
    <div className="flex h-full flex-col bg-[linear-gradient(180deg,#07111f_0%,#101b2f_52%,#172033_100%)] text-white">
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
        <div className="flex items-center gap-2 font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-white text-ocean shadow-xl shadow-blue-950/30">
            <Sparkles size={18} />
          </span>
          <div>
            <span className="block leading-tight">StudySprint</span>
            <span className="block text-[11px] font-semibold text-slate-400">Pro Workspace</span>
          </div>
        </div>
        {onClose ? <Button aria-label="Close sidebar" icon={X} onClick={onClose} size="sm" variant="ghost" className="text-white hover:bg-white/10 hover:text-white" /> : null}
      </div>

      <nav className="flex-1 space-y-1 px-3 py-5" aria-label="Main navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            onClick={onClose}
            className={({ isActive }) =>
              [
                'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold transition',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40',
                isActive ? 'bg-white text-slate-950 shadow-lg shadow-black/20' : 'text-slate-300 hover:bg-white/10 hover:text-white'
              ].join(' ')
            }
          >
            <item.icon size={19} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="rounded-lg border border-white/10 bg-white/10 p-4 backdrop-blur">
          <p className="text-sm font-bold">DLBCSPJWD01</p>
          <p className="mt-1 text-xs leading-5 text-slate-300">Academic portfolio workspace</p>
        </div>
      </div>
    </div>
  );
}

/**
 * Responsive sidebar navigation with a persistent desktop rail and mobile drawer.
 */
export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 lg:block">
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {isOpen ? (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.button
              type="button"
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
              aria-label="Close sidebar overlay"
              onClick={onClose}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.aside
              className="relative h-full w-72 max-w-[85vw] shadow-2xl"
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              <SidebarContent onClose={onClose} />
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
