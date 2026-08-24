import { useEffect, useState } from 'react'
import { theme } from '../lib/theme.js'
import { works as mockWorks, exhibitions as mockExhibitions, about as mockAbout, contact as mockContact } from '../lib/data.js'
import {
  supabase,
  fetchWorks,
  saveWork,
  deleteWork,
  fetchExhibitions,
  saveExhibition,
  deleteExhibition,
  fetchSiteSettings,
  saveSiteSettings,
  signOut,
} from '../lib/supabase.js'

// Artı Poz Admin.jsx ile AYNI DÜZEN: sayfa bazlı gruplu sol menü
// (Ana Sayfa / Eserler / Sergiler / Site Ayarları). Supabase bağlıysa
// works/exhibitions/site_settings tablolarına okur-yazar; bağlı
// değilse (env boş) mock veri üzerinde yerel önizleme olarak çalışır.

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

const input = {
  padding: 8,
  border: `1px solid ${theme.border}`,
  borderRadius: 6,
  fontFamily: theme.font.body,
  fontSize: 13,
}

const primaryBtn = { ...sidebarBtn(true), width: 'auto', padding: '8px 16px' }
const dangerBtn = { ...primaryBtn, background: '#B3261E' }

function newId() {
  return typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : String(Date.now())
}

function WorkRow({ work, onSaved, onDeleted }) {
  const [draft, setDraft] = useState(work)
  const [status, setStatus] = useState('')

  function set(field, value) {
    setDraft((d) => ({ ...d, [field]: value }))
  }

  async function handleSave() {
    if (!supabase) { onSaved(draft); setStatus('Yerel olarak güncellendi (Supabase bağlı değil)'); return }
    setStatus('Kaydediliyor...')
    try {
      const saved = await saveWork(draft)
      onSaved(saved)
      setStatus('✓ Kaydedildi')
    } catch (err) {
      setStatus(`Hata: ${err.message}`)
    }
  }

  async function handleDelete() {
    if (!supabase) { onDeleted(draft.id); return }
    setStatus('Siliniyor...')
    try {
      await deleteWork(draft.id)
      onDeleted(draft.id)
    } catch (err) {
      setStatus(`Hata: ${err.message}`)
    }
  }

  return (
    <div style={card}>
      <input value={draft.title} onChange={(e) => set('title', e.target.value)} placeholder="Başlık" style={{ ...input, display: 'block', width: '100%', marginBottom: 8 }} />
      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <input value={draft.year} onChange={(e) => set('year', e.target.value)} placeholder="Yıl" style={{ ...input, flex: 1 }} />
        <input value={draft.material} onChange={(e) => set('material', e.target.value)} placeholder="Malzeme" style={{ ...input, flex: 1 }} />
        <input value={draft.dims} onChange={(e) => set('dims', e.target.value)} placeholder="Ölçü" style={{ ...input, flex: 1 }} />
      </div>
      <input value={draft.image} onChange={(e) => set('image', e.target.value)} placeholder="Görsel URL" style={{ ...input, display: 'block', width: '100%', marginBottom: 8 }} />
      <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: theme.muted, marginBottom: 12 }}>
        <input type="checkbox" checked={Boolean(draft.is_latest)} onChange={(e) => set('is_latest', e.target.checked)} />
        Ana sayfada "LATEST WORK" olarak öne çıkar
      </label>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button style={primaryBtn} onClick={handleSave}>Kaydet</button>
        <button style={dangerBtn} onClick={handleDelete}>Sil</button>
        {status && <span style={{ fontSize: 12, color: theme.muted }}>{status}</span>}
      </div>
    </div>
  )
}

function ExhibitionRow({ exhibition, onSaved, onDeleted }) {
  const [draft, setDraft] = useState(exhibition)
  const [status, setStatus] = useState('')

  function set(field, value) {
    setDraft((d) => ({ ...d, [field]: value }))
  }

  async function handleSave() {
    if (!supabase) { onSaved(draft); setStatus('Yerel olarak güncellendi (Supabase bağlı değil)'); return }
    setStatus('Kaydediliyor...')
    try {
      const saved = await saveExhibition(draft)
      onSaved(saved)
      setStatus('✓ Kaydedildi')
    } catch (err) {
      setStatus(`Hata: ${err.message}`)
    }
  }

  async function handleDelete() {
    if (!supabase) { onDeleted(draft.id); return }
    setStatus('Siliniyor...')
    try {
      await deleteExhibition(draft.id)
      onDeleted(draft.id)
    } catch (err) {
      setStatus(`Hata: ${err.message}`)
    }
  }

  return (
    <div style={card}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input value={draft.year} onChange={(e) => set('year', e.target.value)} placeholder="Yıl" style={{ ...input, width: 90 }} />
        <input value={draft.title} onChange={(e) => set('title', e.target.value)} placeholder="Başlık" style={{ ...input, flex: 1 }} />
        <input value={draft.location} onChange={(e) => set('location', e.target.value)} placeholder="Yer" style={{ ...input, width: 160 }} />
      </div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button style={primaryBtn} onClick={handleSave}>Kaydet</button>
        <button style={dangerBtn} onClick={handleDelete}>Sil</button>
        {status && <span style={{ fontSize: 12, color: theme.muted }}>{status}</span>}
      </div>
    </div>
  )
}

