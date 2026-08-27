// GEÇİCİ mock veri. Supabase bağlanınca bu dosyanın yerini
// src/lib/supabase.js üzerinden çekilen gerçek veriler alacak.
// Alan adları Supabase şemasıyla birebir: works.image_url,
// site_settings key/value (hero_*, about_text, contact_*).

export const latestWork = {
  title: 'Ritual Vessel (Detail)',
  year: 2024,
  material: 'Ceramic',
  dims: '58 × 30 × 28 cm',
  image_url: '/placeholder-hero.jpg',
}

export const works = [
  { id: 1, title: 'Untitled', year: 2024, material: 'Ceramic', dims: '58 × 30 × 28 cm', image_url: '/placeholder-1.jpg', status: 'available', category: 'Vessels', subcategory: 'Ancient-Inspired Sculptural Vessels', category_sort: 0, is_featured: true, is_selected: true },
  { id: 2, title: 'Untitled', year: 2024, material: 'Ceramic', dims: '34 × 26 × 18 cm', image_url: '/placeholder-2.jpg', status: 'sold', category: 'Vessels', subcategory: 'Animal-Headed Vessels', category_sort: 0, is_featured: false, is_selected: true },
  { id: 3, title: 'Untitled Vessel', year: 2024, material: 'Ceramic', dims: '65 × 32 × 32 cm', image_url: '/placeholder-3.jpg', status: 'available', category: 'Bowls & Plates', subcategory: 'Organic Bowls', category_sort: 0, is_featured: false, is_selected: true },
  { id: 4, title: 'Bowl with Heads', year: 2024, material: 'Ceramic', dims: '28 × 40 × 28 cm', image_url: '/placeholder-4.jpg', status: 'available', category: 'Heads & Busts', subcategory: null, category_sort: 0, is_featured: false, is_selected: true },
]

// tablo: categories (id, name, parent, sort_order) — parent null ise üst
// kategori, doluysa üst kategorinin adı (alt kategori).
export const categories = [
  { id: 1, name: 'Vessels', parent: null, sort_order: 1 },
  { id: 2, name: 'Ancient-Inspired Sculptural Vessels', parent: 'Vessels', sort_order: 1 },
  { id: 3, name: 'Animal-Headed Vessels', parent: 'Vessels', sort_order: 2 },
  { id: 4, name: 'Abstract Vessels', parent: 'Vessels', sort_order: 3 },
  { id: 5, name: 'Bowls & Plates', parent: null, sort_order: 2 },
  { id: 6, name: 'Organic Bowls', parent: 'Bowls & Plates', sort_order: 1 },
  { id: 7, name: 'Works in Color', parent: 'Bowls & Plates', sort_order: 2 },
  { id: 8, name: 'Lamps', parent: null, sort_order: 3 },
  { id: 9, name: 'Heads & Busts', parent: null, sort_order: 4 },
  { id: 10, name: 'Coffee Drippers', parent: null, sort_order: 5 },
]

export const about = {
  text: 'I work with sculpture and ceramics, combining mineral textures with simple, archetypal forms. My practice explores the relationship between surface, volume and time.',
}

export const exhibitions = [
  { id: 1, year: 2025, title: 'Group Exhibition, Art On Istanbul', location: 'Istanbul, TR' },
  { id: 2, year: 2024, title: 'Solo Exhibition, Baston Art Gallery', location: 'Izmir, TR' },
  { id: 3, year: 2023, title: 'Group Exhibition, Ceramic Biennale', location: 'Kütahya, TR' },
]

export const contact = {
  email: 'info@halukkocoglu.com',
  instagram: '@halukkocoglu_studio',
  whatsapp: '+90 532 123 45 67',
  location: 'Izmir, Türkiye',
}
