import { useState } from 'react'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'
import { resetPasswordForEmail } from '../../services/authService'

function validate(email) {
  if (!email.trim()) return 'Email is required'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Enter a valid email address'
}

export function ForgotPasswordForm({ onBack }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')
  const [success, setSuccess] = useState(false)

  function handleChange(e) {
    setEmail(e.target.value)
    if (submitted) setError(validate(e.target.value))
  }

  function handleBlur() {
    if (!submitted) setError(validate(email))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    const err = validate(email)
    setError(err)
    if (err) return

    setLoading(true)
    setServerError('')
    try {
      await resetPasswordForEmail({ email })
      setSuccess(true)
    } catch (err) {
      setServerError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="text-center py-6 animate-fade-in">
        <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center mx-auto mb-3">
          <svg viewBox="0 0 20 20" fill="none" className="w-6 h-6 text-brand-600" aria-hidden="true">
            <path d="M3 8l7 5 7-5M3 8v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M3 8l1-3h12l1 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="font-semibold text-slate-800">Reset link sent!</p>
        <p className="text-sm text-slate-500 mt-2 leading-relaxed">
          Check{' '}
          <span className="font-medium text-slate-700">{email}</span>
          {' '}for a link to reset your password.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="mt-5 text-sm text-brand-600 hover:text-brand-700 font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 rounded"
        >
          Back to Sign In
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Reset password"
      className="flex flex-col gap-4"
    >
      <div>
        <p className="text-sm text-slate-600 leading-relaxed mb-4">
          Enter your email address and we'll send you a link to reset your password.
        </p>
      </div>

      {serverError && (
        <div role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3 animate-fade-in">
          {serverError}
        </div>
      )}

      <Input
        label="Email"
        id="reset-email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        required
        value={email}
        error={error}
        onChange={handleChange}
        onBlur={handleBlur}
      />

      <Button type="submit" loading={loading} className="mt-1">
        Send Reset Link
      </Button>
    </form>
  )
}
