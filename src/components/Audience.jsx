import { AUDIENCES } from '../data'

export default function Audience({ value, onChange }) {
  return (
    <section className="px-4 py-20 sm:px-10" aria-labelledby="audience-title">
      <div className="mx-auto max-w-6xl">
        <h2 id="audience-title" className="display text-5xl font-bold sm:text-6xl">
          Who's in the audience tonight?
        </h2>
        <p className="mt-3 max-w-xl text-chalk/70">
          Pick your seat and the page rearranges itself around what you came for.
        </p>

        <div role="radiogroup" aria-labelledby="audience-title" className="mt-10 grid gap-4 md:grid-cols-3">
          {AUDIENCES.map((a, i) => {
            const active = value === a.id
            return (
              <button
                key={a.id}
                role="radio"
                aria-checked={active}
                onClick={() => onChange(a.id)}
                className={`ticket group relative flex items-stretch text-left transition-colors ${
                  active ? 'bg-lime text-stage' : 'bg-stage-2 text-chalk hover:bg-stage-3'
                }`}
              >
                <span className={`flex w-16 shrink-0 items-center justify-center border-r-2 border-dashed ${active ? 'border-stage/30' : 'border-chalk/15'}`}>
                  <span className="display -rotate-90 whitespace-nowrap text-sm font-bold opacity-70">
                    Row {String.fromCharCode(65 + i)}
                  </span>
                </span>
                <span className="px-6 py-6">
                  <span className="display block text-3xl font-bold">{a.label}</span>
                  <span className={`mt-1 block text-sm ${active ? 'text-stage/75' : 'text-chalk/65'}`}>{a.note}</span>
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
