import { useEffect, useState } from 'react'
import { LINKS } from '../data'

const ITEMS = [
  ['#stage-test', 'Stage test'],
  ['#circles', 'Find your circle'],
  ['#now-showing', "What's on"],
  ['#house', 'Impact'],
  ['#partner', 'Partner with us'],
]

export default function Nav() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid || open ? 'bg-stage/90 backdrop-blur-md' : ''}`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-10" aria-label="Main">
        <a href="#top" className="display text-2xl font-black tracking-wide text-chalk">
          InteractUp
        </a>

        <ul className="hidden items-center gap-7 text-sm text-chalk/80 lg:flex">
          {ITEMS.map(([href, label]) => (
            <li key={href}><a className="hover:text-lime" href={href}>{label}</a></li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={LINKS.community} target="_blank" rel="noreferrer" className="btn btn-light hidden !py-2 text-sm sm:inline-flex">
            Join free
          </a>
          <button
            className="rounded-full p-2 text-chalk lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-chalk/10 px-4 pb-6 pt-2 lg:hidden">
          {ITEMS.map(([href, label]) => (
            <li key={href}>
              <a className="display block py-2 text-3xl font-bold" href={href} onClick={() => setOpen(false)}>{label}</a>
            </li>
          ))}
          <li className="pt-4">
            <a href={LINKS.community} target="_blank" rel="noreferrer" className="btn btn-light w-full">Join free on WhatsApp</a>
          </li>
        </ul>
      )}
    </header>
  )
}
