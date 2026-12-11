import { useState } from 'react'
import InputField from '../ui/InputField'
import Spinner from '../ui/Spinner'

function validate({ displayName, email, password, confirmPassword }) {
  const errors = {}
  if (!displayName.trim()) errors.displayName = 'Name is required'
  if (!email.trim()) errors.email = 'Email is required'
  else if (!/\S+@\S+\.\S+/.test(email)) errors.email = 'Enter a valid email'
  if (!password) errors.password = 'Password is required'
  else if (password.length < 8) errors.password = 'At least 8 characters'
  if (!confirmPassword) errors.confirmPassword = 'Please confirm your password'
  else if (password !== confirmPassword) errors.confirmPassword = 'Passwords do not match'
  return errors
}

export default function SignUpForm({ onSignUp }) {
  const [fields, setFields] = useState({ displayName: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')
  const [success, setSuccess] = useState(false)

  const set = (key) => (e) => setFields((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setServerError('')
    const validationErrors = validate(fields)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setErrors({})
    setLoading(true)
    const { error } = await onSignUp({
      email: fields.email,
      password: fields.password,
      displayName: fields.displayName,
    })
    setLoading(false)
    if (error) {
      setServerError(error.message)
    } else {
      setSuccess(true)
    }
  }

  if (success) {
    return (
      <div className="text-center py-8 animate-slide-up">
        <div className="text-5xl mb-4">✉️</div>
        <h3 className="text-xl font-semibold text-slate-800 mb-2">Check your inbox</h3>
        <p className="text-slate-500 text-sm leading-relaxed">
          We sent a confirmation link to <span className="font-medium text-slate-700">{fields.email}</span>.
          <br />Open it to activate your account.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 animate-slide-up">
      <InputField
        label="Display name"
        id="displayName"
        type="text"
        placeholder="Alex"
        value={fields.displayName}
        onChange={set('displayName')}
        error={errors.displayName}
        autoComplete="name"
      />
      <InputField
        label="Email"
        id="email-signup"
        type="email"
        placeholder="you@example.com"
        value={fields.email}
        onChange={set('email')}
        error={errors.email}
        autoComplete="email"
      />
      <InputField
        label="Password"
        id="password-signup"
        type="password"
        placeholder="Min. 8 characters"
        value={fields.password}
        onChange={set('password')}
        error={errors.password}
        autoComplete="new-password"
      />
      <InputField
        label="Confirm password"
        id="confirmPassword"
        type="password"
        placeholder="Repeat your password"
        value={fields.confirmPassword}
        onChange={set('confirmPassword')}
        error={errors.confirmPassword}
        autoComplete="new-password"
      />

      {serverError && (
        <p className="text-sm text-red-500 bg-red-50 border border-red-100 rounded-lg px-4 py-3 animate-fade-in">
          {serverError}
        </p>
      )}

      <button type="submit" disabled={loading} className="btn-primary mt-1 flex items-center justify-center gap-2">
        {loading ? <><Spinner /> Creating account…</> : 'Create account'}
      </button>
    </form>
  )
}
