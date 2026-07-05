import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Button from './Button.jsx';

/**
 * Accessible modal shell for forms and confirmations.
 */
export default function Modal({ children, footer, isOpen, onClose, title }) {
  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-slate-950/55 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="presentation"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg border border-white/70 bg-white p-5 shadow-2xl"
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="modal-title" className="text-xl font-bold text-slate-950">
                {title}
              </h2>
              <Button aria-label="Close modal" icon={X} onClick={onClose} size="sm" variant="ghost" />
            </div>
            <div className="mt-5">{children}</div>
            {footer ? <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-4">{footer}</div> : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
