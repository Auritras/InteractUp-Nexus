import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { LINKS } from '../data'
import { href } from '../router'

// Keep animations on wall-clock time so a slow device never leaves the curtains half-closed.
gsap.ticker.lagSmoothing(0)

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Hero() {
  const stage = useRef(null)
  const left = useRef(null)
  const right = useRef(null)

  // The one orchestrated moment: curtains part, light comes up.
  useEffect(() => {
    const el = stage.current
    if (reduced()) {
      gsap.set([left.current, right.current], { display: 'none' })
      el.style.setProperty('--r', '34vmax')
      return
    }
    const ctx = gsap.context(() => {
      const light = { r: 0 }
      gsap.timeline({ delay: 0.3 })
        .to(left.current, { xPercent: -101, duration: 1.6, ease: 'power3.inOut' }, 0)
        .to(right.current, { xPercent: 101, duration: 1.6, ease: 'power3.inOut' }, 0)
        .set([left.current, right.current], { display: 'none' })
        .to(light, {
          r: 34, duration: 1.2, ease: 'power2.out',
          onUpdate: () => el.style.setProperty('--r', `${light.r}vmax`),
        }, 0.9)
        .from('[data-hero-fade]', { opacity: 0, y: 12, duration: 0.6, stagger: 0.12 }, 1.5)
    }, el)
    return () => ctx.revert()
  }, [])

  // Spotlight follows the pointer (mouse, pen or finger).
  useEffect(() => {
    const el = stage.current
    const xTo = gsap.quickTo(el, '--x', { duration: 0.5, ease: 'power3' })
    const yTo = gsap.quickTo(el, '--y', { duration: 0.5, ease: 'power3' })
    const move = (e) => {
      const b = el.getBoundingClientRect()
      xTo(((e.clientX - b.left) / b.width) * 100)
      yTo(((e.clientY - b.top) / b.height) * 100)
    }
    el.addEventListener('pointermove', move)
    return () => el.removeEventListener('pointermove', move)
  }, [])

  const spot = 'radial-gradient(circle var(--r) at calc(var(--x) * 1%) calc(var(--y) * 1%), #000 0%, rgba(0,0,0,.85) 45%, transparent 100%)'

  return (
    <section
      ref={stage}
      id="top"
      className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden px-4 pb-16 pt-36 sm:px-8 sm:pb-20"
      style={{ '--x': 50, '--y': 38, '--r': '0vmax' }}
    >
      {/* Light cone on the floor */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: 'radial-gradient(circle calc(var(--r) * 1.1) at calc(var(--x) * 1%) calc(var(--y) * 1%), rgba(255,230,160,.16), rgba(255,230,160,.04) 55%, transparent 75%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-7xl">
        <h1 className="display relative text-[clamp(3.4rem,11vw,9.5rem)] font-black">
          {/* Unlit copy */}
          <span className="block text-stage-3" aria-hidden>
            You don't have to be great to start.
          </span>
          {/* Lit copy, revealed by the spotlight */}
          <span
            className="absolute inset-0 block text-lime"
            style={{ WebkitMaskImage: spot, maskImage: spot }}
          >
            You don't have to be great to start.
          </span>
        </h1>

        <div className="mt-8 grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
          <p data-hero-fade className="max-w-xl text-lg text-chalk/85 sm:text-xl">
            But you have to start to be great. InteractUp is a free community of 5,000+ students
            across 45+ colleges, learning to speak up, find their people and build things together.
          </p>
          <div data-hero-fade className="flex flex-wrap gap-3">
            <a href={href('booth')} className="btn btn-light">Try the 30-second speaker booth</a>
            <a href={LINKS.community} target="_blank" rel="noreferrer" className="btn btn-ghost">Join on WhatsApp</a>
          </div>
        </div>
      </div>

      {/* Stage floor edge */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brass/50 to-transparent" />

      {/* Curtains */}
      <div ref={left} aria-hidden className="curtain absolute inset-y-0 left-0 z-20 w-1/2 shadow-[20px_0_40px_rgba(0,0,0,.5)]" />
      <div ref={right} aria-hidden className="curtain absolute inset-y-0 right-0 z-20 w-1/2 shadow-[-20px_0_40px_rgba(0,0,0,.5)]" />
    </section>
  )
}
