import { theme } from '../lib/theme.js'

// works.is_selected işaretli eserlerden ilk 4'ü gösterir (admin sırası
// için category_sort'a göre sıralanır). Hiç seçili eser yoksa hiç render
// olmaz — boş bölüm göstermek yerine.
export default function SelectedWorks({ works }) {
  const selected = [...works]
    .filter((w) => w.is_selected)
    .sort((a, b) => (a.category_sort ?? 0) - (b.category_sort ?? 0))
    .slice(0, 4)

  if (!selected.length) return null

  return (
    <section style={{ padding: '48px 32px', background: theme.bg }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 24 }}>
        <div style={{ fontFamily: theme.font.body, fontSize: 12, letterSpacing: '0.14em', color: theme.muted }}>
          SELECTED WORKS
        </div>
        <a href="#works" style={{ fontFamily: theme.font.body, fontSize: 12, letterSpacing: '0.08em', color: theme.ink, textDecoration: 'none' }}>
          VIEW ALL WORKS →
        </a>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 24 }}>
        {selected.map((w) => (
          <div key={w.id ?? w._key}>
            <div
              style={{
                aspectRatio: '1 / 1',
                backgroundColor: '#ddd',
                backgroundImage: `url(${w.image_url})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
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
