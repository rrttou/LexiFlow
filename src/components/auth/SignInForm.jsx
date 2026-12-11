import { useState } from 'react'
import { Input, PasswordInput } from '../ui/Input'
import { Button } from '../ui/Button'
import { signInWithEmail } from '../../services/authService'

const INITIAL = { email: '', password: '' }

function validate(vals) {
  const errs = {}
  if (!vals.email.trim()) {
    errs.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(vals.email)) {
    errs.email = 'Enter a valid email address'
  }
  if (!vals.password) errs.password = 'Password is required'
  return errs
}

export function SignInForm({ onForgotPassword }) {
  const [values, setValues] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')
  const [success, setSuccess] = useState(false)

  function handleChange(e) {
    const next = { ...values, [e.target.name]: e.target.value }
    setValues(next)
    if (submitted) setErrors(validate(next))
  }

  function handleBlur(e) {
    if (!submitted) {
      const fieldErrs = validate(values)
      setErrors((prev) => ({
        ...prev,
        [e.target.name]: fieldErrs[e.target.name],
      }))
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setLoading(true)
    setServerError('')
    try {
      await signInWithEmail(values)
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
        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
          <svg viewBox="0 0 20 20" fill="none" className="w-6 h-6 text-green-600" aria-hidden="true">
            <path d="M5 10l4 4 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="font-semibold text-slate-800">Welcome back!</p>
        <p className="text-sm text-slate-500 mt-1">Signed in successfully.</p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Sign in"
      className="flex flex-col gap-4"
    >
      {serverError && (
        <div role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3 animate-fade-in">
          {serverError}
        </div>
      )}

      <Input
        label="Email"
        id="signin-email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        required
        value={values.email}
        error={errors.email}
        onChange={handleChange}
        onBlur={handleBlur}
      />

      <div className="flex flex-col gap-1">
        <PasswordInput
          label="Password"
          id="signin-password"
          name="password"
          autoComplete="current-password"
          placeholder="••••••••"
          required
          value={values.password}
          error={errors.password}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        <button
          type="button"
          onClick={onForgotPassword}
          className="self-end text-xs text-brand-600 hover:text-brand-700 font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 rounded"
        >
          Forgot password?
        </button>
      </div>

      <Button type="submit" loading={loading} className="mt-1">
        Sign In
      </Button>
    </form>
  )
}
