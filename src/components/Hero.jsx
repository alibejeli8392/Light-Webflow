export default function Hero() {
  return (
    <section className="relative py-16 text-center md:py-24 lg:py-32">
      <div className="relative z-10 mx-auto max-w-4xl px-2">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-visible">
          <div
            className="bg-hero-warm absolute -top-32 right-[-80px] h-[420px] w-[420px] rounded-full mix-blend-screen md:right-[-40px]"
            aria-hidden
          />
          <div
            className="bg-hero-cool absolute bottom-[-80px] left-[-80px] h-[420px] w-[420px] rounded-full mix-blend-screen md:left-[-40px]"
            aria-hidden
          />
        </div>

        <h1 className="text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
          Awesome UI Dark Template
          <br className="hidden sm:inline" /> for Webflow Agency
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-600 md:text-lg">
          Ship polished marketing sites faster with a modular system built for
          agencies. Customize every section without leaving your design rhythm.
        </p>

        <div className="mt-10 flex justify-center">
          <a
            href="#"
            className="inline-flex items-center justify-center rounded-full bg-slate-900 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(15,23,42,0.25)] transition hover:bg-slate-800"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  )
}
