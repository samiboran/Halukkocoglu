import { theme } from '../lib/theme.js'

export default function NotFound() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: theme.font.body, background: theme.bg, color: theme.ink }}>
      Sayfa bulunamadı.
    </div>
  )
}
