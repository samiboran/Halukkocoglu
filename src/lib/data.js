// GEÇİCİ mock veri. Supabase bağlanınca bu dosyanın yerini
// src/lib/supabase.js üzerinden çekilen gerçek veriler alacak
// (Artı Poz'daki artworks tablosu ile aynı mantık: works tablosu).

export const latestWork = {
  title: 'Ritual Vessel (Detail)',
  year: 2024,
  material: 'Ceramic',
  dims: '58 × 30 × 28 cm',
  image: '/placeholder-hero.jpg',
}

export const works = [
  { id: 1, title: 'Untitled', year: 2024, material: 'Ceramic', dims: '58 × 30 × 28 cm', image: '/placeholder-1.jpg' },
  { id: 2, title: 'Untitled', year: 2024, material: 'Ceramic', dims: '34 × 26 × 18 cm', image: '/placeholder-2.jpg' },
  { id: 3, title: 'Untitled Vessel', year: 2024, material: 'Ceramic', dims: '65 × 32 × 32 cm', image: '/placeholder-3.jpg' },
  { id: 4, title: 'Bowl with Heads', year: 2024, material: 'Ceramic', dims: '28 × 40 × 28 cm', image: '/placeholder-4.jpg' },
]

export const about = {
  text: 'I work with sculpture and ceramics, combining mineral textures with simple, archetypal forms. My practice explores the relationship between surface, volume and time.',
}

export const exhibitions = [
  { year: 2025, title: 'Group Exhibition, Art On Istanbul', location: 'Istanbul, TR' },
  { year: 2024, title: 'Solo Exhibition, Baston Art Gallery', location: 'Izmir, TR' },
  { year: 2023, title: 'Group Exhibition, Ceramic Biennale', location: 'Kütahya, TR' },
]

export const contact = {
  email: 'info@halukkocoglu.com',
  instagram: '@halukkocoglu_studio',
  whatsapp: '+90 532 123 45 67',
  location: 'Izmir, Türkiye',
}
