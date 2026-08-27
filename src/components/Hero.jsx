import { theme } from '../lib/theme.js'

export default function Hero({ work }) {
  return (
    <section
      className="hero-section"
      style={{
        position: 'relative',
        minHeight: '78vh',
        backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.15), rgba(0,0,0,0.55)), url(${work.image_url})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'flex-end',
      }}
    >
      <style>{`
        @media (max-width: 640px) {
          .hero-section { min-height: 46vh !important; }
        }
      `}</style>
      <div style={{ padding: '48px 32px', color: '#fff', maxWidth: 560 }}>
        <div style={{ fontFamily: theme.font.body, fontSize: 11, letterSpacing: '0.2em', opacity: 0.85, marginBottom: 10 }}>
          LATEST WORK
        </div>
        <h1 style={{ fontFamily: theme.font.display, fontSize: 34, margin: 0, lineHeight: 1.15 }}>
          {work.title}, {work.year}
        </h1>
        <div style={{ fontFamily: theme.font.body, fontSize: 15, opacity: 0.9, marginTop: 10 }}>
          {work.material} · {work.dims}
        </div>
        <a
          href="#works"
          style={{
            display: 'inline-block',
            marginTop: 22,
            color: '#fff',
            textDecoration: 'none',
            fontFamily: theme.font.body,
            fontSize: 12,
            letterSpacing: '0.1em',
            borderBottom: '1px solid rgba(255,255,255,0.6)',
            paddingBottom: 3,
          }}
        >
          VIEW WORKS ↓
        </a>
      </div>
    </section>
  )
}
