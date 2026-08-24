import { theme } from '../lib/theme.js'

const linkStyle = {
  color: theme.ink,
  textDecoration: 'none',
  fontFamily: theme.font.body,
  fontSize: 13,
  letterSpacing: '0.08em',
  fontWeight: 600,
}

export default function Navbar() {
  return (
    <header
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        padding: '20px 32px',
        background: theme.bg,
        borderBottom: `1px solid ${theme.border}`,
      }}
    >
      <div>
        <div style={{ fontFamily: theme.font.display, fontSize: 20, letterSpacing: '0.02em', color: theme.ink }}>
          HALUK KOÇOĞLU
        </div>
        <div style={{ fontFamily: theme.font.body, fontSize: 11, letterSpacing: '0.18em', color: theme.muted, marginTop: 2 }}>
          SCULPTURE · CERAMICS
        </div>
      </div>

      <nav style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center' }}>
        <a href="#works" style={linkStyle}>WORKS</a>
        <a href="#about" style={linkStyle}>ABOUT</a>
        <a href="#exhibitions" style={linkStyle}>EXHIBITIONS</a>
        <button
          onClick={() => navigator.share ? navigator.share({ title: 'Haluk Koçoğlu', url: window.location.href }) : null}
          style={{
            background: theme.pill,
            color: '#fff',
            border: 'none',
            borderRadius: 999,
            padding: '10px 22px',
            fontFamily: theme.font.body,
            fontWeight: 600,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          Paylaş
        </button>
      </nav>
    </header>
  )
}
