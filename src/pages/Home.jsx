import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import WorksGrid from '../components/WorksGrid.jsx'
import Footer from '../components/Footer.jsx'
import { latestWork, works, about, exhibitions, contact } from '../lib/data.js'

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero work={latestWork} />
      <WorksGrid items={works} />
      <Footer about={about} exhibitions={exhibitions} contact={contact} />
    </div>
  )
}
