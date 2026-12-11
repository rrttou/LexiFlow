import { supabase } from './supabase'

/**
 * Register a new user and optionally create their profiles row.
 * @param {{ displayName: string, email: string, password: string }} params
 */
export async function signUpWithEmail({ displayName, email, password }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { display_name: displayName } },
  })
  if (error) throw error

  // TODO: create profiles row once the table exists
  // const { error: profileError } = await supabase.from('profiles').insert({
  //   id: data.user.id,
  //   display_name: displayName,
  //   email,
  //   created_at: new Date().toISOString(),
  // })
  // if (profileError) throw profileError

  return data
}

/**
 * Sign in an existing user.
 * @param {{ email: string, password: string }} params
 */
export async function signInWithEmail({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return data
}

/**
 * Send a password-reset email.
 * @param {{ email: string }} params
 */
export async function resetPasswordForEmail({ email }) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/auth/reset-password`,
  })
  if (error) throw error
}
