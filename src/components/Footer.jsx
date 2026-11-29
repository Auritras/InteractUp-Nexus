import { LINKS } from '../data'
import { LOGO, TABS } from '../content'
import { href } from '../router'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-chalk/10 px-4 pb-10 pt-20 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="display max-w-3xl text-5xl font-black sm:text-7xl">
          The stage is yours whenever you're ready.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn btn-light" href={LINKS.community} target="_blank" rel="noreferrer">Join the community</a>
          <a className="btn btn-ghost" href={LINKS.partnerChat} target="_blank" rel="noreferrer">Talk to the team</a>
        </div>

        <div className="mt-20 grid gap-10 border-t border-chalk/10 pt-10 md:grid-cols-[1fr_2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <img src={LOGO} alt="" width="34" height="34" className="rounded-lg bg-chalk" />
              <span className="display text-2xl font-black">InteractUp</span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-ash">
              A registered national NGO and community of student builders and creative minds, learning, networking and growing together.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-3">
              {TABS.map((t) => (
                <li key={t.id}><a className="text-chalk/75 hover:text-lime" href={href(t.id)}>{t.label}</a></li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-10 text-sm text-ash">© {new Date().getFullYear()} InteractUp Community. Made for students and builders.</p>
      </div>
    </footer>
  )
}
