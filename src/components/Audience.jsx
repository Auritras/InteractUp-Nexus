import { AUDIENCES } from '../data'
import { TABS } from '../content'
import { href } from '../router'

// Where each kind of visitor should go first.
const START = {
  student: [
    ['booth', 'Beat stage fear in 30 seconds'],
    ['circles', 'Find the group that fits you'],
    ['streak', 'Climb the certificate ladder'],
  ],
  college: [
    ['immersion', 'Bring a cohort to the New Delhi immersion'],
    ['gallery', 'See our workshops and debates'],
    ['impact', 'Start a chapter on your campus'],
  ],
  brand: [
    ['impact', 'Reach 5,000+ engaged students'],
    ['gallery', 'See the leader talks we host'],
    ['announcements', "See what's happening now"],
  ],
}

const label = (id) => TABS.find((t) => t.id === id).label

export default function Audience({ value, onChange }) {
  return (
    <section className="px-4 py-20 sm:px-8" aria-labelledby="audience-title">
      <div className="mx-auto max-w-7xl">
        <h2 id="audience-title" className="display text-5xl font-bold sm:text-6xl">
          Who's in the audience tonight?
        </h2>
        <p className="mt-3 max-w-xl text-chalk/70">Pick your seat and we'll show you where to start.</p>

        <div role="radiogroup" aria-labelledby="audience-title" className="mt-10 grid gap-4 md:grid-cols-3">
          {AUDIENCES.map((a, i) => {
            const active = value === a.id
            return (
              <button
                key={a.id}
                role="radio"
                aria-checked={active}
                onClick={() => onChange(a.id)}
                className={`ticket flex items-stretch text-left transition-colors ${active ? 'bg-lime text-stage' : 'bg-stage-2 text-chalk hover:bg-stage-3'}`}
              >
                <span className={`flex w-16 shrink-0 items-center justify-center border-r-2 border-dashed ${active ? 'border-stage/30' : 'border-chalk/15'}`}>
                  <span className="display -rotate-90 whitespace-nowrap text-sm font-bold opacity-70">Row {String.fromCharCode(65 + i)}</span>
                </span>
                <span className="px-6 py-6">
                  <span className="display block text-3xl font-bold">{a.label}</span>
                  <span className={`mt-1 block text-sm ${active ? 'text-stage/75' : 'text-chalk/65'}`}>{a.note}</span>
                </span>
              </button>
            )
          })}
        </div>

        <ul className="mt-6 grid gap-3 md:grid-cols-3" aria-live="polite">
          {START[value].map(([id, line]) => (
            <li key={id}>
              <a href={href(id)} className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-chalk/10 px-6 py-5 transition-colors hover:border-lime">
                <span>
                  <span className="block text-sm text-brass">{label(id)}</span>
                  <span className="display text-2xl font-bold group-hover:text-lime">{line}</span>
                </span>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-chalk/40 group-hover:text-lime" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
