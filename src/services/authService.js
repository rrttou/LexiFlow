// Auth service – thin wrapper that will delegate to Supabase.
// Swap the simulated responses for the TODO implementations when you wire up the backend.
// For the real React-state-aware version see src/hooks/useAuth.js.

// import { supabase } from './supabase'

/**
 * Register a new user and create their profiles row.
 * @param {{ displayName: string, email: string, password: string }} params
 * @returns {Promise<{ user: object }>}
 */
export async function signUpWithEmail({ displayName, email, password }) {
  // TODO: Step 1 – create auth user
  // const { data, error } = await supabase.auth.signUp({
  //   email,
  //   password,
  //   options: { data: { display_name: displayName } },
  // })
  // if (error) throw error
  //
  // TODO: Step 2 – create profiles row (needs INSERT RLS policy on `profiles` table)
  // const { error: profileError } = await supabase.from('profiles').insert({
  //   id: data.user.id,
  //   display_name: displayName,
  //   email,
  //   created_at: new Date().toISOString(),
  // })
  // if (profileError) throw profileError
  //
  // return data

  await delay(900)
  if (email.toLowerCase() === 'taken@example.com') {
    throw new Error('An account with this email already exists.')
  }
  return { user: { id: 'stub-uid', email, displayName } }
}

/**
 * Sign in an existing user.
 * @param {{ email: string, password: string }} params
 * @returns {Promise<{ user: object, session: object }>}
 */
export async function signInWithEmail({ email, password }) {
  // TODO: replace with Supabase
  // const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  // if (error) throw error
  // return data

  await delay(900)
  void password
  return { user: { id: 'stub-uid', email } }
}

/**
 * Send a password-reset email.
 * @param {{ email: string }} params
 */
export async function resetPasswordForEmail({ email }) {
  // TODO: replace with Supabase
  // const { error } = await supabase.auth.resetPasswordForEmail(email, {
  //   redirectTo: `${window.location.origin}/auth/reset-password`,
  // })
  // if (error) throw error

  await delay(700)
  void email
  return { success: true }
}

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms))
}
