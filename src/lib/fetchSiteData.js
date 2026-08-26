import { supabase } from './supabase.js'
import { latestWork as mockHero, works as mockWorks, about as mockAbout, exhibitions as mockExhibitions, contact as mockContact, categories as mockCategories } from './data.js'

// Supabase bağlıysa gerçek veriyi çeker, değilse (env boşsa) mock veriye
// düşer — Home.jsx bu sayede .env doldurulmadan da çalışır.
export async function fetchSiteData() {
  if (!supabase) {
    return { hero: mockHero, works: mockWorks, about: mockAbout, exhibitions: mockExhibitions, contact: mockContact, categories: mockCategories }
  }

  try {
    const [worksRes, exRes, settingsRes] = await Promise.all([
      supabase.from('works').select('*').order('sort_order', { ascending: true }),
      supabase.from('exhibitions').select('*').order('sort_order', { ascending: true }),
      supabase.from('site_settings').select('key, value'),
    ])
    if (worksRes.error) throw worksRes.error
    if (exRes.error) throw exRes.error
    if (settingsRes.error) throw settingsRes.error

    // categories tablosu migration'ı henüz çalıştırılmadıysa yoksayılır —
    // bu, works/exhibitions/site_settings'in canlı veriden gelmesini
    // engellemesin diye ayrı try/catch.
    let categoriesData = null
    try {
      const catRes = await supabase.from('categories').select('*').order('sort_order', { ascending: true })
      if (catRes.error) throw catRes.error
      categoriesData = catRes.data
    } catch (err) {
      console.error('categories tablosu okunamadı (migration çalıştırıldı mı?):', err)
    }

    const settings = Object.fromEntries((settingsRes.data || []).map((r) => [r.key, r.value]))

    const hero = {
      title: settings.hero_title || mockHero.title,
      year: settings.hero_year || mockHero.year,
      material: settings.hero_material || mockHero.material,
      dims: settings.hero_dims || mockHero.dims,
      image_url: settings.hero_image_url || mockHero.image_url,
    }

    return {
      hero,
      works: worksRes.data?.length ? worksRes.data : mockWorks,
      about: { text: settings.about_text || mockAbout.text },
      exhibitions: exRes.data?.length ? exRes.data : mockExhibitions,
      categories: categoriesData?.length ? categoriesData : mockCategories,
      contact: {
        email: settings.contact_email || mockContact.email,
        instagram: settings.contact_instagram || mockContact.instagram,
        whatsapp: settings.contact_whatsapp || mockContact.whatsapp,
        location: settings.contact_location || mockContact.location,
      },
    }
  } catch (err) {
    console.error('Supabase veri çekme hatası, mock veriye düşülüyor:', err)
    return { hero: mockHero, works: mockWorks, about: mockAbout, exhibitions: mockExhibitions, contact: mockContact, categories: mockCategories }
  }
}
