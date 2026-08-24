import { createClient } from '@supabase/supabase-js'

// Supabase URL/anon key .env dosyasından okunuyor:
//   VITE_SUPABASE_URL=...
//   VITE_SUPABASE_ANON_KEY=...
// Bu değerler girilene kadar `supabase` null kalır ve site/admin mock
// veriyle çalışmaya devam eder (bkz. Home.jsx, Admin.jsx).
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

// --- works -------------------------------------------------------------
// tablo: works (id uuid pk, title text, year int, material text, dims text,
//               image text, is_latest boolean, sort_order int, created_at timestamptz)

export async function fetchWorks() {
  const { data, error } = await supabase
    .from('works')
    .select('*')
    .order('sort_order', { ascending: true })
  if (error) throw error
  return data
}

export async function fetchLatestWork() {
  const { data, error } = await supabase
    .from('works')
    .select('*')
    .eq('is_latest', true)
    .limit(1)
    .maybeSingle()
  if (error) throw error
  return data
}

export async function saveWork(work) {
  const { data, error } = await supabase.from('works').upsert(work).select().single()
  if (error) throw error
  return data
}

export async function deleteWork(id) {
  const { error } = await supabase.from('works').delete().eq('id', id)
  if (error) throw error
}

// --- exhibitions ---------------------------------------------------------
// tablo: exhibitions (id uuid pk, year int, title text, location text,
//                      sort_order int, created_at timestamptz)

export async function fetchExhibitions() {
  const { data, error } = await supabase
    .from('exhibitions')
    .select('*')
    .order('sort_order', { ascending: true })
  if (error) throw error
  return data
}

export async function saveExhibition(exhibition) {
  const { data, error } = await supabase.from('exhibitions').upsert(exhibition).select().single()
  if (error) throw error
  return data
}

export async function deleteExhibition(id) {
  const { error } = await supabase.from('exhibitions').delete().eq('id', id)
  if (error) throw error
}

// --- site_settings ---------------------------------------------------------
// tablo: site_settings (id int pk, tek satır id=1, about_text text,
//                        contact_email text, contact_instagram text,
//                        contact_whatsapp text, contact_location text)

export async function fetchSiteSettings() {
  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .eq('id', 1)
    .maybeSingle()
  if (error) throw error
  return data
}

export async function saveSiteSettings(settings) {
  const { data, error } = await supabase
    .from('site_settings')
    .upsert({ id: 1, ...settings })
    .select()
    .single()
  if (error) throw error
  return data
}

// --- auth ---------------------------------------------------------

export async function signIn(email, password) {
  return supabase.auth.signInWithPassword({ email, password })
}

export async function signOut() {
  return supabase.auth.signOut()
}
