import { Loader2 } from 'lucide-react';

const variants = {
  primary: 'bg-ocean text-white shadow-lg shadow-blue-900/15 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl focus-visible:ring-ocean',
  secondary: 'bg-white text-slate-800 ring-1 ring-slate-200 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-md focus-visible:ring-ocean',
  ghost: 'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-950 focus-visible:ring-ocean',
  danger: 'bg-red-600 text-white shadow-lg shadow-red-900/15 hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-xl focus-visible:ring-red-500'
};

const sizes = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-5 text-base'
};

/**
 * Reusable button with consistent sizing, loading state, and optional Lucide icons.
 */
export default function Button({
  as: Component = 'button',
  children,
  className = '',
  disabled = false,
  icon: Icon,
  isLoading = false,
  size = 'md',
  type = 'button',
  variant = 'primary',
  ...props
}) {
  const buttonOnlyProps = Component === 'button' ? { disabled: disabled || isLoading, type } : {};

  return (
    <Component
      aria-disabled={Component === 'button' ? undefined : disabled || isLoading}
      className={[
        'inline-flex items-center justify-center gap-2 rounded-md font-semibold transition',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white',
        'disabled:cursor-not-allowed disabled:opacity-60',
        variants[variant],
        sizes[size],
        className
      ].join(' ')}
      {...buttonOnlyProps}
      {...props}
    >
      {isLoading ? <Loader2 size={18} className="animate-spin" /> : Icon ? <Icon size={18} /> : null}
      {children}
    </Component>
  );
}
