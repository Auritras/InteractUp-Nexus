import { useMemo, useState } from 'react'
import { INITIATIVES, QUIZ } from '../data'

export default function CircleQuiz({ bare }) {
  const [answers, setAnswers] = useState([])
  const [browse, setBrowse] = useState(false)
  const step = answers.length
  const done = step === QUIZ.length

  const ranked = useMemo(() => {
    if (!done) return []
    const score = {}
    answers.forEach((optIndex, qi) => {
      for (const [id, n] of Object.entries(QUIZ[qi].options[optIndex].score)) score[id] = (score[id] || 0) + n
    })
    return INITIATIVES.map((i) => ({ ...i, s: score[i.id] || 0 })).sort((a, b) => b.s - a.s)
  }, [answers, done])

  const [best, ...rest] = ranked

  return (
    <section id="circles" className={`px-4 sm:px-8 ${bare ? 'pb-16' : 'py-24'}`} aria-label="Find your circle">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          {bare ? <span /> : (
            <div>
              <h2 className="display text-6xl font-black sm:text-7xl">Find your circle</h2>
              <p className="mt-4 max-w-lg text-chalk/75">
                InteractUp runs {INITIATIVES.length} different groups. Four questions, and we'll point you to the one that fits.
              </p>
            </div>
          )}
          <button className="text-sm text-lime underline underline-offset-4" onClick={() => setBrowse(!browse)} aria-expanded={browse}>
            {browse ? 'Back to the quiz' : 'Skip the quiz and see every group'}
          </button>
        </div>

        {browse ? (
          <ul className="mt-12 divide-y divide-chalk/10 border-y border-chalk/10">
            {INITIATIVES.map((i) => (
              <li key={i.id} className="grid gap-2 py-6 sm:grid-cols-[1fr_2fr_auto] sm:items-center sm:gap-8">
                <div>
                  <p className="display text-3xl font-bold">{i.name}</p>
                  <p className="text-sm text-brass">{i.access}</p>
                </div>
                <p className="text-chalk/75">{i.line}</p>
                <a className="btn btn-ghost justify-self-start" href={i.link} target="_blank" rel="noreferrer">{i.cta}</a>
              </li>
            ))}
          </ul>
        ) : !done ? (
          <div className="mt-12 rounded-3xl border border-chalk/10 bg-stage-2 p-6 sm:p-10">
            <div className="flex items-center justify-between text-sm text-ash">
              <span>Question {step + 1} of {QUIZ.length}</span>
              {step > 0 && (
                <button className="hover:text-lime" onClick={() => setAnswers(answers.slice(0, -1))}>Back</button>
              )}
            </div>
            <div className="mt-3 h-1 rounded-full bg-chalk/10">
              <div className="h-1 rounded-full bg-lime transition-all duration-300" style={{ width: `${(step / QUIZ.length) * 100}%` }} />
            </div>
            <p className="display mt-8 text-4xl font-bold sm:text-5xl" aria-live="polite">{QUIZ[step].q}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {QUIZ[step].options.map((o, oi) => (
                <button
                  key={o.label}
                  onClick={() => setAnswers([...answers, oi])}
                  className="rounded-full border border-chalk/25 px-5 py-3 text-left transition-colors hover:border-lime hover:bg-lime hover:text-stage"
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]" aria-live="polite">
            <div className="rounded-3xl bg-lime p-8 text-stage sm:p-10">
              <p className="text-sm font-semibold opacity-70">Your circle</p>
              <p className="display mt-2 text-5xl font-black sm:text-6xl">{best.name}</p>
              <p className="mt-4 max-w-md text-lg">{best.line}</p>
              <p className="mt-3 text-sm opacity-70">For: {best.who} · {best.access}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a className="btn bg-stage text-chalk hover:bg-stage-3" href={best.link} target="_blank" rel="noreferrer">{best.cta}</a>
                <button className="btn border border-stage/30 hover:border-stage" onClick={() => setAnswers([])}>Retake the quiz</button>
              </div>
            </div>
            <div className="rounded-3xl border border-chalk/10 p-8">
              <p className="text-sm text-ash">You might also like</p>
              <ul className="mt-4 space-y-5">
                {rest.slice(0, 2).map((i) => (
                  <li key={i.id}>
                    <a href={i.link} target="_blank" rel="noreferrer" className="group block">
                      <span className="display block text-2xl font-bold group-hover:text-lime">{i.name}</span>
                      <span className="text-sm text-chalk/70">{i.line}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
