import { useState } from 'react'
import { theme } from '../lib/theme.js'
import { works as mockWorks, exhibitions as mockExhibitions, about as mockAbout, contact as mockContact } from '../lib/data.js'

// Artı Poz Admin.jsx ile AYNI DÜZEN: sayfa bazlı grupluu sol menü
// (Ana Sayfa / Eserler / Sergiler / Site Ayarları), her sekme kendi
// içerik + görsel alanlarını yönetir. Şu an mock state ile çalışıyor —
// Supabase projesi açılınca lib/supabase.js üzerinden gerçek tablolara bağlanacak
// (works, exhibitions, site_settings — Artı Poz'daki artworks/page_content mantığı).

const TABS = [
  { id: 'ana-sayfa', label: 'Ana Sayfa' },
  { id: 'eserler', label: 'Eserler' },
  { id: 'sergiler', label: 'Sergiler' },
  { id: 'site-ayarlari', label: 'Site Ayarları' },
]

const sidebarBtn = (active) => ({
  display: 'block',
  width: '100%',
  textAlign: 'left',
  padding: '10px 14px',
  marginBottom: 4,
  borderRadius: 8,
  border: 'none',
  background: active ? theme.ink : 'transparent',
  color: active ? '#fff' : theme.ink,
  fontFamily: theme.font.body,
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
})

const card = {
  background: theme.surface,
  border: `1px solid ${theme.border}`,
  borderRadius: 12,
  padding: 20,
  marginBottom: 16,
}

export default function Admin() {
  const [tab, setTab] = useState('ana-sayfa')
  const [works, setWorks] = useState(mockWorks)
  const [exhibitions, setExhibitions] = useState(mockExhibitions)
  const [about, setAbout] = useState(mockAbout.text)
  const [contact, setContact] = useState(mockContact)

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: theme.bg, fontFamily: theme.font.body }}>
      <aside style={{ width: 220, borderRight: `1px solid ${theme.border}`, padding: '24px 16px' }}>
        <div style={{ fontFamily: theme.font.display, fontSize: 16, marginBottom: 20 }}>ADMIN</div>
        {TABS.map((t) => (
          <button key={t.id} style={sidebarBtn(tab === t.id)} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </aside>

      <main style={{ flex: 1, padding: 28, maxWidth: 760 }}>
        {tab === 'ana-sayfa' && (
          <div style={card}>
            <h3 style={{ marginTop: 0 }}>Hero / Son Eser</h3>
            <p style={{ color: theme.muted, fontSize: 13 }}>
              Ana sayfadaki büyük görsel ve "LATEST WORK" metni buradan güncellenecek
              (görsel yükleme Artı Poz'daki Görseller sekmesindeki IMAGE_SLOTS mantığıyla bağlanacak).
            </p>
          </div>
        )}

        {tab === 'eserler' && (
          <div>
            {works.map((w, i) => (
              <div key={w.id} style={card}>
                <input
                  value={w.title}
                  onChange={(e) => {
                    const next = [...works]
                    next[i] = { ...w, title: e.target.value }
                    setWorks(next)
                  }}
                  style={{ display: 'block', width: '100%', marginBottom: 8, padding: 8, border: `1px solid ${theme.border}`, borderRadius: 6 }}
                />
                <div style={{ display: 'flex', gap: 8 }}>
                  <input defaultValue={w.year} placeholder="Yıl" style={{ flex: 1, padding: 8, border: `1px solid ${theme.border}`, borderRadius: 6 }} />
                  <input defaultValue={w.material} placeholder="Malzeme" style={{ flex: 1, padding: 8, border: `1px solid ${theme.border}`, borderRadius: 6 }} />
                  <input defaultValue={w.dims} placeholder="Ölçü" style={{ flex: 1, padding: 8, border: `1px solid ${theme.border}`, borderRadius: 6 }} />
                </div>
              </div>
            ))}
            <button style={{ ...sidebarBtn(true), width: 'auto', padding: '10px 20px' }}>+ Yeni Eser</button>
          </div>
        )}

        {tab === 'sergiler' && (
          <div>
            {exhibitions.map((e, i) => (
              <div key={i} style={card}>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input defaultValue={e.year} style={{ width: 90, padding: 8, border: `1px solid ${theme.border}`, borderRadius: 6 }} />
                  <input defaultValue={e.title} style={{ flex: 1, padding: 8, border: `1px solid ${theme.border}`, borderRadius: 6 }} />
                  <input defaultValue={e.location} style={{ width: 160, padding: 8, border: `1px solid ${theme.border}`, borderRadius: 6 }} />
                </div>
              </div>
            ))}
            <button style={{ ...sidebarBtn(true), width: 'auto', padding: '10px 20px' }}>+ Yeni Sergi</button>
          </div>
        )}

        {tab === 'site-ayarlari' && (
          <div style={card}>
            <h3 style={{ marginTop: 0 }}>Hakkında Metni</h3>
            <textarea
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              rows={4}
              style={{ width: '100%', padding: 10, border: `1px solid ${theme.border}`, borderRadius: 6, marginBottom: 16 }}
            />
            <h3>İletişim</h3>
            <input defaultValue={contact.email} style={{ display: 'block', width: '100%', marginBottom: 8, padding: 8, border: `1px solid ${theme.border}`, borderRadius: 6 }} />
            <input defaultValue={contact.instagram} style={{ display: 'block', width: '100%', marginBottom: 8, padding: 8, border: `1px solid ${theme.border}`, borderRadius: 6 }} />
            <input defaultValue={contact.whatsapp} style={{ display: 'block', width: '100%', marginBottom: 8, padding: 8, border: `1px solid ${theme.border}`, borderRadius: 6 }} />
            <input defaultValue={contact.location} style={{ display: 'block', width: '100%', padding: 8, border: `1px solid ${theme.border}`, borderRadius: 6 }} />
          </div>
        )}
      </main>
    </div>
  )
}
