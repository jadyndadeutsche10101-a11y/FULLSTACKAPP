import { FolderOpen } from 'lucide-react';
import Button from './Button.jsx';

/**
 * Friendly empty state with an optional action for first-time workflows.
 */
export default function EmptyState({
  actionLabel,
  className = '',
  description = 'Create your first item to start organizing your coursework.',
  icon: Icon = FolderOpen,
  onAction,
  title = 'Nothing here yet'
}) {
  return (
    <div className={['rounded-lg border border-dashed border-slate-300 bg-white/80 p-8 text-center shadow-sm backdrop-blur', className].join(' ')}>
      <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-blue-50 text-ocean shadow-inner">
        <Icon size={24} />
      </div>
      <h3 className="mt-4 text-lg font-bold text-slate-950">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">{description}</p>
      {actionLabel && onAction ? (
        <Button className="mt-5" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
