import { useState } from 'react'
import InputField from '../ui/InputField'
import Spinner from '../ui/Spinner'

function validate({ email, password }) {
  const errors = {}
  if (!email.trim()) errors.email = 'Email is required'
  else if (!/\S+@\S+\.\S+/.test(email)) errors.email = 'Enter a valid email'
  if (!password) errors.password = 'Password is required'
  return errors
}

export default function SignInForm({ onSignIn }) {
  const [fields, setFields] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')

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
    const { error } = await onSignIn({ email: fields.email, password: fields.password })
    setLoading(false)
    if (error) setServerError(error.message)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 animate-slide-up">
      <InputField
        label="Email"
        id="email-signin"
        type="email"
        placeholder="you@example.com"
        value={fields.email}
        onChange={set('email')}
        error={errors.email}
        autoComplete="email"
      />
      <InputField
        label="Password"
        id="password-signin"
        type="password"
        placeholder="Your password"
        value={fields.password}
        onChange={set('password')}
        error={errors.password}
        autoComplete="current-password"
      />

      <div className="flex justify-end -mt-1">
        <button type="button" className="btn-ghost text-sm">
          Forgot password?
        </button>
      </div>

      {serverError && (
        <p className="text-sm text-red-500 bg-red-50 border border-red-100 rounded-lg px-4 py-3 animate-fade-in">
          {serverError}
        </p>
      )}

      <button type="submit" disabled={loading} className="btn-primary flex items-center justify-center gap-2">
        {loading ? <><Spinner /> Signing in…</> : 'Sign in'}
      </button>
    </form>
  )
}
