import { useEffect, useRef, useState } from 'react'
import { theme } from '../lib/theme.js'
import { works as mockWorks, exhibitions as mockExhibitions, about as mockAbout, contact as mockContact, latestWork as mockHero, categories as mockCategories } from '../lib/data.js'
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
  fetchCategories,
  updateCategorySortOrder,
  uploadToStorage,
  signOut,
} from '../lib/supabase.js'

// Artı Poz Admin.jsx ile AYNI DÜZEN: sayfa bazlı gruplu sol menü
// (Ana Sayfa / Eserler / Sergiler / Site Ayarları). Supabase bağlıysa
// works/exhibitions/site_settings tablolarına okur-yazar; bağlı
// değilse (env boş) mock veri üzerinde yerel önizleme olarak çalışır.

const TABS = [
  { id: 'ana-sayfa', label: 'Ana Sayfa' },
  { id: 'eserler', label: 'Eserler' },
  { id: 'kategoriler', label: 'Kategoriler' },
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

const iconBtn = {
  width: 26,
  height: 26,
  border: `1px solid ${theme.border}`,
  borderRadius: 6,
  background: theme.surface,
  cursor: 'pointer',
  fontSize: 12,
  lineHeight: 1,
}

let tempKeySeq = 0
function tempKey() {
  tempKeySeq += 1
  return `new-${tempKeySeq}`
}

function keyOf(item) {
  return item.id ?? item._key
}

// Sürükle-bırak / tıkla-seç görsel yükleme kutusu — Artı Poz'daki
// uploadToStorage kalıbıyla aynı: dosya `site-images` bucket'ına yüklenir,
// public URL geri döner ve onUploaded ile forma yazılır.
function ImageDropzone({ imageUrl, onUploaded }) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const fileInputRef = useRef(null)

  async function handleFile(file) {
    if (!file) return
    if (!supabase) { setError('Supabase bağlı değil, görsel yüklenemedi.'); return }
    setUploading(true)
    setError('')
    try {
      const url = await uploadToStorage(file)
      onUploaded(url)
    } catch (err) {
      setError(err.message)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div style={{ marginBottom: 12 }}>
      <div
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); handleFile(e.dataTransfer.files[0]) }}
        style={{
          border: `2px dashed ${theme.border}`,
          borderRadius: 8,
          aspectRatio: '4 / 3',
          maxWidth: 280,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          overflow: 'hidden',
          position: 'relative',
          background: '#fafafa',
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={(e) => { const file = e.target.files[0]; e.target.value = ''; handleFile(file) }}
        />
        {imageUrl ? (
          <img src={imageUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        ) : (
          <span style={{ fontSize: 12, color: theme.muted, padding: 12, textAlign: 'center' }}>
            Sürükle-bırak veya tıkla
          </span>
        )}
        {uploading && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: theme.ink }}>
            Yükleniyor...
          </div>
        )}
        {imageUrl && !uploading && (
          <button
            onClick={(e) => { e.stopPropagation(); onUploaded('') }}
            style={{ position: 'absolute', top: 6, right: 6, background: '#B3261E', color: '#fff', border: 'none', borderRadius: '50%', width: 22, height: 22, cursor: 'pointer', fontSize: 13, lineHeight: 1 }}
          >
            ×
          </button>
        )}
      </div>
      {error && <div style={{ fontSize: 12, color: '#B3261E', marginTop: 6 }}>{error}</div>}
    </div>
  )
}

