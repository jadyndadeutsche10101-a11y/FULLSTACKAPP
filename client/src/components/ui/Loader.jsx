import { Loader2 } from 'lucide-react';

/**
 * Centered loading indicator for async dashboard regions and full pages.
 */
export default function Loader({ label = 'Loading', size = 28 }) {
  return (
    <div className="grid min-h-40 place-items-center rounded-lg border border-white/80 bg-white/80 p-8 text-slate-600 shadow-sm backdrop-blur">
      <div className="flex items-center gap-3 text-sm font-semibold">
        <Loader2 size={size} className="animate-spin text-ocean" />
        <span>{label}</span>
      </div>
    </div>
  );
}
