import { useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Audience from './components/Audience'
import StageTest from './components/StageTest'
import CircleQuiz from './components/CircleQuiz'
import NowShowing from './components/NowShowing'
import House from './components/House'
import Partners from './components/Partners'
import Footer from './components/Footer'

// Section order per audience: lead with what each visitor came for.
const ORDER = {
  student: ['stage', 'circles', 'now', 'house', 'partner'],
  college: ['house', 'partner', 'now', 'stage', 'circles'],
  brand: ['house', 'partner', 'stage', 'now', 'circles'],
}

const getAudience = () => {
  try { return localStorage.getItem('iu-audience') || 'student' } catch { return 'student' }
}

export default function App() {
  const [audience, setAudience] = useState(getAudience)

  useEffect(() => {
    try { localStorage.setItem('iu-audience', audience) } catch { /* storage blocked */ }
  }, [audience])

  const sections = {
    stage: <StageTest key="stage" />,
    circles: <CircleQuiz key="circles" />,
    now: <NowShowing key="now" />,
    house: <House key="house" />,
    partner: <Partners key={`partner-${audience}`} audience={audience} />,
  }

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:text-stage">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Audience value={audience} onChange={setAudience} />
        {ORDER[audience].map((id) => sections[id])}
      </main>
      <Footer />
    </>
  )
}
