import { theme } from '../lib/theme.js'

// Basit placeholder — Supabase Auth bağlanınca Artı Poz'daki Login.jsx
// mantığıyla (email+şifre, admin rolü kontrolü) doldurulacak.
export default function Login() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: theme.bg, fontFamily: theme.font.body }}>
      <div style={{ background: theme.surface, padding: 32, borderRadius: 12, border: `1px solid ${theme.border}`, width: 320 }}>
        <h2 style={{ fontFamily: theme.font.display, marginTop: 0 }}>Giriş</h2>
        <input placeholder="E-posta" style={{ display: 'block', width: '100%', marginBottom: 8, padding: 10, border: `1px solid ${theme.border}`, borderRadius: 6 }} />
        <input placeholder="Şifre" type="password" style={{ display: 'block', width: '100%', marginBottom: 16, padding: 10, border: `1px solid ${theme.border}`, borderRadius: 6 }} />
        <button style={{ width: '100%', padding: 10, background: theme.ink, color: '#fff', border: 'none', borderRadius: 6, fontWeight: 600 }}>
          Giriş Yap
        </button>
      </div>
    </div>
  )
}
