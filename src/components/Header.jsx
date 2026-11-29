import { useEffect, useRef, useState } from 'react'
import { LINKS } from '../data'
import { LOGO, TABS } from '../content'
import { href } from '../router'

export default function Header({ route }) {
  const [solid, setSolid] = useState(false)
  const strip = useRef(null)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Keep the active tab visible in the scrolling strip.
  useEffect(() => {
    const el = strip.current?.querySelector('[aria-current="page"]')
    el?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
  }, [route])

  const overHero = route === 'home' && !solid

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${overHero ? '' : 'border-b border-chalk/10 bg-stage/92 backdrop-blur-md'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 pt-3 sm:px-8">
        <a href={href('home')} className="flex items-center gap-2.5">
          <img src={LOGO} alt="" width="34" height="34" className="rounded-lg bg-chalk" />
          <span className="display text-2xl font-black tracking-wide text-chalk">InteractUp</span>
        </a>
        <a href={LINKS.community} target="_blank" rel="noreferrer" className="btn btn-light !py-2 text-sm">
          Join free
        </a>
      </div>

      <nav aria-label="Sections" className="mx-auto max-w-7xl">
        <ul
          ref={strip}
          className="flex gap-1 overflow-x-auto px-2 py-2 sm:px-6 xl:justify-between xl:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {TABS.map((t) => {
            const active = route === t.id
            return (
              <li key={t.id} className="shrink-0">
                <a
                  href={href(t.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`block whitespace-nowrap rounded-full px-3 py-1.5 text-sm transition-colors ${
                    active ? 'bg-lime font-semibold text-stage' : 'text-chalk/75 hover:bg-chalk/10 hover:text-chalk'
                  }`}
                >
                  {t.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
