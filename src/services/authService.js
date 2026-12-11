import { supabase } from './supabase'

/**
 * Register a new user. The profiles row is created automatically by the
 * on_auth_user_created trigger using the display_name metadata value.
 * @param {{ displayName: string, email: string, password: string }} params
 */
export async function signUpWithEmail({ displayName, email, password }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { display_name: displayName } },
  })
  if (error) throw error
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
