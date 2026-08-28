import { useMemo, useState } from 'react'
import { theme } from '../lib/theme.js'

const FILTERS = [
  { id: 'all', label: 'ALL WORKS' },
  { id: 'available', label: 'AVAILABLE' },
  { id: 'sold', label: 'SOLD' },
]

// works'ü categories.sort_order'a göre üst kategori → alt kategori
// gruplarına ayırır. Kategorisi olmayan eserler en sonda "Diğer" altında
// toplanır ki hiçbir eser sessizce kaybolmasın.
function buildGroups(works, categories) {
  const bySortOrder = (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)
  const byCategorySort = (a, b) => (a.category_sort ?? 0) - (b.category_sort ?? 0)

  const topCategories = categories.filter((c) => !c.parent).sort(bySortOrder)
  const subCategoriesOf = (name) => categories.filter((c) => c.parent === name).sort(bySortOrder)

  const groups = topCategories
    .map((cat) => {
      const subs = subCategoriesOf(cat.name)
      if (subs.length === 0) {
        const catWorks = works.filter((w) => w.category === cat.name).sort(byCategorySort)
        return catWorks.length ? { name: cat.name, subgroups: [{ name: null, works: catWorks }] } : null
      }
      const subgroups = subs
        .map((sub) => ({
          name: sub.name,
          works: works.filter((w) => w.category === cat.name && w.subcategory === sub.name).sort(byCategorySort),
        }))
        .filter((s) => s.works.length > 0)
      return subgroups.length ? { name: cat.name, subgroups } : null
    })
    .filter(Boolean)

  const uncategorized = works.filter((w) => !w.category).sort(byCategorySort)
  if (uncategorized.length) {
    groups.push({ name: 'Diğer', subgroups: [{ name: null, works: uncategorized }] })
  }

  return groups
}

function WorkCard({ work }) {
  const sold = work.status === 'sold'
  return (
    <div>
      <div
        style={{
          position: 'relative',
          aspectRatio: '1 / 1',
          backgroundColor: '#ddd',
          backgroundImage: `url(${work.image_url})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          marginBottom: 12,
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: 8,
            left: 8,
            background: sold ? '#B3261E' : '#2E7D32',
            color: '#fff',
            fontFamily: theme.font.body,
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: '0.06em',
            padding: '3px 8px',
            borderRadius: 999,
            textTransform: 'uppercase',
          }}
        >
          {sold ? 'Sold' : 'Available'}
        </span>
      </div>
      <div style={{ fontFamily: theme.font.body, fontSize: 14, color: theme.ink, fontWeight: 600 }}>
        {work.title}, {work.year}
      </div>
      <div style={{ fontFamily: theme.font.body, fontSize: 13, color: theme.muted, marginTop: 2 }}>
        {work.material} · {work.dims}
      </div>
    </div>
  )
}

export default function WorksGrid({ works, categories }) {
  const [filter, setFilter] = useState('all')

  const filtered = useMemo(() => {
    if (filter === 'all') return works
    return works.filter((w) => (w.status || 'available') === filter)
  }, [works, filter])

  const groups = useMemo(() => buildGroups(filtered, categories), [filtered, categories])

  return (
    <section id="works" style={{ padding: '48px 32px', background: theme.bg }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, borderBottom: `1px solid ${theme.border}`, marginBottom: 32 }}>
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: `2px solid ${filter === f.id ? theme.ink : 'transparent'}`,
              cursor: 'pointer',
              padding: '0 0 12px',
              fontFamily: theme.font.body,
              fontSize: 12,
              letterSpacing: '0.14em',
              fontWeight: filter === f.id ? 700 : 600,
              color: filter === f.id ? theme.ink : theme.muted,
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {groups.map((group) => (
        <div key={group.name} style={{ marginBottom: 40 }}>
          <div style={{ fontFamily: theme.font.serif, fontSize: 22, color: theme.ink, marginBottom: 20 }}>
            {group.name}
          </div>
          {group.subgroups.map((sub) => (
            <div key={sub.name || '_'} style={{ marginBottom: 28 }}>
              {sub.name && (
                <div style={{ fontFamily: theme.font.body, fontSize: 12, letterSpacing: '0.1em', color: theme.muted, marginBottom: 14, textTransform: 'uppercase' }}>
                  {sub.name}
                </div>
              )}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 24 }}>
                {sub.works.map((w) => (
                  <WorkCard key={w.id ?? w._key} work={w} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}

      {groups.length === 0 && (
        <div style={{ fontFamily: theme.font.body, fontSize: 14, color: theme.muted }}>
          Bu filtreye uyan eser yok.
        </div>
      )}
    </section>
  )
}
