// Shared top of every tab: a pool of stage light behind a big title.
export default function PageHeader({ title, intro, children, image }) {
  return (
    <header className="relative isolate overflow-hidden px-4 pb-14 pt-40 sm:px-8 sm:pb-20 sm:pt-48">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{ background: 'radial-gradient(ellipse 60% 70% at 20% 0%, rgba(255,230,160,.16), transparent 70%)' }}
      />
      {image && (
        <img
          src={image}
          alt=""
          aria-hidden
          className="absolute right-0 top-0 -z-20 hidden h-full w-1/2 object-cover opacity-25 [mask-image:linear-gradient(to_left,#000_20%,transparent)] lg:block"
        />
      )}
      <div className="mx-auto max-w-7xl">
        <h1 className="display max-w-4xl text-[clamp(3.2rem,9vw,7.5rem)] font-black text-chalk">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-chalk/80 sm:text-xl">{intro}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </header>
  )
}
