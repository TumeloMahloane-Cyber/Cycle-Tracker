import { supabase } from './supabaseClient.js';

export async function getSession() 
{
  const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
      return data.session;
}

export async function requireAuth() 
{
  const session = await getSession();
      if (!session) 
        {
          window.location.replace('login.html');
          return null;
        }
      return session;
}

export async function redirectIfAuthenticated(target = 'dashboard.html') 
{
const session = await getSession();
  if (session) 
    {
      window.location.replace(target);
    }
}

export async function loginUser(email, password) 
{
    const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim().toLowerCase(), password});
    if (error) throw error;
    return data;
}

export async function registerUser(
  {
  fullName,
  email,
  password,
  avgCycleLength,
  avgPeriodLength,
  lastPeriodStart
  })

  {
    const normalizedEmail = email.trim().toLowerCase();

    const { data, error } = await supabase.auth.signUp({
      email: normalizedEmail,
      password,
      options: {data: { full_name: fullName }}
  
  });
  if (error) throw error;

  if (!data.user || (Array.isArray(data.user.identities) && data.user.identities.length === 0)) 
    {
        throw new Error('An account with this email already exists. Please log in instead.');
    }

  const { error: profileError } = await supabase.from('user_profiles').upsert({
    id: data.user.id,
    email: normalizedEmail,
    full_name: fullName,
    avg_cycle_length: Number(avgCycleLength) || 28,
    avg_period_length: Number(avgPeriodLength) || 5,
    last_period_start: lastPeriodStart || null
  });

  if (profileError) 
    {
      if (profileError.code === '23505') 
        {
          throw new Error('An account with this email already exists. Please log in instead.');
        }
    throw profileError;
  }

  return data;
}

export async function logoutUser() 
{
  await supabase.auth.signOut();
  window.location.replace('index.html');
}