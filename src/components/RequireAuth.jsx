import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { supabase } from '../lib/supabase.js'
import { theme } from '../lib/theme.js'

// Supabase henüz bağlanmadıysa (env boş) giriş zorunlu tutulmaz —
// admin yerelde mock veriyle serbestçe önizlenebilir. Bağlanınca
// oturum kontrolü devreye girer.
export default function RequireAuth({ children }) {
  const [checking, setChecking] = useState(Boolean(supabase))
  const [authed, setAuthed] = useState(!supabase)

  useEffect(() => {
    if (!supabase) return

    supabase.auth.getSession().then(({ data }) => {
      setAuthed(Boolean(data.session))
      setChecking(false)
    })

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthed(Boolean(session))
    })

    return () => sub.subscription.unsubscribe()
  }, [])

  if (checking) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: theme.bg, fontFamily: theme.font.body, color: theme.muted }}>
        Yükleniyor...
      </div>
    )
  }

  if (!authed) return <Navigate to="/login" replace />

  return children
}
