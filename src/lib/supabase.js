import { createClient } from '@supabase/supabase-js'

// TODO: yeni bir Supabase projesi açılınca (Artı Poz'dan ayrı, kendi projesi)
// bu iki değeri .env dosyasından okuyacak şekilde doldur:
//   VITE_SUPABASE_URL=...
//   VITE_SUPABASE_ANON_KEY=...
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null
