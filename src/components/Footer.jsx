import { LINKS } from '../data'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-chalk/10 px-4 pb-10 pt-20 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="display max-w-3xl text-5xl font-black sm:text-7xl">
          The stage is yours whenever you're ready.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn btn-light" href={LINKS.community} target="_blank" rel="noreferrer">Join the community</a>
          <a className="btn btn-ghost" href={LINKS.partnerChat} target="_blank" rel="noreferrer">Talk to the team</a>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-chalk/10 pt-6 text-sm text-ash sm:flex-row sm:items-center sm:justify-between">
          <p>InteractUp is a registered national NGO for young people in India.</p>
          <p>© {new Date().getFullYear()} InteractUp Community</p>
        </div>
      </div>
    </footer>
  )
}
