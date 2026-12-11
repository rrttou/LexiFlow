/**
 * Reusable labeled input with inline error display.
 * Accepts all standard <input> props via rest spread.
 */
export default function InputField({ label, id, error, ...rest }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-slate-600">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`input-field ${error ? 'error' : ''}`}
        {...rest}
      />
      {error && (
        <p className="text-xs text-red-500 mt-0.5 animate-fade-in">{error}</p>
      )}
    </div>
  )
}
