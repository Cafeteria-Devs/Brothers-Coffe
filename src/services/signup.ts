import supabase from '../config/supabase';

export async function registerUser(email: string, password: string, name?: string) {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: name?.trim() ? { data: { name: name.trim() } } : undefined,
  });

  if (error) {
    return { success: false, error: error.message };
  }

  return { success: true, data };
}

export default registerUser;
