import { useState } from 'react'
import { SignInForm } from './SignInForm'
import { SignUpForm } from './SignUpForm'
import { ForgotPasswordForm } from './ForgotPasswordForm'

const MODES = ['signIn', 'signUp']

const HEADINGS = {
  signIn: { title: 'Welcome back', subtitle: 'Sign in to continue learning' },
  signUp: { title: 'Start learning today', subtitle: 'Create your free account' },
  forgotPassword: { title: 'Reset password', subtitle: null },
}

export function AuthPage() {
  const [mode, setMode] = useState('signIn')

  const { title, subtitle } = HEADINGS[mode]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10 bg-gradient-to-br from-violet-50 via-white to-indigo-50">
      {/* Logo */}
      <div className="mb-7 text-center">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg shadow-brand-300/40 mx-auto mb-3">
          <span className="text-white font-bold text-2xl tracking-tight select-none" aria-hidden="true">
            Lx
          </span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight leading-tight">
          LexiFlow
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">English made effortless</p>
      </div>

      {/* Card */}
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-card ring-1 ring-slate-200/60 overflow-hidden">
        {/* Tabs – hidden in forgotPassword mode */}
        {mode !== 'forgotPassword' ? (
          <div className="flex border-b border-slate-100" role="tablist" aria-label="Authentication mode">
            {MODES.map((m) => (
              <button
                key={m}
                role="tab"
                aria-selected={mode === m}
                type="button"
                onClick={() => setMode(m)}
                className={[
                  'flex-1 py-3.5 text-sm font-medium transition-colors relative focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-400',
                  mode === m ? 'text-brand-600' : 'text-slate-400 hover:text-slate-600',
                ].join(' ')}
              >
                {m === 'signIn' ? 'Sign In' : 'Sign Up'}
                {mode === m && (
                  <span
                    className="absolute bottom-0 left-4 right-4 h-0.5 bg-brand-500 rounded-t-full"
                    aria-hidden="true"
                  />
                )}
              </button>
            ))}
          </div>
        ) : (
          <div className="px-7 pt-6 pb-0">
            <button
              type="button"
              onClick={() => setMode('signIn')}
              className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 rounded"
            >
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" aria-hidden="true">
                <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back to Sign In
            </button>
          </div>
        )}

        {/* Form area */}
        <div className="px-7 pt-5 pb-7" key={mode}>
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-slate-900 leading-tight">{title}</h2>
            {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
          </div>

          <div className="animate-slide-up">
            {mode === 'signIn' && (
              <SignInForm onForgotPassword={() => setMode('forgotPassword')} />
            )}
            {mode === 'signUp' && <SignUpForm />}
            {mode === 'forgotPassword' && (
              <ForgotPasswordForm onBack={() => setMode('signIn')} />
            )}
          </div>
        </div>
      </div>

      <p className="mt-6 text-xs text-slate-400">
        © {new Date().getFullYear()} LexiFlow
      </p>
    </div>
  )
}
