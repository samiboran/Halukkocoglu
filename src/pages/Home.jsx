import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import WorksGrid from '../components/WorksGrid.jsx'
import Footer from '../components/Footer.jsx'
import { fetchSiteData } from '../lib/fetchSiteData.js'
import { latestWork, works as mockWorks, about as mockAbout, exhibitions as mockExhibitions, contact as mockContact } from '../lib/data.js'

export default function Home() {
  const [data, setData] = useState({
    hero: latestWork,
    works: mockWorks,
    about: mockAbout,
    exhibitions: mockExhibitions,
    contact: mockContact,
  })

  useEffect(() => {
    let cancelled = false
    fetchSiteData().then((result) => { if (!cancelled) setData(result) })
    return () => { cancelled = true }
  }, [])

  return (
    <div>
      <Navbar />
      <Hero work={data.hero} />
      <WorksGrid items={data.works} />
      <Footer about={data.about} exhibitions={data.exhibitions} contact={data.contact} />
    </div>
  )
}
