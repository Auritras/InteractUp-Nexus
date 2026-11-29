import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Immersion from './pages/Immersion'
import Booth from './pages/Booth'
import Gallery from './pages/Gallery'
import Streak from './pages/Streak'
import { Announcements, Circles, Committee, Impact, Nutrients, Startup } from './pages/Simple'
import { TABS } from './content'
import { useRoute } from './router'

const PAGES = {
  home: Home,
  immersion: Immersion,
  booth: Booth,
  gallery: Gallery,
  streak: Streak,
  circles: Circles,
  announcements: Announcements,
  committee: Committee,
  startup: Startup,
  nutrients: Nutrients,
  impact: Impact,
}

export default function App() {
  const route = useRoute()
  const Page = PAGES[route]

  useEffect(() => {
    const t = TABS.find((x) => x.id === route)
    document.title = route === 'home' ? 'InteractUp — Take the stage' : `${t.label} — InteractUp`
  }, [route])

  return (
    <>
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main').focus() }} className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:text-stage">
        Skip to content
      </a>
      <Header route={route} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Page key={route} />
      </main>
      <Footer />
    </>
  )
}
