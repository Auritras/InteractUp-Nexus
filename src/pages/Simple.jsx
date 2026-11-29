// The smaller tabs: Circle Matches, Announcements, Core Committee, Startup Launch, Mind Nutrients, Impact & Brand.
import PageHeader from '../components/PageHeader'
import CircleQuiz from '../components/CircleQuiz'
import House from '../components/House'
import Partners from '../components/Partners'
import { INITIATIVES, LINKS } from '../data'
import { ANNOUNCEMENTS, COMMITTEE, COMMITTEE_BENEFITS, NUTRIENTS, STARTUP } from '../content'

const formOf = (id) => INITIATIVES.find((i) => i.id === id).link

export function Circles() {
  return (
    <>
      <PageHeader
        title="Find your circle"
        intro={`InteractUp runs ${INITIATIVES.length} different groups, from wellness circles to startup syndicates. Answer four quick questions and we'll point you to the one that fits.`}
      />
      <CircleQuiz bare />
      <section className="bg-stage-2 px-4 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="display text-5xl font-black sm:text-6xl">Application portal</h2>
          <p className="mt-3 max-w-xl text-chalk/75">Every open form in one place. Joining the community and matching to a circle are free.</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INITIATIVES.map((i) => (
              <li key={i.id} className="flex flex-col rounded-2xl border border-chalk/10 bg-stage p-6">
                <p className="text-xs text-brass">{i.access}</p>
                <p className="display mt-1 text-2xl font-bold">{i.name}</p>
                <p className="mt-2 flex-1 text-sm text-chalk/70">{i.line}</p>
                <a className="btn btn-ghost mt-5 self-start !py-2 text-sm" href={i.link} target="_blank" rel="noreferrer">{i.cta}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export function Announcements() {
  return (
    <>
      <PageHeader title="Announcements" intro="Community milestones, debate schedules and open workshop slots, as they happen." />
      <section className="px-4 pb-24 sm:px-8">
        <ol className="mx-auto max-w-4xl border-l border-chalk/15">
          {ANNOUNCEMENTS.map((a) => (
            <li key={a.title} className="relative pb-14 pl-8 last:pb-0">
              <span aria-hidden className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full bg-lime shadow-[0_0_16px_rgba(255,230,160,.7)]" />
              <p className="text-sm text-ash"><span className="font-semibold text-brass">{a.tag}</span> · {a.date}</p>
              <h2 className="display mt-2 text-4xl font-bold sm:text-5xl">{a.title}</h2>
              <p className="mt-3 max-w-2xl text-lg text-chalk/80">{a.body}</p>
              {a.cta && <a className="btn btn-light mt-6" href={a.link} target="_blank" rel="noreferrer">{a.cta}</a>}
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}

const initials = (n) => n.slice(0, 2).toUpperCase()

export function Committee() {
  const [president, ...members] = COMMITTEE
  return (
    <>
      <PageHeader
        title="National Core Committee"
        intro="The student and alumni leaders who run InteractUp, united by a shared purpose: helping young people grow, find their talent and reach new opportunities."
      >
        <a className="btn btn-light" href={LINKS.partnerChat} target="_blank" rel="noreferrer">Volunteer to join the committee</a>
      </PageHeader>

      <section className="px-4 pb-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm text-ash">Tenure 2026–2027</p>
          <div className="mt-4 grid gap-8 rounded-3xl bg-stage-2 p-6 sm:p-8 md:grid-cols-[minmax(0,320px)_1fr] md:items-center">
            <img src={president.img} alt={president.name} className="aspect-square w-full rounded-2xl object-cover" />
            <div>
              <p className="font-semibold text-lime">{president.role}</p>
              <p className="display text-7xl font-black sm:text-8xl">{president.name}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {president.traits.map((t) => <li key={t} className="rounded-full border border-chalk/20 px-3 py-1 text-sm">{t}</li>)}
              </ul>
            </div>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {members.map((m) => (
              <li key={m.name} className="overflow-hidden rounded-2xl bg-stage-2">
                {m.img ? (
                  <img src={m.img} alt={m.name} loading="lazy" className="aspect-square w-full object-cover" />
                ) : (
                  <div className="curtain display flex aspect-square items-center justify-center text-6xl font-black text-chalk/80">{initials(m.name)}</div>
                )}
                <div className="p-4">
                  <p className="display text-3xl font-bold">{m.name}</p>
                  <p className="text-sm text-ash">{m.role}</p>
                  {m.traits.length > 0 && <p className="mt-2 text-sm text-chalk/75">{m.traits.join(' · ')}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-stage-2 px-4 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="display max-w-3xl text-5xl font-black sm:text-6xl">What committee members receive</h2>
          <p className="mt-3 max-w-2xl text-chalk/75">Volunteering on the National Core Committee comes with these benefits.</p>
          <ul className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {COMMITTEE_BENEFITS.map(([t, d, when]) => (
              <li key={t}>
                <p className="text-sm text-brass">{when}</p>
                <p className="display mt-1 text-3xl font-bold">{t}</p>
                <p className="mt-2 text-chalk/75">{d}</p>
              </li>
            ))}
          </ul>
          <a className="btn btn-light mt-12" href={LINKS.partnerChat} target="_blank" rel="noreferrer">Ask about volunteering</a>
        </div>
      </section>
    </>
  )
}

function Feature({ title, intro, cta, link, image, children }) {
  return (
    <>
      <PageHeader title={title} intro={intro} image={image}>
        <a className="btn btn-light" href={link} target="_blank" rel="noreferrer">{cta}</a>
      </PageHeader>
      {children}
    </>
  )
}

export function Startup() {
  return (
    <Feature title="Startup launchpad" intro={STARTUP.intro} cta="Submit your pitch" link={formOf('blueprint')}>
      <section className="px-4 pb-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="max-w-3xl text-2xl leading-snug text-chalk/90 sm:text-3xl">{STARTUP.checkin}</p>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {STARTUP.pillars.map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-chalk/10 p-6">
                <p className="display text-3xl font-bold text-lime">{t}</p>
                <p className="mt-2 text-chalk/75">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="px-4 pb-24 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-3xl bg-lime p-8 text-stage sm:p-12 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="display text-5xl font-black">Co-founder matching</p>
            <p className="mt-2 max-w-xl">{STARTUP.portal}</p>
          </div>
          <a className="btn shrink-0 bg-stage text-chalk hover:bg-stage-3" href={formOf('blueprint')} target="_blank" rel="noreferrer">Submit your startup idea</a>
        </div>
      </section>
    </Feature>
  )
}

export function Nutrients() {
  return (
    <Feature title="Mind Nutrients" intro={NUTRIENTS.intro} cta="Apply for an invite" link={formOf('nutrients')}>
      <section className="px-4 pb-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="max-w-3xl text-2xl leading-snug text-chalk/90 sm:text-3xl">{NUTRIENTS.how}</p>
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {NUTRIENTS.steps.map(([t, d], i) => (
              <li key={t} className="rounded-2xl bg-stage-2 p-6">
                <span className="display text-6xl font-black text-lime/40">{i + 1}</span>
                <p className="display text-3xl font-bold">{t}</p>
                <p className="mt-1 text-chalk/75">{d}</p>
              </li>
            ))}
          </ol>
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {NUTRIENTS.benefits.map((b) => <li key={b} className="border-t-2 border-lime pt-4 text-lg">{b}</li>)}
          </ul>
        </div>
      </section>
      <section className="px-4 pb-24 sm:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl border border-chalk/10 p-8 sm:p-12">
          <p className="display text-4xl font-black">Invite only</p>
          <p className="mt-2 max-w-xl text-chalk/75">{NUTRIENTS.invite}</p>
          <a className="btn btn-light mt-6" href={formOf('nutrients')} target="_blank" rel="noreferrer">Apply for an invite</a>
        </div>
      </section>
    </Feature>
  )
}

export function Impact() {
  return (
    <>
      <PageHeader
        title="Impact & brand"
        intro="5,000+ members across 45+ colleges, 120+ speaking showcases, 400+ business case outlines solved and 300+ students past their stage fear. Here's the room, and how to work with it."
      />
      <House />
      <Partners audience="brand" />
    </>
  )
}
