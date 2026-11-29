import { useCallback, useEffect, useRef, useState } from 'react'
import { FILLERS, LINKS, TOPICS } from '../data'

const DURATION = 30
const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition)

const pick = (not) => {
  let t
  do t = TOPICS[Math.floor(Math.random() * TOPICS.length)]
  while (t === not && TOPICS.length > 1)
  return t
}

function analyse(text, seconds) {
  const clean = text.toLowerCase().replace(/[^a-z'\s]/g, ' ')
  const words = clean.split(/\s+/).filter(Boolean)
  const fillers = {}
  for (const f of FILLERS) {
    const n = (clean.match(new RegExp(`\\b${f}\\b`, 'g')) || []).length
    if (n) fillers[f] = n
  }
  const fillerCount = Object.values(fillers).reduce((a, b) => a + b, 0)
  const wpm = seconds > 0 ? Math.round((words.length / seconds) * 60) : 0
  return { words: words.length, wpm, fillers, fillerCount }
}

function feedback({ words, wpm, fillerCount }) {
  if (words < 12) {
    return {
      headline: 'You stepped up. That is the hard part.',
      body: 'Most people freeze on the first sentence. Run it again and aim to keep talking for the full 30 seconds, even if it feels messy.',
    }
  }
  const notes = []
  if (wpm < 105) notes.push('Your pace was gentle. Try a little more energy so listeners lean in.')
  else if (wpm > 170) notes.push('You were quick. Pause between ideas so each one lands.')
  else notes.push('Your pace sat in the comfortable range most listeners enjoy, around 110–170 words a minute.')
  if (fillerCount === 0) notes.push('No filler words picked up. Clean.')
  else if (fillerCount <= 3) notes.push('A few filler words slipped in. Swapping them for a short pause will make you sound more sure.')
  else notes.push('Filler words were doing a lot of work. Practising with a pause instead is exactly what the fluency sessions drill.')
  return {
    headline: wpm >= 105 && wpm <= 170 && fillerCount <= 3 ? 'That was a strong first take.' : 'Good take. Here is what to work on.',
    body: notes.join(' '),
  }
}

export default function StageTest() {
  const [topic, setTopic] = useState(TOPICS[0])
  const [phase, setPhase] = useState('ready') // ready | countdown | live | done
  const [count, setCount] = useState(3)
  const [left, setLeft] = useState(DURATION)
  const [finalText, setFinalText] = useState('')
  const [interim, setInterim] = useState('')
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  const rec = useRef(null)
  const live = useRef(false)
  const startedAt = useRef(0)
  const textRef = useRef('')
  const interimRef = useRef('')

  useEffect(() => setTopic(pick()), [])

  const stopRecognition = () => {
    live.current = false
    try { rec.current?.stop() } catch { /* already stopped */ }
  }

  const finish = useCallback(() => {
    if (!live.current && phase !== 'live') return
    stopRecognition()
    const seconds = Math.min(DURATION, (performance.now() - startedAt.current) / 1000)
    setResult(analyse(textRef.current + ' ' + interimRef.current, seconds))
    setInterim('')
    setPhase('done')
  }, [phase])

  // Countdown 3-2-1
  useEffect(() => {
    if (phase !== 'countdown') return
    if (count === 0) { goLive(); return }
    const t = setTimeout(() => setCount((c) => c - 1), 800)
    return () => clearTimeout(t)
  }, [phase, count]) // eslint-disable-line react-hooks/exhaustive-deps

  // Speaking timer
  useEffect(() => {
    if (phase !== 'live') return
    const id = setInterval(() => {
      const elapsed = (performance.now() - startedAt.current) / 1000
      const remaining = Math.max(0, DURATION - elapsed)
      setLeft(remaining)
      if (remaining <= 0) finish()
    }, 100)
    return () => clearInterval(id)
  }, [phase, finish])

  useEffect(() => () => stopRecognition(), [])

  function begin() {
    setError('')
    setResult(null)
    setFinalText('')
    setInterim('')
    textRef.current = ''
    interimRef.current = ''
    setLeft(DURATION)
    setCount(3)
    setPhase('countdown')
  }

  function goLive() {
    startedAt.current = performance.now()
    live.current = true
    setPhase('live')
    if (!SR) return

    const r = new SR()
    r.lang = 'en-IN'
    r.continuous = true
    r.interimResults = true
    r.onresult = (e) => {
      let fin = ''
      let mid = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript
        if (e.results[i].isFinal) fin += t + ' '
        else mid += t
      }
      if (fin) {
        textRef.current += fin
        setFinalText(textRef.current)
      }
      interimRef.current = mid
      setInterim(mid)
    }
    r.onerror = (e) => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
        setError('Microphone access was blocked. Allow the microphone for this site in your browser settings, then try again.')
        live.current = false
        setPhase('ready')
      } else if (e.error === 'audio-capture') {
        setError('No microphone was found. Plug one in or switch to a device with a mic, then try again.')
        live.current = false
        setPhase('ready')
      }
    }
    // Chrome ends recognition after a silence; keep listening until time is up.
    r.onend = () => {
      if (live.current) {
        try { r.start() } catch { /* restarting too fast */ }
      }
    }
    rec.current = r
    try { r.start() } catch { /* ignore */ }
  }

  const progress = 1 - left / DURATION
  const R = 54
  const C = 2 * Math.PI * R
  const fb = result && feedback(result)

  return (
    <section id="stage-test" className="relative overflow-hidden bg-stage-2 px-4 py-24 sm:px-10" aria-labelledby="stage-test-title">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div>
            <h2 id="stage-test-title" className="display text-6xl font-black sm:text-7xl">
              The 30-second stage test
            </h2>
            <p className="mt-5 max-w-md text-chalk/75">
              Every InteractUp debate starts the same way: a surprise topic and a ticking clock.
              Try it here. Speak out loud for 30 seconds and we'll tell you your pace and how many filler
              words crept in.
            </p>
            <p className="mt-4 max-w-md text-sm text-ash">
              {SR
                ? 'Your voice is turned into text by your browser while you speak. Nothing is recorded or saved.'
                : "Your browser can't turn speech into text, so this runs as a timed practice round. For live feedback, open the page in Chrome or Edge."}
            </p>
          </div>

          <div className="rounded-3xl border border-chalk/10 bg-stage p-6 sm:p-10" aria-live="polite">
            {phase === 'ready' && (
              <>
                <p className="text-sm text-ash">Your topic</p>
                <p className="display mt-2 text-4xl font-bold text-lime sm:text-5xl">{topic}</p>
                {error && <p role="alert" className="mt-6 rounded-xl bg-velvet/40 p-4 text-sm">{error}</p>}
                <div className="mt-8 flex flex-wrap gap-3">
                  <button className="btn btn-light" onClick={begin}>Start speaking</button>
                  <button className="btn btn-ghost" onClick={() => setTopic(pick(topic))}>Give me another topic</button>
                </div>
              </>
            )}

            {phase === 'countdown' && (
              <div className="flex min-h-72 flex-col items-center justify-center text-center">
                <p className="text-ash">{topic}</p>
                <p className="display mt-4 text-[9rem] font-black leading-none text-lime">{count || 'Go'}</p>
              </div>
            )}

            {phase === 'live' && (
              <div>
                <div className="flex items-center gap-6">
                  <svg width="128" height="128" viewBox="0 0 128 128" className="shrink-0" role="img" aria-label={`${Math.ceil(left)} seconds left`}>
                    <circle cx="64" cy="64" r={R} fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth="8" />
                    <circle
                      cx="64" cy="64" r={R} fill="none" stroke="var(--color-lime)" strokeWidth="8" strokeLinecap="round"
                      strokeDasharray={C} strokeDashoffset={C * progress} transform="rotate(-90 64 64)"
                    />
                    <text x="64" y="76" textAnchor="middle" className="display" fontSize="40" fontWeight="900" fill="var(--color-chalk)">
                      {Math.ceil(left)}
                    </text>
                  </svg>
                  <div>
                    <p className="text-sm text-ash">You're on. Talk about:</p>
                    <p className="display mt-1 text-3xl font-bold">{topic}</p>
                  </div>
                </div>
                <p className="mt-6 min-h-24 text-lg text-chalk/90">
                  {SR ? (
                    <>
                      {finalText}
                      <span className="text-chalk/45">{interim}</span>
                      {!finalText && !interim && <span className="text-ash">Listening…</span>}
                    </>
                  ) : (
                    <span className="text-ash">Keep going until the clock runs out.</span>
                  )}
                </p>
                <button className="btn btn-ghost mt-4" onClick={finish}>I'm done</button>
              </div>
            )}

            {phase === 'done' && (
              <div>
                <p className="display text-4xl font-bold text-lime">{SR ? fb.headline : 'Time. You did it.'}</p>
                {SR ? (
                  <>
                    <dl className="mt-6 grid grid-cols-3 gap-3">
                      {[
                        [result.words, 'words'],
                        [result.wpm, 'words a minute'],
                        [result.fillerCount, 'filler words'],
                      ].map(([n, l]) => (
                        <div key={l} className="rounded-2xl bg-stage-2 p-4">
                          <dd className="display text-4xl font-black">{n}</dd>
                          <dt className="text-xs text-ash">{l}</dt>
                        </div>
                      ))}
                    </dl>
                    {result.fillerCount > 0 && (
                      <p className="mt-4 text-sm text-ash">
                        Heard: {Object.entries(result.fillers).map(([w, n]) => `"${w}" ×${n}`).join(', ')}
                      </p>
                    )}
                    <p className="mt-5 text-chalk/85">{fb.body}</p>
                  </>
                ) : (
                  <p className="mt-4 text-chalk/85">
                    Ask yourself: did you keep going, did you pause instead of saying "um", and did you end on a clear point?
                    Doing this every week is how stage fear fades.
                  </p>
                )}
                <div className="mt-8 flex flex-wrap gap-3">
                  <a className="btn btn-light" href={LINKS.fluency} target="_blank" rel="noreferrer">Practise with a coach</a>
                  <button className="btn btn-ghost" onClick={() => { setTopic(pick(topic)); setPhase('ready') }}>Try a new topic</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
