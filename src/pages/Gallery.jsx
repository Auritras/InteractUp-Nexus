import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { GALLERY, GALLERY_FILTERS } from '../content'

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const items = filter === 'All' ? GALLERY : GALLERY.filter((g) => g.cat === filter)

  return (
    <>
      <PageHeader
        title="The live experience gallery"
        intro="Real moments from our masterclasses, mock press conferences, debate battles and offline networking chapters."
      />
      <section className="px-4 pb-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div role="group" aria-label="Filter the gallery" className="flex flex-wrap gap-2">
            {GALLERY_FILTERS.map((f) => {
              const n = f === 'All' ? GALLERY.length : GALLERY.filter((g) => g.cat === f).length
              return (
                <button
                  key={f}
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${filter === f ? 'bg-lime text-stage' : 'border border-chalk/20 text-chalk/80 hover:border-lime'}`}
                >
                  {f} <span className="opacity-60">{n}</span>
                </button>
              )
            })}
          </div>

          <ul className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
            {items.map((g) => (
              <li key={g.title} className="mb-5 break-inside-avoid overflow-hidden rounded-2xl bg-stage-2">
                {g.img ? (
                  <img src={g.img} alt={g.title} loading="lazy" className="w-full object-cover" />
                ) : (
                  <div className="curtain flex aspect-video items-end p-5">
                    <span className="rounded-full bg-stage/70 px-3 py-1 text-xs text-chalk">Reel</span>
                  </div>
                )}
                <div className="p-5">
                  <p className="text-xs text-brass">{g.cat}</p>
                  <p className="display mt-1 text-2xl font-bold leading-tight">{g.title}</p>
                  <p className="mt-2 text-sm text-chalk/70">{g.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
