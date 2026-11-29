import { useEffect, useState } from 'react'
import Hero from '../components/Hero'
import Audience from '../components/Audience'
import NowShowing from '../components/NowShowing'
import { STATS } from '../data'
import { ANNOUNCEMENTS, GALLERY, PILLARS } from '../content'
import { href } from '../router'

const getAudience = () => {
  try { return localStorage.getItem('iu-audience') || 'student' } catch { return 'student' }
}

export default function Home() {
  const [audience, setAudience] = useState(getAudience)
  useEffect(() => {
    try { localStorage.setItem('iu-audience', audience) } catch { /* storage blocked */ }
  }, [audience])

  const photos = GALLERY.filter((g) => g.img).slice(0, 4)

  return (
    <>
      <Hero />
      <Audience value={audience} onChange={setAudience} />

      {/* Three pillars */}
      <section className="bg-stage-2 px-4 py-24 sm:px-8" aria-labelledby="pillars-title">
        <div className="mx-auto max-w-7xl">
          <h2 id="pillars-title" className="display max-w-3xl text-5xl font-black sm:text-7xl">
            Built to make you more confident, supported and happy
          </h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {PILLARS.map(([t, d]) => (
              <div key={t} className="border-t-2 border-lime pt-6">
                <p className="display text-3xl font-bold">{t}</p>
                <p className="mt-3 text-chalk/75">{d}</p>
              </div>
            ))}
          </div>
          <dl className="mt-20 grid grid-cols-2 gap-8 md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <dd className="display text-6xl font-black text-lime">{s.value}</dd>
                <dt className="mt-1 text-sm text-chalk/70">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* From the gallery */}
      <section className="px-4 py-24 sm:px-8" aria-labelledby="glimpse-title">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="glimpse-title" className="display text-5xl font-black sm:text-7xl">Real rooms, real people</h2>
            <a href={href('gallery')} className="btn btn-ghost">See the full gallery</a>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {photos.map((p, i) => (
              <a key={p.title} href={href('gallery')} className={`group relative overflow-hidden rounded-2xl ${i % 2 ? 'lg:mt-12' : ''}`}>
                <img src={p.img} alt={p.title} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stage via-stage/70 to-transparent p-4 pt-12">
                  <span className="display block text-xl font-bold leading-tight">{p.title}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <NowShowing />

      {/* Latest news */}
      <section className="px-4 pb-24 sm:px-8" aria-labelledby="news-title">
        <div className="mx-auto max-w-7xl rounded-3xl bg-velvet-deep/60 p-8 sm:p-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="news-title" className="display text-4xl font-black sm:text-5xl">Latest from the community</h2>
            <a href={href('announcements')} className="text-lime underline underline-offset-4">All announcements</a>
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {ANNOUNCEMENTS.slice(0, 2).map((a) => (
              <div key={a.title}>
                <p className="text-sm text-brass">{a.tag} · {a.date}</p>
                <p className="display mt-2 text-3xl font-bold">{a.title}</p>
                <p className="mt-2 text-chalk/75">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
