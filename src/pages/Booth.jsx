import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import PageHeader from '../components/PageHeader'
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
  // Fluency score: start at 100, lose points for pace far from ~140 wpm and for fillers per minute.
  const perMin = seconds > 0 ? (fillerCount / seconds) * 60 : 0
  let score = 100 - Math.min(35, Math.abs(wpm - 140) / 2) - Math.min(45, perMin * 5)
  if (words.length < 12) score = Math.min(score, 25)
  return { words: words.length, wpm, fillers, fillerCount, score: Math.max(0, Math.round(score)) }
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

// Live waveform of the microphone while you speak.
function useWaveform(canvasRef) {
  const stop = useRef(() => {})
  const start = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 1024
      ctx.createMediaStreamSource(stream).connect(analyser)
      const data = new Uint8Array(analyser.fftSize)
      let raf
      const draw = () => {
        const c = canvasRef.current
        if (c) {
          const g = c.getContext('2d')
          const w = (c.width = c.clientWidth * devicePixelRatio)
          const h = (c.height = c.clientHeight * devicePixelRatio)
          analyser.getByteTimeDomainData(data)
          g.clearRect(0, 0, w, h)
          g.lineWidth = 2.5 * devicePixelRatio
          g.strokeStyle = '#ffe6a0'
          g.shadowColor = 'rgba(255,230,160,.6)'
          g.shadowBlur = 12
          g.beginPath()
          for (let i = 0; i < data.length; i++) {
            const x = (i / (data.length - 1)) * w
            const y = (data[i] / 255) * h
            i ? g.lineTo(x, y) : g.moveTo(x, y)
          }
          g.stroke()
        }
        raf = requestAnimationFrame(draw)
      }
      draw()
      stop.current = () => {
        cancelAnimationFrame(raf)
        stream.getTracks().forEach((t) => t.stop())
        ctx.close()
      }
    } catch {
      stop.current = () => {}
    }
  }, [canvasRef])
  return useMemo(() => ({ start, stop: () => stop.current() }), [start])
}