export default function Admin() {
  const [tab, setTab] = useState('ana-sayfa')
  const [works, setWorks] = useState(mockWorks)
  const [exhibitions, setExhibitions] = useState(mockExhibitions)
  const [about, setAbout] = useState(mockAbout.text)
  const [contact, setContact] = useState(mockContact)
  const [settingsStatus, setSettingsStatus] = useState('')
  const [loading, setLoading] = useState(Boolean(supabase))

  useEffect(() => {
    if (!supabase) return
    let cancelled = false
    async function load() {
      const [w, ex, settings] = await Promise.all([fetchWorks(), fetchExhibitions(), fetchSiteSettings()])
      if (cancelled) return
      if (w) setWorks(w)
      if (ex) setExhibitions(ex)
      if (settings) {
        setAbout(settings.about_text ?? mockAbout.text)
        setContact({
          email: settings.contact_email ?? mockContact.email,
          instagram: settings.contact_instagram ?? mockContact.instagram,
          whatsapp: settings.contact_whatsapp ?? mockContact.whatsapp,
          location: settings.contact_location ?? mockContact.location,
        })
      }
      setLoading(false)
    }
    load().catch((err) => { console.error('Supabase veri çekme hatası:', err); setLoading(false) })
    return () => { cancelled = true }
  }, [])

  function addWork() {
    setWorks((w) => [...w, { id: newId(), title: '', year: new Date().getFullYear(), material: '', dims: '', image: '', is_latest: false, sort_order: w.length }])
  }

  function addExhibition() {
    setExhibitions((ex) => [...ex, { id: newId(), year: new Date().getFullYear(), title: '', location: '', sort_order: ex.length }])
  }

  async function handleSaveSettings() {
    const settings = { about_text: about, contact_email: contact.email, contact_instagram: contact.instagram, contact_whatsapp: contact.whatsapp, contact_location: contact.location }
    if (!supabase) { setSettingsStatus('Yerel olarak güncellendi (Supabase bağlı değil)'); return }
    setSettingsStatus('Kaydediliyor...')
    try {
      await saveSiteSettings(settings)
      setSettingsStatus('✓ Kaydedildi')
    } catch (err) {
      setSettingsStatus(`Hata: ${err.message}`)
    }
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: theme.bg, fontFamily: theme.font.body }}>
      <aside style={{ width: 220, borderRight: `1px solid ${theme.border}`, padding: '24px 16px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontFamily: theme.font.display, fontSize: 16, marginBottom: 20 }}>ADMIN</div>
        {TABS.map((t) => (
          <button key={t.id} style={sidebarBtn(tab === t.id)} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
        {supabase && (
          <button style={{ ...sidebarBtn(false), marginTop: 'auto' }} onClick={() => signOut()}>
            Çıkış Yap
          </button>
        )}
      </aside>

      <main style={{ flex: 1, padding: 28, maxWidth: 760 }}>
        {!supabase && (
          <div style={{ ...card, background: '#FFF6E5', borderColor: '#E9C46A', fontSize: 13, color: theme.ink }}>
            Supabase henüz bağlanmadı — değişiklikler sadece bu oturumda, tarayıcı hafızasında tutuluyor.
            <code style={{ display: 'block', marginTop: 6 }}>VITE_SUPABASE_URL</code> ve
            <code style={{ display: 'block' }}>VITE_SUPABASE_ANON_KEY</code> girilince gerçek verilere bağlanacak.
          </div>
        )}

        {loading && <div style={card}>Yükleniyor...</div>}

        {!loading && tab === 'ana-sayfa' && (
          <div style={card}>
            <h3 style={{ marginTop: 0 }}>Hero / Son Eser</h3>
            <p style={{ color: theme.muted, fontSize: 13 }}>
              Ana sayfada büyük görsel olarak gösterilecek eseri belirlemek için
              "Eserler" sekmesinde ilgili eserin "Ana sayfada öne çıkar" kutusunu işaretleyip kaydet.
            </p>
          </div>
        )}

        {!loading && tab === 'eserler' && (
          <div>
            {works.map((w) => (
              <WorkRow
                key={w.id}
                work={w}
                onSaved={(saved) => setWorks((list) => list.map((x) => (x.id === w.id ? saved : x)))}
                onDeleted={(id) => setWorks((list) => list.filter((x) => x.id !== id))}
              />
            ))}
            <button style={primaryBtn} onClick={addWork}>+ Yeni Eser</button>
          </div>
        )}

        {!loading && tab === 'sergiler' && (
          <div>
            {exhibitions.map((e) => (
              <ExhibitionRow
                key={e.id}
                exhibition={e}
                onSaved={(saved) => setExhibitions((list) => list.map((x) => (x.id === e.id ? saved : x)))}
                onDeleted={(id) => setExhibitions((list) => list.filter((x) => x.id !== id))}
              />
            ))}
            <button style={primaryBtn} onClick={addExhibition}>+ Yeni Sergi</button>
          </div>
        )}

        {!loading && tab === 'site-ayarlari' && (
          <div style={card}>
            <h3 style={{ marginTop: 0 }}>Hakkında Metni</h3>
            <textarea
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              rows={4}
              style={{ ...input, width: '100%', marginBottom: 16 }}
            />
            <h3>İletişim</h3>
            <input value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} placeholder="E-posta" style={{ ...input, display: 'block', width: '100%', marginBottom: 8 }} />
            <input value={contact.instagram} onChange={(e) => setContact({ ...contact, instagram: e.target.value })} placeholder="Instagram" style={{ ...input, display: 'block', width: '100%', marginBottom: 8 }} />
            <input value={contact.whatsapp} onChange={(e) => setContact({ ...contact, whatsapp: e.target.value })} placeholder="WhatsApp" style={{ ...input, display: 'block', width: '100%', marginBottom: 8 }} />
            <input value={contact.location} onChange={(e) => setContact({ ...contact, location: e.target.value })} placeholder="Konum" style={{ ...input, display: 'block', width: '100%', marginBottom: 16 }} />
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <button style={primaryBtn} onClick={handleSaveSettings}>Kaydet</button>
              {settingsStatus && <span style={{ fontSize: 12, color: theme.muted }}>{settingsStatus}</span>}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