function WorkRow({ work, categories, onSaved, onDeleted }) {
  const [draft, setDraft] = useState(work)
  const [status, setStatus] = useState('')

  function set(field, value) {
    setDraft((d) => ({ ...d, [field]: value }))
  }

  const topCategories = categories.filter((c) => !c.parent)
  const subCategories = categories.filter((c) => c.parent === draft.category)

  async function handleSave() {
    if (!supabase) { onSaved(draft); setStatus('Yerel olarak güncellendi (Supabase bağlı değil)'); return }
    setStatus('Kaydediliyor...')
    try {
      const saved = await saveWork(draft)
      onSaved({ ...saved, _key: draft._key })
      setStatus('✓ Kaydedildi')
    } catch (err) {
      setStatus(`Hata: ${err.message}`)
    }
  }

  async function handleDelete() {
    if (!draft.id) { onDeleted(keyOf(draft)); return }
    if (!supabase) { onDeleted(keyOf(draft)); return }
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
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
        <input value={draft.year ?? ''} onChange={(e) => set('year', e.target.value)} placeholder="Yıl" style={{ ...input, flex: 1, minWidth: 100 }} />
        <input value={draft.material ?? ''} onChange={(e) => set('material', e.target.value)} placeholder="Malzeme" style={{ ...input, flex: 1, minWidth: 100 }} />
        <input value={draft.dims ?? ''} onChange={(e) => set('dims', e.target.value)} placeholder="Ölçü" style={{ ...input, flex: 1, minWidth: 100 }} />
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        <select value={draft.status || 'available'} onChange={(e) => set('status', e.target.value)} style={{ ...input, flex: 1, minWidth: 100 }}>
          <option value="available">Available</option>
          <option value="sold">Sold</option>
        </select>
        <select
          value={draft.category || ''}
          onChange={(e) => setDraft((d) => ({ ...d, category: e.target.value, subcategory: '' }))}
          style={{ ...input, flex: 1, minWidth: 130 }}
        >
          <option value="">Kategori seç</option>
          {topCategories.map((c) => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
        </select>
        <select
          value={draft.subcategory || ''}
          onChange={(e) => set('subcategory', e.target.value)}
          disabled={!subCategories.length}
          style={{ ...input, flex: 1, minWidth: 130 }}
        >
          <option value="">{subCategories.length ? 'Alt kategori seç' : '(alt kategori yok)'}</option>
          {subCategories.map((c) => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
        </select>
      </div>
      <ImageDropzone imageUrl={draft.image_url} onUploaded={(url) => set('image_url', url)} />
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
      onSaved({ ...saved, _key: draft._key })
      setStatus('✓ Kaydedildi')
    } catch (err) {
      setStatus(`Hata: ${err.message}`)
    }
  }

  async function handleDelete() {
    if (!draft.id) { onDeleted(keyOf(draft)); return }
    if (!supabase) { onDeleted(keyOf(draft)); return }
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
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        <input value={draft.year ?? ''} onChange={(e) => set('year', e.target.value)} placeholder="Yıl" style={{ ...input, width: 90 }} />
        <input value={draft.title} onChange={(e) => set('title', e.target.value)} placeholder="Başlık" style={{ ...input, flex: 1, minWidth: 140 }} />
        <input value={draft.location ?? ''} onChange={(e) => set('location', e.target.value)} placeholder="Yer" style={{ ...input, flex: 1, minWidth: 120 }} />
      </div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button style={primaryBtn} onClick={handleSave}>Kaydet</button>
        <button style={dangerBtn} onClick={handleDelete}>Sil</button>
        {status && <span style={{ fontSize: 12, color: theme.muted }}>{status}</span>}
      </div>
    </div>
  )
}

function CategoryRow({ cat, sub, onMove }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0' }}>
      <span style={{ flex: 1, fontFamily: theme.font.body, fontSize: sub ? 13 : 14, fontWeight: sub ? 500 : 700, color: sub ? theme.muted : theme.ink }}>
        {cat.name}
      </span>
      <button style={iconBtn} onClick={() => onMove(-1)}>↑</button>
      <button style={iconBtn} onClick={() => onMove(1)}>↓</button>
    </div>
  )
}

function CategoriesTab({ categories, setCategories }) {
  const [status, setStatus] = useState('')
  const topCategories = [...categories].filter((c) => !c.parent).sort((a, b) => a.sort_order - b.sort_order)

  async function move(cat, direction) {
    const siblings = categories.filter((c) => c.parent === cat.parent).sort((a, b) => a.sort_order - b.sort_order)
    const index = siblings.findIndex((c) => c.id === cat.id)
    const swapWith = siblings[index + direction]
    if (!swapWith) return

    const a = { ...cat, sort_order: swapWith.sort_order }
    const b = { ...swapWith, sort_order: cat.sort_order }
    setCategories((list) => list.map((c) => (c.id === a.id ? a : c.id === b.id ? b : c)))

    if (!supabase) { setStatus('Yerel olarak güncellendi (Supabase bağlı değil)'); return }
    setStatus('Kaydediliyor...')
    try {
      await Promise.all([updateCategorySortOrder(a.id, a.sort_order), updateCategorySortOrder(b.id, b.sort_order)])
      setStatus('✓ Kaydedildi')
    } catch (err) {
      setStatus(`Hata: ${err.message}`)
    }
  }

  return (
    <div style={card}>
      <h3 style={{ marginTop: 0 }}>Kategoriler</h3>
      <p style={{ fontSize: 12, color: theme.muted, marginBottom: 16 }}>
        Yukarı/aşağı ok ile sırayı değiştir — ana sayfadaki eser grupları bu sırayla gösterilir.
      </p>
      {topCategories.map((cat) => {
        const subs = categories.filter((c) => c.parent === cat.name).sort((a, b) => a.sort_order - b.sort_order)
        return (
          <div key={cat.id} style={{ marginBottom: 8 }}>
            <CategoryRow cat={cat} onMove={(dir) => move(cat, dir)} />
            <div style={{ marginLeft: 20 }}>
              {subs.map((sub) => (
                <CategoryRow key={sub.id} cat={sub} sub onMove={(dir) => move(sub, dir)} />
              ))}
            </div>
          </div>
        )
      })}
      {status && <div style={{ fontSize: 12, color: theme.muted, marginTop: 8 }}>{status}</div>}
    </div>
  )
}

export default function Admin() {
  const [tab, setTab] = useState('ana-sayfa')
  const [works, setWorks] = useState(mockWorks)
  const [exhibitions, setExhibitions] = useState(mockExhibitions)
  const [categories, setCategories] = useState(mockCategories)
  const [hero, setHero] = useState(mockHero)
  const [about, setAbout] = useState(mockAbout.text)
  const [contact, setContact] = useState(mockContact)
  const [heroStatus, setHeroStatus] = useState('')
  const [settingsStatus, setSettingsStatus] = useState('')
  const [loading, setLoading] = useState(Boolean(supabase))
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!supabase) return
    let cancelled = false
    async function load() {
      const [w, ex, settings] = await Promise.all([fetchWorks(), fetchExhibitions(), fetchSiteSettings()])
      if (cancelled) return
      if (w) setWorks(w)
      if (ex) setExhibitions(ex)
      // categories tablosu henüz migration'ı çalıştırılmadıysa yoksayılır,
      // works/exhibitions/settings yüklenmesini engellemesin diye ayrı try/catch.
      try {
        const cats = await fetchCategories()
        if (!cancelled && cats) setCategories(cats)
      } catch (err) {
        console.error('categories tablosu okunamadı (migration çalıştırıldı mı?):', err)
      }
      if (settings) {
        setAbout(settings.about_text ?? mockAbout.text)
        setContact({
          email: settings.contact_email ?? mockContact.email,
          instagram: settings.contact_instagram ?? mockContact.instagram,
          whatsapp: settings.contact_whatsapp ?? mockContact.whatsapp,
          location: settings.contact_location ?? mockContact.location,
        })
        setHero({
          title: settings.hero_title ?? mockHero.title,
          year: settings.hero_year ?? mockHero.year,
          material: settings.hero_material ?? mockHero.material,
          dims: settings.hero_dims ?? mockHero.dims,
          image_url: settings.hero_image_url ?? mockHero.image_url,
        })
      }
      setLoading(false)
    }
    load().catch((err) => { console.error('Supabase veri çekme hatası:', err); setLoading(false) })
    return () => { cancelled = true }
  }, [])

  function addWork() {
    setWorks((w) => [...w, { _key: tempKey(), id: null, title: '', year: new Date().getFullYear(), material: '', dims: '', image_url: '', status: 'available', category: '', subcategory: '', category_sort: 0, sort_order: w.length }])
  }

  function addExhibition() {
    setExhibitions((ex) => [...ex, { _key: tempKey(), id: null, year: new Date().getFullYear(), title: '', location: '', sort_order: ex.length }])
  }

  async function handleSaveHero() {
    const settings = { hero_title: hero.title, hero_year: hero.year, hero_material: hero.material, hero_dims: hero.dims, hero_image_url: hero.image_url }
    if (!supabase) { setHeroStatus('Yerel olarak güncellendi (Supabase bağlı değil)'); return }
    setHeroStatus('Kaydediliyor...')
    try {
      await saveSiteSettings(settings)
      setHeroStatus('✓ Kaydedildi')
    } catch (err) {
      setHeroStatus(`Hata: ${err.message}`)
    }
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
    <div className="admin-shell" style={{ display: 'flex', minHeight: '100vh', background: theme.bg, fontFamily: theme.font.body }}>
      <style>{`
        .admin-menu-toggle { display: none; }
        @media (max-width: 760px) {
          .admin-shell { flex-direction: column; }
          .admin-sidebar { width: 100% !important; border-right: none !important; border-bottom: 1px solid ${theme.border}; }
          .admin-menu-toggle { display: inline-flex; }
          .admin-nav.collapsed { display: none; }
          .admin-main { max-width: 100% !important; }
        }
      `}</style>

      <aside className="admin-sidebar" style={{ width: 220, borderRight: `1px solid ${theme.border}`, padding: '24px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <span style={{ fontFamily: theme.font.display, fontSize: 16 }}>ADMIN</span>
          <button
            className="admin-menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            style={{ alignItems: 'center', justifyContent: 'center', width: 32, height: 32, border: `1px solid ${theme.border}`, borderRadius: 6, background: theme.surface, cursor: 'pointer', fontSize: 15 }}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
        <nav className={menuOpen ? 'admin-nav' : 'admin-nav collapsed'}>
          {TABS.map((t) => (
            <button key={t.id} style={sidebarBtn(tab === t.id)} onClick={() => { setTab(t.id); setMenuOpen(false) }}>
              {t.label}
            </button>
          ))}
          {supabase && (
            <button style={sidebarBtn(false)} onClick={() => signOut()}>
              Çıkış Yap
            </button>
          )}
        </nav>
      </aside>

      <main className="admin-main" style={{ flex: 1, padding: 28, maxWidth: 760 }}>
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
            <input value={hero.title} onChange={(e) => setHero({ ...hero, title: e.target.value })} placeholder="Başlık" style={{ ...input, display: 'block', width: '100%', marginBottom: 8 }} />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
              <input value={hero.year ?? ''} onChange={(e) => setHero({ ...hero, year: e.target.value })} placeholder="Yıl" style={{ ...input, flex: 1, minWidth: 100 }} />
              <input value={hero.material ?? ''} onChange={(e) => setHero({ ...hero, material: e.target.value })} placeholder="Malzeme" style={{ ...input, flex: 1, minWidth: 100 }} />
              <input value={hero.dims ?? ''} onChange={(e) => setHero({ ...hero, dims: e.target.value })} placeholder="Ölçü" style={{ ...input, flex: 1, minWidth: 100 }} />
            </div>
            <ImageDropzone imageUrl={hero.image_url} onUploaded={(url) => setHero({ ...hero, image_url: url })} />
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <button style={primaryBtn} onClick={handleSaveHero}>Kaydet</button>
              {heroStatus && <span style={{ fontSize: 12, color: theme.muted }}>{heroStatus}</span>}
            </div>
          </div>
        )}

        {!loading && tab === 'eserler' && (
          <div>
            {works.map((w) => (
              <WorkRow
                key={keyOf(w)}
                work={w}
                categories={categories}
                onSaved={(saved) => setWorks((list) => list.map((x) => (keyOf(x) === keyOf(w) ? saved : x)))}
                onDeleted={(key) => setWorks((list) => list.filter((x) => keyOf(x) !== key))}
              />
            ))}
            <button style={primaryBtn} onClick={addWork}>+ Yeni Eser</button>
          </div>
        )}

        {!loading && tab === 'kategoriler' && (
          <CategoriesTab categories={categories} setCategories={setCategories} />
        )}

        {!loading && tab === 'sergiler' && (
          <div>
            {exhibitions.map((e) => (
              <ExhibitionRow
                key={keyOf(e)}
                exhibition={e}
                onSaved={(saved) => setExhibitions((list) => list.map((x) => (keyOf(x) === keyOf(e) ? saved : x)))}
                onDeleted={(key) => setExhibitions((list) => list.filter((x) => keyOf(x) !== key))}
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