function Booth() {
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
  const canvas = useRef(null)
  const wave = useWaveform(canvas)

  useEffect(() => setTopic(pick()), [])

  const stopAll = useCallback(() => {
    live.current = false
    try { rec.current?.stop() } catch { /* already stopped */ }
    wave.stop()
  }, [wave])

  const finish = useCallback(() => {
    if (!live.current) return
    stopAll()
    const seconds = Math.min(DURATION, (performance.now() - startedAt.current) / 1000)
    setResult(analyse(textRef.current + ' ' + interimRef.current, seconds))
    setInterim('')
    setPhase('done')
  }, [stopAll])

  useEffect(() => {
    if (phase !== 'countdown') return
    if (count === 0) { goLive(); return }
    const t = setTimeout(() => setCount((c) => c - 1), 800)
    return () => clearTimeout(t)
  }, [phase, count]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (phase !== 'live') return
    const id = setInterval(() => {
      const remaining = Math.max(0, DURATION - (performance.now() - startedAt.current) / 1000)
      setLeft(remaining)
      if (remaining <= 0) finish()
    }, 100)
    return () => clearInterval(id)
  }, [phase, finish])

  useEffect(() => () => stopAll(), []) // eslint-disable-line react-hooks/exhaustive-deps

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

  function fail(msg) {
    setError(msg)
    stopAll()
    setPhase('ready')
  }

  function goLive() {
    startedAt.current = performance.now()
    live.current = true
    setPhase('live')
    wave.start()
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
        fail('Microphone access was blocked. Allow the microphone for this site in your browser settings, then try again.')
      } else if (e.error === 'audio-capture') {
        fail('No microphone was found. Plug one in or switch to a device with a mic, then try again.')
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
  const share = result
    ? `https://wa.me/?text=${encodeURIComponent(`I scored ${result.score}/100 on the InteractUp 30-second speaker booth. My topic: "${topic}". Try it: ${window.location.origin}/#/booth`)}`
    : ''

  return (
    <div className="rounded-3xl border border-chalk/10 bg-stage-2 p-6 sm:p-10" aria-live="polite">
      {phase === 'ready' && (
        <>
          <p className="text-sm text-ash">Your topic</p>
          <p className="display mt-2 text-4xl font-bold text-lime sm:text-6xl">{topic}</p>
          {error && <p role="alert" className="mt-6 rounded-xl bg-velvet/40 p-4 text-sm">{error}</p>}
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="btn btn-light" onClick={begin}>Start speaking</button>
            <button className="btn btn-ghost" onClick={() => setTopic(pick(topic))}>Give me another topic</button>
          </div>
        </>
      )}

      {phase === 'countdown' && (
        <div className="flex min-h-80 flex-col items-center justify-center text-center">
          <p className="text-ash">{topic}</p>
          <p className="display mt-4 text-[9rem] font-black leading-none text-lime">{count || 'Go'}</p>
        </div>
      )}

      {phase === 'live' && (
        <div>
          <div className="flex items-center gap-6">
            <svg width="120" height="120" viewBox="0 0 128 128" className="shrink-0" role="img" aria-label={`${Math.ceil(left)} seconds left`}>
              <circle cx="64" cy="64" r={R} fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth="8" />
              <circle cx="64" cy="64" r={R} fill="none" stroke="var(--color-lime)" strokeWidth="8" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * progress} transform="rotate(-90 64 64)" />
              <text x="64" y="76" textAnchor="middle" fontFamily="Big Shoulders Display" fontSize="40" fontWeight="900" fill="var(--color-chalk)">{Math.ceil(left)}</text>
            </svg>
            <div>
              <p className="text-sm text-ash">You're on. Talk about:</p>
              <p className="display mt-1 text-3xl font-bold sm:text-4xl">{topic}</p>
            </div>
          </div>
          <canvas ref={canvas} className="mt-6 h-24 w-full rounded-xl bg-stage" aria-hidden />
          <p className="mt-6 min-h-20 text-lg text-chalk/90">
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
          {SR ? (
            <>
              <div className="flex flex-wrap items-end gap-6">
                <div>
                  <p className="text-sm text-ash">Fluency score</p>
                  <p className="display text-8xl font-black leading-none text-lime">{result.score}<span className="text-4xl text-chalk/40">/100</span></p>
                </div>
                <p className="display max-w-sm text-3xl font-bold">{fb.headline}</p>
              </div>
              <dl className="mt-8 grid grid-cols-3 gap-3">
                {[
                  [result.words, 'words'],
                  [result.wpm, 'words a minute'],
                  [result.fillerCount, 'filler words'],
                ].map(([n, l]) => (
                  <div key={l} className="rounded-2xl bg-stage p-4">
                    <dd className="display text-4xl font-black">{n}</dd>
                    <dt className="text-xs text-ash">{l}</dt>
                  </div>
                ))}
              </dl>
              {result.fillerCount > 0 && (
                <p className="mt-4 text-sm text-ash">Heard: {Object.entries(result.fillers).map(([w, n]) => `"${w}" ×${n}`).join(', ')}</p>
              )}
              <p className="mt-5 max-w-2xl text-chalk/85">{fb.body}</p>
            </>
          ) : (
            <>
              <p className="display text-5xl font-black text-lime">Time. You did it.</p>
              <p className="mt-4 max-w-2xl text-chalk/85">
                Ask yourself: did you keep going, did you pause instead of saying "um", and did you end on a clear point? Doing this every week is how stage fear fades.
              </p>
            </>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-light" href={LINKS.fluency} target="_blank" rel="noreferrer">Practise with a coach</a>
            {SR && <a className="btn btn-ghost" href={share} target="_blank" rel="noreferrer">Share on WhatsApp</a>}
            <button className="btn btn-ghost" onClick={() => { setTopic(pick(topic)); setPhase('ready') }}>Try a new topic</button>
          </div>
        </div>
      )}
    </div>
  )
}

const HOW = [
  ['Get a topic', 'A random impromptu prompt, the same way InteractUp debates begin.'],
  ['Speak for 30 seconds', 'Out loud. Watch your voice draw a live waveform as you go.'],
  ['See your scorecard', 'Fluency score, pace in words a minute, and every filler word we caught.'],
]

export default function BoothPage() {
  return (
    <>
      <PageHeader
        title="The 30-second speaker booth"
        intro="Stage fear fades with reps. Get a surprise topic, speak for 30 seconds, and get an instant scorecard on your delivery."
      />
      <section className="px-4 pb-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.6fr_1fr]">
          <Booth />
          <aside>
            <ol className="space-y-6">
              {HOW.map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="display flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-lime/50 text-xl font-bold text-lime">{i + 1}</span>
                  <div>
                    <p className="display text-2xl font-bold">{t}</p>
                    <p className="text-chalk/70">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 rounded-2xl border border-chalk/10 p-5 text-sm text-ash">
              {SR
                ? 'Your browser turns your voice into text while you speak. Nothing is recorded, uploaded or saved.'
                : "Your browser can't turn speech into text, so this runs as a timed practice round. For the full scorecard, open the page in Chrome or Edge."}
            </p>
          </aside>
        </div>
      </section>
    </>
  )
}
