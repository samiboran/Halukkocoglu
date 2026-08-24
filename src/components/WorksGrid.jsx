import { theme } from '../lib/theme.js'

export default function WorksGrid({ items }) {
  return (
    <section id="works" style={{ padding: '48px 32px', background: theme.bg }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 24 }}>
        <div style={{ fontFamily: theme.font.body, fontSize: 12, letterSpacing: '0.14em', color: theme.muted }}>
          SELECTED WORKS
        </div>
        <a href="#" style={{ fontFamily: theme.font.body, fontSize: 12, letterSpacing: '0.08em', color: theme.ink, textDecoration: 'none' }}>
          VIEW ALL WORKS →
        </a>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 24,
        }}
      >
        {items.map((w) => (
          <div key={w.id}>
            <div
              style={{
                aspectRatio: '1 / 1',
                backgroundImage: `url(${w.image_url})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                background: '#ddd',
                marginBottom: 12,
              }}
            />
            <div style={{ fontFamily: theme.font.body, fontSize: 14, color: theme.ink, fontWeight: 600 }}>
              {w.title}, {w.year}
            </div>
            <div style={{ fontFamily: theme.font.body, fontSize: 13, color: theme.muted, marginTop: 2 }}>
              {w.material} · {w.dims}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
