import { useEffect, useMemo, useRef, useState } from 'react'
import { STATS } from '../data'

// 100 seats in curved rows. Each seat stands for 50 of the 5,000+ members.
const ROWS = [12, 14, 16, 18, 20, 20]

function useSeats() {
  return useMemo(() => {
    const seats = []
    const cx = 300
    const cy = -120
    ROWS.forEach((n, r) => {
      const radius = 200 + r * 34
      const spread = 0.9 + r * 0.04 // radians across the row
      for (let i = 0; i < n; i++) {
        const a = Math.PI / 2 + spread / 2 - (spread * i) / (n - 1)
        seats.push({ x: cx + radius * Math.cos(a), y: cy + radius * Math.sin(a), row: r, i })
      }
    })
    return seats
  }, [])
}

export default function House() {
  const seats = useSeats()
  const ref = useRef(null)
  const [lit, setLit] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setLit(true); io.disconnect() }
    }, { threshold: 0.35 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <section id="house" className="bg-stage-2 px-4 py-24 sm:px-10" aria-labelledby="house-title">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div>
          <h2 id="house-title" className="display text-6xl font-black sm:text-7xl">A full house</h2>
          <p className="mt-4 max-w-md text-chalk/75">
            Every seat here stands for 50 members. Students, MBAs, CAs and creatives from across India who
            showed up, spoke up and stayed for each other.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8">
            {STATS.map((s) => (
              <div key={s.label} className="border-l-2 border-brass/60 pl-4">
                <dd className="display text-5xl font-black text-lime">{s.value}</dd>
                <dt className="mt-1 text-sm text-chalk/70">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <figure ref={ref}>
          <svg viewBox="0 0 600 340" className="w-full" role="img" aria-label="Seating chart of 100 seats, all filled, representing 5,000 members">
            {/* Stage */}
            <path d="M150 20 Q300 60 450 20 L450 6 L150 6 Z" fill="var(--color-velvet)" />
            <ellipse cx="300" cy="22" rx="150" ry="10" fill="var(--color-lime)" opacity={lit ? 0.18 : 0} style={{ transition: 'opacity 1s' }} />
            {seats.map((s, k) => (
              <rect
                key={k}
                x={s.x - 7}
                y={s.y - 6}
                width="14"
                height="12"
                rx="3"
                fill={lit ? 'var(--color-lime)' : 'var(--color-stage-3)'}
                style={{ transition: `fill .35s ${lit ? (s.row * 0.12 + s.i * 0.015).toFixed(2) : 0}s` }}
              />
            ))}
          </svg>
          <figcaption className="mt-3 text-center text-sm text-ash">Stage at the top. 100 seats, 5,000+ members.</figcaption>
        </figure>
      </div>
    </section>
  )
}
