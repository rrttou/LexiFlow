export function Button({
  children,
  loading = false,
  variant = 'primary',
  className = '',
  ...props
}) {
  const base = [
    'inline-flex items-center justify-center gap-2',
    'w-full py-2.5 px-4 rounded-xl text-sm font-semibold',
    'transition-all duration-150 select-none',
    'focus:outline-none focus:ring-2 focus:ring-offset-2',
    'disabled:opacity-60 disabled:cursor-not-allowed',
  ].join(' ')

  const variants = {
    primary:
      'bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white focus:ring-brand-500 shadow-sm',
    ghost:
      'bg-transparent hover:bg-slate-50 active:bg-slate-100 text-slate-600 focus:ring-slate-300 border border-slate-200',
  }

  return (
    <button
      disabled={loading || props.disabled}
      className={`${base} ${variants[variant] ?? ''} ${className}`}
      {...props}
    >
      {loading && <Spinner />}
      {children}
    </button>
  )
}

function Spinner() {
  return (
    <svg
      className="w-4 h-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
        className="opacity-25"
      />
      <path
        d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4z"
        fill="currentColor"
        className="opacity-75"
      />
    </svg>
  )
}
