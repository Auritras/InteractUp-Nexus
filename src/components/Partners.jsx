import { useState } from 'react'
import { LINKS } from '../data'

const OFFERS = {
  brand: {
    title: 'Work with 5,000+ students who show up',
    intro: 'InteractUp members are the students who volunteer to speak first. Partner with us to meet them in a room where they are already engaged.',
    ways: [
      ['Sponsor a competition', 'Put your name on a national debate, case challenge or pitch event, and set the brief.'],
      ['Host a workshop', 'Run a live session with your team on a skill your industry needs.'],
      ['Hire from the community', 'Meet members who have already practised presenting, leading and working in teams.'],
      ['Co-create a campaign', 'Build something with students rather than advertising at them.'],
    ],
  },
  college: {
    title: 'Bring InteractUp to your campus',
    intro: 'We already work with students from 45+ colleges. Start a chapter and your students get weekly practice, national competitions and a network beyond their batch.',
    ways: [
      ['Start a campus chapter', 'A student-run InteractUp group with support from the national core committee.'],
      ['Host a showcase', 'Bring a debate or speaking showcase to your campus. We have run 120+.'],
      ['Fluency for your students', 'Small-group coaching for students who struggle with stage fear.'],
      ['Join national competitions', 'Give your students a stage against peers from across India.'],
    ],
  },
}

export default function Partners({ audience }) {
  const [tab, setTab] = useState(audience === 'college' ? 'college' : 'brand')
  const [form, setForm] = useState({ name: '', org: '', message: '' })
  const offer = OFFERS[tab]

  const send = (e) => {
    e.preventDefault()
    const who = tab === 'brand' ? 'brand partnership' : 'college / campus chapter'
    const text = `Hi InteractUp, I'm ${form.name} from ${form.org}. I'm interested in a ${who}.\n\n${form.message}`
    window.open(`${LINKS.partnerChat}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }

  const field = 'w-full rounded-xl border border-chalk/20 bg-stage px-4 py-3 text-chalk placeholder:text-chalk/40 focus:border-lime focus:outline-none'

  return (
    <section id="partner" className="px-4 py-24 sm:px-10" aria-labelledby="partner-title">
      <div className="mx-auto max-w-6xl">
        <h2 id="partner-title" className="display text-6xl font-black sm:text-7xl">Partner with us</h2>

        <div role="tablist" aria-label="Partner type" className="mt-8 inline-flex rounded-full border border-chalk/20 p-1">
          {[['brand', 'For brands'], ['college', 'For colleges']].map(([id, label]) => (
            <button
              key={id}
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${tab === id ? 'bg-lime text-stage' : 'text-chalk/75 hover:text-chalk'}`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div role="tabpanel">
            <p className="display text-4xl font-bold text-lime sm:text-5xl">{offer.title}</p>
            <p className="mt-4 max-w-xl text-chalk/75">{offer.intro}</p>
            <dl className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {offer.ways.map(([t, d]) => (
                <div key={t}>
                  <dt className="display text-2xl font-bold">{t}</dt>
                  <dd className="mt-1 text-chalk/70">{d}</dd>
                </div>
              ))}
            </dl>
          </div>

          <form onSubmit={send} className="rounded-3xl border border-chalk/10 bg-stage-2 p-6 sm:p-8">
            <p className="display text-3xl font-bold">Start a conversation</p>
            <p className="mt-1 text-sm text-ash">This opens WhatsApp with your message ready to send to our team.</p>
            <label className="mt-6 block text-sm">
              Your name
              <input required className={`${field} mt-1`} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" />
            </label>
            <label className="mt-4 block text-sm">
              {tab === 'brand' ? 'Company or brand' : 'College'}
              <input required className={`${field} mt-1`} value={form.org} onChange={(e) => setForm({ ...form, org: e.target.value })} autoComplete="organization" />
            </label>
            <label className="mt-4 block text-sm">
              What do you have in mind?
              <textarea rows="4" className={`${field} mt-1 resize-y`} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </label>
            <button type="submit" className="btn btn-light mt-6 w-full">Send on WhatsApp</button>
            <p className="mt-4 text-center text-sm text-ash">
              Prefer a form? <a className="text-lime underline underline-offset-4" href={LINKS.partnerForm} target="_blank" rel="noreferrer">Fill in the partner form</a>
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
