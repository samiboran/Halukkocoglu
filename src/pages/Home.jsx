import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import WorksGrid from '../components/WorksGrid.jsx'
import Footer from '../components/Footer.jsx'
import { supabase, fetchWorks, fetchLatestWork, fetchExhibitions, fetchSiteSettings } from '../lib/supabase.js'
import {
  latestWork as mockLatestWork,
  works as mockWorks,
  about as mockAbout,
  exhibitions as mockExhibitions,
  contact as mockContact,
} from '../lib/data.js'

export default function Home() {
  const [latestWork, setLatestWork] = useState(mockLatestWork)
  const [works, setWorks] = useState(mockWorks)
  const [exhibitions, setExhibitions] = useState(mockExhibitions)
  const [about, setAbout] = useState(mockAbout)
  const [contact, setContact] = useState(mockContact)

  useEffect(() => {
    if (!supabase) return // Supabase henüz bağlanmadı, mock veriyle devam

    let cancelled = false

    async function load() {
      const [works, latest, exhibitions, settings] = await Promise.all([
        fetchWorks(),
        fetchLatestWork(),
        fetchExhibitions(),
        fetchSiteSettings(),
      ])
      if (cancelled) return

      if (works?.length) setWorks(works)
      if (latest) setLatestWork(latest)
      if (exhibitions?.length) setExhibitions(exhibitions)
      if (settings) {
        setAbout({ text: settings.about_text ?? mockAbout.text })
        setContact({
          email: settings.contact_email ?? mockContact.email,
          instagram: settings.contact_instagram ?? mockContact.instagram,
          whatsapp: settings.contact_whatsapp ?? mockContact.whatsapp,
          location: settings.contact_location ?? mockContact.location,
        })
      }
    }

    load().catch((err) => console.error('Supabase veri çekme hatası:', err))
    return () => { cancelled = true }
  }, [])

  return (
    <div>
      <Navbar />
      <Hero work={latestWork} />
      <WorksGrid items={works} />
      <Footer about={about} exhibitions={exhibitions} contact={contact} />
    </div>
  )
}
