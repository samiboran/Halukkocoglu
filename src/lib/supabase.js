import { createClient } from '@supabase/supabase-js'

// Supabase URL/anon key .env dosyasından okunuyor:
//   VITE_SUPABASE_URL=...
//   VITE_SUPABASE_ANON_KEY=...
// Bu değerler girilene kadar `supabase` null kalır ve site/admin mock
// veriyle çalışmaya devam eder (bkz. fetchSiteData.js, Admin.jsx).
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

// --- works -------------------------------------------------------------
// tablo: works (id bigint identity pk, title, year, material, dims,
//               image_url, sort_order, created_at) — bkz. supabase_setup.sql

export async function fetchWorks() {
  const { data, error } = await supabase
    .from('works')
    .select('*')
    .order('sort_order', { ascending: true })
  if (error) throw error
  return data
}

// id varsa güncelleme, yoksa ekleme yapar (id "generated always as
// identity" olduğu için yeni satırda gönderilmemeli).
export async function saveWork(work) {
  const { id, _key, ...payload } = work
  if (id) {
    const { data, error } = await supabase.from('works').update(payload).eq('id', id).select().single()
    if (error) throw error
    return data
  }
  const { data, error } = await supabase.from('works').insert(payload).select().single()
  if (error) throw error
  return data
}

export async function deleteWork(id) {
  const { error } = await supabase.from('works').delete().eq('id', id)
  if (error) throw error
}

// is_featured tek eserde true olmalı (Hero'nun "Latest Work" metni buradan
// gelir) — önce herkesi false yapıp sonra seçileni true yapar.
export async function setFeaturedWork(id) {
  const { error: clearError } = await supabase.from('works').update({ is_featured: false }).neq('id', id)
  if (clearError) throw clearError
  const { error: setError } = await supabase.from('works').update({ is_featured: true }).eq('id', id)
  if (setError) throw setError
}

export async function clearFeaturedExcept(id) {
  const { error } = await supabase.from('works').update({ is_featured: false }).neq('id', id)
  if (error) throw error
}

export async function setWorkSelected(id, selected) {
  const { error } = await supabase.from('works').update({ is_selected: selected }).eq('id', id)
  if (error) throw error
}

// --- exhibitions ---------------------------------------------------------
// tablo: exhibitions (id bigint identity pk, year, title, location,
//                      sort_order, created_at)

export async function fetchExhibitions() {
  const { data, error } = await supabase
    .from('exhibitions')
    .select('*')
    .order('sort_order', { ascending: true })
  if (error) throw error
  return data
}

export async function saveExhibition(exhibition) {
  const { id, _key, ...payload } = exhibition
  if (id) {
    const { data, error } = await supabase.from('exhibitions').update(payload).eq('id', id).select().single()
    if (error) throw error
    return data
  }
  const { data, error } = await supabase.from('exhibitions').insert(payload).select().single()
  if (error) throw error
  return data
}

export async function deleteExhibition(id) {
  const { error } = await supabase.from('exhibitions').delete().eq('id', id)
  if (error) throw error
}

// --- site_settings ---------------------------------------------------------
// tablo: site_settings (key text pk, value text) — key/value satırları:
// about_text, contact_email, contact_instagram, contact_whatsapp,
// contact_location, hero_title, hero_year, hero_material, hero_dims,
// hero_image_url

export async function fetchSiteSettings() {
  const { data, error } = await supabase.from('site_settings').select('key, value')
  if (error) throw error
  return Object.fromEntries((data || []).map((row) => [row.key, row.value]))
}

export async function saveSiteSettings(settings) {
  const rows = Object.entries(settings).map(([key, value]) => ({ key, value: value == null ? '' : String(value) }))
  const { error } = await supabase.from('site_settings').upsert(rows, { onConflict: 'key' })
  if (error) throw error
}

// --- categories ---------------------------------------------------------
// tablo: categories (id bigint identity pk, name unique, parent, sort_order)
// parent null ise üst kategori, doluysa üst kategorinin adı (alt kategori).
// bkz. supabase_categories_migration.sql

export async function fetchCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('sort_order', { ascending: true })
  if (error) throw error
  return data
}

export async function updateCategorySortOrder(id, sort_order) {
  const { error } = await supabase.from('categories').update({ sort_order }).eq('id', id)
  if (error) throw error
}

// --- storage ---------------------------------------------------------
// bucket: site-images (public) — Artı Poz'daki uploadToStorage ile aynı kalıp.

export async function uploadToStorage(file) {
  const ext = file.name.split('.').pop()
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`
  const { error } = await supabase.storage.from('site-images').upload(path, file)
  if (error) throw error
  const { data } = supabase.storage.from('site-images').getPublicUrl(path)
  return data.publicUrl
}

// --- auth ---------------------------------------------------------

export async function signIn(email, password) {
  return supabase.auth.signInWithPassword({ email, password })
}

export async function signOut() {
  return supabase.auth.signOut()
}
