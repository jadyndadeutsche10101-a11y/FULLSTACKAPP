/**
 * Labelled input field with accessible error and helper text slots.
 */
export default function Input({ className = '', error, helperText, id, label, leftIcon: LeftIcon, ...props }) {
  const inputId = id || props.name;

  return (
    <div className="space-y-2">
      {label ? (
        <label htmlFor={inputId} className="text-sm font-semibold text-slate-700">
          {label}
        </label>
      ) : null}
      <div className="relative">
        {LeftIcon ? <LeftIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} /> : null}
        <input
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
          className={[
            'h-11 w-full rounded-md border bg-white/95 px-3 text-sm text-slate-900 shadow-sm outline-none transition',
            'placeholder:text-slate-400 hover:border-slate-300 focus:border-ocean focus:ring-4 focus:ring-blue-100',
            LeftIcon ? 'pl-10' : '',
            error ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : 'border-slate-200',
            className
          ].join(' ')}
          {...props}
        />
      </div>
      {error ? (
        <p id={`${inputId}-error`} className="text-sm font-medium text-red-600">
          {error}
        </p>
      ) : helperText ? (
        <p id={`${inputId}-helper`} className="text-sm text-slate-500">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
