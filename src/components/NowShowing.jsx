import { NOW_SHOWING } from '../data'

export default function NowShowing() {
  return (
    <section id="now-showing" className="px-4 py-24 sm:px-10" aria-labelledby="now-title">
      <div className="mx-auto max-w-6xl">
        <h2 id="now-title" className="display text-6xl font-black sm:text-7xl">What's on</h2>
        <p className="mt-4 max-w-lg text-chalk/75">Open right now. All free, all friendly, no experience needed.</p>

        <ul className="mt-12 border-t border-chalk/15">
          {NOW_SHOWING.map((e) => (
            <li key={e.title} className="group grid gap-3 border-b border-chalk/15 py-8 md:grid-cols-[10rem_1fr_auto] md:items-baseline md:gap-10">
              <p className="text-sm text-brass">{e.kind}</p>
              <div>
                <p className="display text-4xl font-bold transition-colors group-hover:text-lime sm:text-5xl">{e.title}</p>
                <p className="mt-2 max-w-xl text-chalk/70">{e.body}</p>
              </div>
              <a className="btn btn-ghost justify-self-start" href={e.link} target="_blank" rel="noreferrer">
                {e.cta}<span className="sr-only"> for {e.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
