import { useState } from 'react'
import { Input, PasswordInput } from '../ui/Input'
import { Button } from '../ui/Button'
import { signUpWithEmail } from '../../services/authService'

const INITIAL = { displayName: '', email: '', password: '', confirmPassword: '' }

function validate(vals) {
  const errs = {}
  if (!vals.displayName.trim()) {
    errs.displayName = 'Display name is required'
  } else if (vals.displayName.trim().length < 2) {
    errs.displayName = 'Must be at least 2 characters'
  }
  if (!vals.email.trim()) {
    errs.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(vals.email)) {
    errs.email = 'Enter a valid email address'
  }
  if (!vals.password) {
    errs.password = 'Password is required'
  } else if (vals.password.length < 8) {
    errs.password = 'Password must be at least 8 characters'
  }
  if (!vals.confirmPassword) {
    errs.confirmPassword = 'Please confirm your password'
  } else if (vals.password !== vals.confirmPassword) {
    errs.confirmPassword = 'Passwords do not match'
  }
  return errs
}

export function SignUpForm() {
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
      await signUpWithEmail({
        displayName: values.displayName.trim(),
        email: values.email,
        password: values.password,
      })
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
        <div className="text-4xl mb-3" aria-hidden="true">✉️</div>
        <p className="font-semibold text-slate-800">Check your inbox</p>
        <p className="text-sm text-slate-500 mt-2 leading-relaxed">
          We sent a confirmation link to{' '}
          <span className="font-medium text-slate-700">{values.email}</span>.
          <br />Open it to activate your account.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Sign up"
      className="flex flex-col gap-4"
    >
      {serverError && (
        <div role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3 animate-fade-in">
          {serverError}
        </div>
      )}

      <Input
        label="Display name"
        id="signup-name"
        name="displayName"
        type="text"
        autoComplete="name"
        placeholder="Alex"
        required
        value={values.displayName}
        error={errors.displayName}
        onChange={handleChange}
        onBlur={handleBlur}
      />

      <Input
        label="Email"
        id="signup-email"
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

      <PasswordInput
        label="Password"
        id="signup-password"
        name="password"
        autoComplete="new-password"
        placeholder="Min. 8 characters"
        required
        hint="At least 8 characters"
        value={values.password}
        error={errors.password}
        onChange={handleChange}
        onBlur={handleBlur}
      />

      <PasswordInput
        label="Confirm password"
        id="signup-confirm"
        name="confirmPassword"
        autoComplete="new-password"
        placeholder="Repeat your password"
        required
        value={values.confirmPassword}
        error={errors.confirmPassword}
        onChange={handleChange}
        onBlur={handleBlur}
      />

      <Button type="submit" loading={loading} className="mt-1">
        Create Account
      </Button>
    </form>
  )
}
