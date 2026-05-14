import { forwardRef } from 'react';

const Input = forwardRef(({
  label,
  error,
  hint,
  prefix,
  suffix,
  className = '',
  containerClass = '',
  required,
  ...rest
}, ref) => (
  <div className={`flex flex-col gap-1.5 ${containerClass}`}>
    {label && (
      <label className="text-sm font-medium text-[var(--color-text-primary)]">
        {label}
        {required && <span className="text-[var(--color-error)] ml-0.5">*</span>}
      </label>
    )}

    <div className="relative flex items-center">
      {prefix && (
        <span className="absolute left-3 text-[var(--color-text-muted)] pointer-events-none select-none">
          {prefix}
        </span>
      )}

      <input
        ref={ref}
        className={[
          'w-full rounded-[var(--radius-md)] border bg-white px-4 py-2.5 text-sm',
          'text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)]',
          'transition-all duration-150 outline-none',
          'focus:ring-2 focus:ring-[var(--color-brand)] focus:border-[var(--color-brand)]',
          error
            ? 'border-[var(--color-error)] focus:ring-[var(--color-error)] focus:border-[var(--color-error)]'
            : 'border-[var(--color-border)]',
          prefix ? 'pl-9' : '',
          suffix ? 'pr-9' : '',
          className,
        ].join(' ')}
        {...rest}
      />

      {suffix && (
        <span className="absolute right-3 text-[var(--color-text-muted)] pointer-events-none select-none">
          {suffix}
        </span>
      )}
    </div>

    {error && <p className="text-xs text-[var(--color-error)]">{error}</p>}
    {!error && hint && <p className="text-xs text-[var(--color-text-muted)]">{hint}</p>}
  </div>
));

Input.displayName = 'Input';
export default Input;
