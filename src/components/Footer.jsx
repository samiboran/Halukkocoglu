import { theme } from '../lib/theme.js'

const colTitle = {
  fontFamily: theme.font.body,
  fontSize: 12,
  letterSpacing: '0.14em',
  color: theme.muted,
  marginBottom: 16,
}

export default function Footer({ about, exhibitions, contact }) {
  return (
    <footer style={{ borderTop: `1px solid ${theme.border}`, padding: '40px 32px 24px', background: theme.bg }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 32,
        }}
      >
        <div id="about">
          <div style={colTitle}>ABOUT</div>
          <p style={{ fontFamily: theme.font.body, fontSize: 14, color: theme.ink, lineHeight: 1.6, maxWidth: 320 }}>
            {about.text}
          </p>
          <a href="#" style={{ fontFamily: theme.font.body, fontSize: 12, color: theme.ink, textDecoration: 'none', letterSpacing: '0.08em' }}>
            READ MORE
          </a>
        </div>

        <div id="exhibitions">
          <div style={colTitle}>EXHIBITIONS</div>
          {exhibitions.map((e, i) => (
            <div key={i} style={{ display: 'flex', gap: 16, fontFamily: theme.font.body, fontSize: 14, color: theme.ink, marginBottom: 10 }}>
              <span style={{ color: theme.muted, minWidth: 36 }}>{e.year}</span>
              <span>{e.title}, {e.location}</span>
            </div>
          ))}
          <a href="#" style={{ fontFamily: theme.font.body, fontSize: 12, color: theme.ink, textDecoration: 'none', letterSpacing: '0.08em' }}>
            VIEW ALL EXHIBITIONS →
          </a>
        </div>

        <div>
          <div style={colTitle}>CONTACT</div>
          <div style={{ fontFamily: theme.font.body, fontSize: 14, color: theme.ink, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span>✉ {contact.email}</span>
            <span>📷 {contact.instagram}</span>
            <span>💬 {contact.whatsapp}</span>
            <span>📍 {contact.location}</span>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 32, fontFamily: theme.font.body, fontSize: 12, color: theme.muted }}>
        © {new Date().getFullYear()} Haluk Koçoğlu
      </div>
    </footer>
  )
}
