import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { IMMERSION as I } from '../content'

const RATE = 3000
const inr = (n) => '₹' + n.toLocaleString('en-IN')

function Section({ title, intro, children, tint }) {
  return (
    <section className={`px-4 py-20 sm:px-8 ${tint ? 'bg-stage-2' : ''}`}>
      <div className="mx-auto max-w-7xl">
        <h2 className="display max-w-3xl text-5xl font-black sm:text-6xl">{title}</h2>
        {intro && <p className="mt-4 max-w-2xl text-chalk/75">{intro}</p>}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}

function Chips({ items }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((c) => (
        <li key={c} className="rounded-full border border-chalk/20 px-4 py-2 text-sm text-chalk/85">{c}</li>
      ))}
    </ul>
  )
}

function Estimator() {
  const [students, setStudents] = useState(40)
  const [days, setDays] = useState(3)
  const perStudent = RATE * days
  const msg = `Hi InteractUp, we'd like a proposal for the University Immersion Program in New Delhi: about ${students} students for ${days} days.`
  return (
    <div className="grid gap-8 rounded-3xl bg-lime p-6 text-stage sm:p-10 lg:grid-cols-2">
      <div className="space-y-8">
        <label className="block">
          <span className="flex justify-between font-semibold"><span>Cohort size</span><span>{students} students</span></span>
          <input type="range" min="20" max="300" step="5" value={students} onChange={(e) => setStudents(+e.target.value)} className="mt-3 w-full accent-stage" />
        </label>
        <fieldset>
          <legend className="font-semibold">Duration</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {[2, 3, 4, 5, 6, 7].map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={days === d}
                onClick={() => setDays(d)}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${days === d ? 'bg-stage text-chalk' : 'border border-stage/30 hover:border-stage'}`}
              >
                {d} days
              </button>
            ))}
          </div>
        </fieldset>
        <p className="text-sm text-stage/70">Starting from {inr(RATE)} per student per day, all-inclusive. Final quotes depend on accommodation tier, custom workshops and extra industry visits.</p>
      </div>
      <div className="flex flex-col justify-between gap-6 rounded-2xl bg-stage p-6 text-chalk sm:p-8">
        <div>
          <p className="text-sm text-ash">Per student</p>
          <p className="display text-5xl font-black">{inr(perStudent)}</p>
          <p className="mt-6 text-sm text-ash">Estimated cohort total, starting</p>
          <p className="display text-6xl font-black text-lime sm:text-7xl">{inr(perStudent * students)}</p>
        </div>
        <a className="btn btn-light" href={`${I.proposal}&text=${encodeURIComponent(msg)}`} target="_blank" rel="noreferrer">Request a tailored proposal</a>
      </div>
    </div>
  )
}

export default function Immersion() {
  const [day, setDay] = useState(0)
  const d = I.days[day]

  return (
    <>
      <PageHeader
        title="Where theory meets the real Delhi"
        intro="InteractUp's University Immersion Program brings college cohorts to New Delhi for multi-day programmes of live market challenges, strategy games and expert workshops, with every student observed and assessed."
      >
        <button className="btn btn-light" onClick={() => document.getElementById('estimate').scrollIntoView({ behavior: 'smooth' })}>Estimate your cohort</button>
        <a className="btn btn-ghost" href={I.proposal} target="_blank" rel="noreferrer">Partner with us</a>
      </PageHeader>

      <div className="px-4 sm:px-8">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-chalk/10 lg:grid-cols-4">
          {I.facts.map(([k, v]) => (
            <div key={k} className="bg-stage p-6">
              <dt className="text-sm text-ash">{k}</dt>
              <dd className="display mt-1 text-3xl font-bold">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Section title="How students learn here" intro="Every module follows a four-stage cycle, so students don't just take part in activities, they build habits of leadership and rigour. Designed with deans, IQAC and placement cells in mind.">
        <ol className="grid gap-6 md:grid-cols-4">
          {I.cycle.map(([t, b], i) => (
            <li key={t} className="relative rounded-2xl border border-chalk/10 p-6">
              <span className="display text-6xl font-black text-lime/30">{i + 1}</span>
              <p className="display mt-2 text-2xl font-bold">{t}</p>
              <p className="mt-2 text-sm text-chalk/75">{b}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12 text-sm text-ash">Competencies we build, for management, engineering, law and liberal arts cohorts</p>
        <div className="mt-4"><Chips items={I.competencies} /></div>
      </Section>

      <Section tint title="Workshops and performance arenas" intro="Expert-led sessions on personality development, soft skills and personal effectiveness, paired with competitive formats.">
        <div className="grid gap-8 md:grid-cols-2">
          {I.workshops.map(([t, b]) => (
            <div key={t} className="border-l-2 border-brass pl-6">
              <p className="display text-3xl font-bold">{t}</p>
              <p className="mt-2 text-chalk/75">{b}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 rounded-3xl border border-chalk/10 p-6 sm:p-8">
          <p className="display text-3xl font-bold">Individual tracking and InteractUp Credits</p>
          <p className="mt-2 max-w-2xl text-chalk/75">Students are observed on behaviour beyond exams. Every round earns InteractUp Credits, a currency used for strategy, accountability and final honours.</p>
          <div className="mt-6"><Chips items={I.assessment} /></div>
        </div>
      </Section>

      <Section title="The Real Delhi Market Challenge" intro={I.market.body}>
        <Chips items={I.market.skills} />
        <h3 className="display mt-16 text-4xl font-bold">Mind games and applied arenas</h3>
        <ul className="mt-6 grid gap-x-10 border-t border-chalk/10 sm:grid-cols-2">
          {I.games.map(([n, k]) => (
            <li key={n} className="flex items-baseline justify-between gap-4 border-b border-chalk/10 py-4">
              <span className="display text-2xl font-bold">{n}</span>
              <span className="text-right text-sm text-ash">{k}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-ash">Plus custom formats, matched to your department's goals before the cohort arrives.</p>
      </Section>

      <Section tint title="The city is part of the classroom" intro="Heritage, governance and commercial landmarks across New Delhi, chosen for your cohort's focus and number of days. Evenings bring live music, an open-stage showcase and the grand finale.">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {I.landmarks.map((l) => (
            <li key={l} className="display rounded-xl bg-stage px-5 py-4 text-xl font-bold">{l}</li>
          ))}
        </ul>
        <p className="mt-10 max-w-2xl text-chalk/75">
          After the immersion, top performers can go on to the International Youth Summit (December edition) and the Special Winners' Arena, subject to eligibility and selection.
        </p>
      </Section>

      <Section title="A flexible schedule" intro="Start with the signature two-day core, or extend up to seven days with industry visits, technical sprints and deeper Delhi circuits.">
        <div role="tablist" aria-label="Programme day" className="flex flex-wrap gap-2">
          {I.days.map((x, i) => (
            <button
              key={x.label}
              role="tab"
              aria-selected={day === i}
              onClick={() => setDay(i)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${day === i ? 'bg-lime text-stage' : 'border border-chalk/20 text-chalk/80 hover:border-lime'}`}
            >
              {x.label}
            </button>
          ))}
        </div>
        <div role="tabpanel" className="mt-8 rounded-3xl border border-chalk/10 p-6 sm:p-10">
          <p className="display text-4xl font-bold text-lime">{d.title}</p>
          <ul className="mt-6 space-y-3">
            {d.items.map((it) => (
              <li key={it} className="flex gap-3 text-lg"><span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-brass" />{it}</li>
            ))}
          </ul>
        </div>
      </Section>

      <section id="estimate" className="scroll-mt-32 px-4 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="display text-5xl font-black sm:text-6xl">Estimate your cohort</h2>
          <div className="mt-10"><Estimator /></div>
          <div className="mt-16 grid gap-12 md:grid-cols-2">
            <div>
              <p className="display text-3xl font-bold">Everything included</p>
              <ul className="mt-4 space-y-2 text-chalk/80">{I.coverage.map((c) => <li key={c}>✓ {c}</li>)}</ul>
            </div>
            <div>
              <p className="display text-3xl font-bold">What students take home</p>
              <ul className="mt-4 space-y-2 text-chalk/80">{I.outcomes.map((c) => <li key={c}>✓ {c}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
