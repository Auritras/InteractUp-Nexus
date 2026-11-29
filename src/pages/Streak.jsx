import { useReducer, useState } from 'react'
import PageHeader from '../components/PageHeader'
import { ACCOMPLISHMENTS, BADGE, STREAK_LEVELS, STREAK_RULES } from '../content'
import { LINKS } from '../data'

const TIER = {
  none: 'bg-stage-3 text-chalk/60',
  bronze: 'bg-[#a4643a] text-chalk',
  silver: 'bg-[#bfc3cc] text-stage',
  gold: 'bg-brass text-stage',
}

const MAX = STREAK_LEVELS.length - 1
const START = { level: 0, streak: 0, feed: ['Win or lose a match to see how the ladder works.'] }

function step(s, action) {
  const log = (m) => [m, ...s.feed].slice(0, 5)
  if (action === 'win') {
    const level = Math.min(MAX, s.level + 1)
    const msg = level === s.level
      ? `Win! You are already at ${STREAK_LEVELS[MAX].name}, the top of the ladder.`
      : `Win! You climbed to ${STREAK_LEVELS[level].name}.`
    return { level, streak: s.streak + 1, feed: log(msg) }
  }
  if (action === 'lose') {
    return { ...s, streak: 0, feed: log(`Loss. Your streak pauses, but you stay at ${STREAK_LEVELS[s.level].name}.`) }
  }
  return { ...START, feed: ['Ladder reset. Win or lose a match to try again.'] }
}

function Simulator() {
  const [{ level, streak, feed }, dispatch] = useReducer(step, START)
  const max = MAX
  const win = () => dispatch('win')
  const lose = () => dispatch('lose')
  const reset = () => dispatch('reset')

  return (
    <div className="grid gap-8 rounded-3xl border border-chalk/10 bg-stage-2 p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr]">
      <ol className="flex flex-col-reverse gap-2" aria-label="Certificate ladder">
        {STREAK_LEVELS.map((l, i) => {
          const reached = i <= level
          const current = i === level
          return (
            <li
              key={l.id}
              aria-current={current ? 'step' : undefined}
              className={`flex items-center justify-between rounded-xl px-5 py-3 transition-all duration-300 ${reached ? TIER[l.tier] : 'bg-stage text-chalk/35'} ${current ? 'scale-[1.03] ring-2 ring-lime' : ''}`}
            >
              <span className="display text-2xl font-bold">{l.name}</span>
              {current && <span className="text-sm font-semibold">You are here</span>}
            </li>
          )
        })}
      </ol>
      <div className="flex flex-col">
        <div className="flex items-center gap-5">
          <img src={BADGE} alt="InteractUp gold badge" className={`h-24 w-24 transition-all duration-500 ${level === max ? '' : 'opacity-40 grayscale'}`} />
          <div>
            <p className="text-sm text-ash">Current level</p>
            <p className="display text-5xl font-black text-lime">{STREAK_LEVELS[level].name}</p>
            <p className="text-sm text-chalk/70">Win streak: {streak}</p>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <button className="btn btn-light" onClick={win}>Win a match</button>
          <button className="btn btn-ghost" onClick={lose}>Lose a match</button>
          <button className="btn text-ash hover:text-chalk" onClick={reset}>Reset</button>
        </div>
        <ul className="mt-8 space-y-2 text-sm" aria-live="polite">
          {feed.map((f, i) => (
            <li key={i + f} className={i ? 'text-chalk/45' : 'text-chalk'}>{f}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function PostBuilder() {
  const [what, setWhat] = useState(ACCOMPLISHMENTS[0])
  const [line, setLine] = useState('')
  const [copied, setCopied] = useState(false)

  const post = `Small win, big step. 🎤

This week I ${what.charAt(0).toLowerCase() + what.slice(1)} with InteractUp.
${line.trim() ? `\n${line.trim()}\n` : ''}
What I'm learning: confidence isn't something you wait for. You build it, one rep at a time, in a room full of people cheering you on.

If you've been putting off speaking up, this is your sign to start.

#InteractUp #PublicSpeaking #SoftSkills #StudentLeadership`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(post)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard blocked */ }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-6">
        <fieldset>
          <legend className="font-semibold">What did you do?</legend>
          <div className="mt-3 space-y-2">
            {ACCOMPLISHMENTS.map((a) => (
              <label key={a} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-colors ${what === a ? 'border-lime bg-lime/10' : 'border-chalk/15 hover:border-chalk/40'}`}>
                <input type="radio" name="win" value={a} checked={what === a} onChange={() => setWhat(a)} className="accent-[#ffe6a0]" />
                {a}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="block">
          <span className="font-semibold">Describe your win in one sentence</span>
          <input
            value={line}
            onChange={(e) => setLine(e.target.value)}
            maxLength={180}
            placeholder="I spoke for two minutes without notes for the first time."
            className="mt-2 w-full rounded-xl border border-chalk/20 bg-stage px-4 py-3 placeholder:text-chalk/35 focus:border-lime focus:outline-none"
          />
        </label>
      </div>
      <div className="rounded-2xl bg-chalk p-6 text-stage">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-velvet font-bold text-chalk">IB</span>
          <div>
            <p className="font-semibold leading-tight">InteractUp Builder</p>
            <p className="text-xs text-stage/60">Learning to speak up, one rep at a time</p>
          </div>
        </div>
        <p className="mt-4 whitespace-pre-line text-[0.95rem] leading-relaxed">{post}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button onClick={copy} className="btn bg-stage text-chalk hover:bg-stage-3">{copied ? 'Copied' : 'Copy post'}</button>
          <a href="https://www.linkedin.com/feed/" target="_blank" rel="noreferrer" className="btn border border-stage/30 hover:border-stage">Open LinkedIn</a>
        </div>
      </div>
    </div>
  )
}

export default function Streak() {
  return (
    <>
      <PageHeader
        title="Climb the certificate ladder"
        intro="Win soft-skill competitions, fluency debates and showcases to move up the ladder and earn verified achievement certificates. Consistency is rewarded, and a loss never sends you back."
      >
        <a className="btn btn-light" href={LINKS.community} target="_blank" rel="noreferrer">Enter a competition</a>
      </PageHeader>

      <section className="px-4 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          {STREAK_RULES.map(([t, d]) => (
            <div key={t} className="border-t-2 border-lime pt-5">
              <p className="display text-3xl font-bold">{t}</p>
              <p className="mt-2 text-chalk/75">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="display text-5xl font-black sm:text-6xl">Try the ladder</h2>
          <p className="mt-3 max-w-xl text-chalk/75">A quick simulation of how ranks move as you win and lose.</p>
          <div className="mt-10"><Simulator /></div>
        </div>
      </section>

      <section className="bg-stage-2 px-4 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="display text-5xl font-black sm:text-6xl">Turn your win into a LinkedIn post</h2>
          <p className="mt-3 max-w-xl text-chalk/75">Pick what you achieved, add a line in your own words, and copy a post that's ready to share.</p>
          <div className="mt-10"><PostBuilder /></div>
        </div>
      </section>
    </>
  )
}
