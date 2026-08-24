import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { theme } from '../lib/theme.js'
import { supabase, signIn } from '../lib/supabase.js'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    if (!supabase) {
      setError('Supabase henüz bağlanmadı — .env dosyasına URL/anon key girilince giriş aktif olacak.')
      return
    }
    setLoading(true)
    setError('')
    const { error } = await signIn(email, password)
    setLoading(false)
    if (error) setError(error.message)
    else navigate('/admin')
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: theme.bg, fontFamily: theme.font.body }}>
      <form onSubmit={handleSubmit} style={{ background: theme.surface, padding: 32, borderRadius: 12, border: `1px solid ${theme.border}`, width: 320 }}>
        <h2 style={{ fontFamily: theme.font.display, marginTop: 0 }}>Giriş</h2>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="E-posta"
          required
          style={{ display: 'block', width: '100%', marginBottom: 8, padding: 10, border: `1px solid ${theme.border}`, borderRadius: 6 }}
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Şifre"
          required
          style={{ display: 'block', width: '100%', marginBottom: 16, padding: 10, border: `1px solid ${theme.border}`, borderRadius: 6 }}
        />
        {error && (
          <div style={{ color: '#B3261E', fontSize: 13, marginBottom: 12 }}>{error}</div>
        )}
        <button
          type="submit"
          disabled={loading}
          style={{ width: '100%', padding: 10, background: theme.ink, color: '#fff', border: 'none', borderRadius: 6, fontWeight: 600, cursor: loading ? 'default' : 'pointer', opacity: loading ? 0.7 : 1 }}
        >
          {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
        </button>
      </form>
    </div>
  )
}
