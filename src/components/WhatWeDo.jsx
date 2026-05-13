function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-7 w-7 text-slate-900"
      aria-hidden
    >
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 2.75V5.25M12 18.75V21.25M21.25 12H18.75M5.25 12H2.75M18.54 5.46L16.77 7.23M7.23 16.77L5.46 18.54M18.54 18.54L16.77 16.77M7.23 7.23L5.46 5.46"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-7 w-7 text-slate-900"
      aria-hidden
    >
      <path
        d="M12 3.5L14.67 8.91L20.64 9.78L16.32 13.99L17.34 19.93L12 17.12L6.66 19.93L7.68 13.99L3.36 9.78L9.33 8.91L12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MonitorIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-7 w-7 text-slate-900"
      aria-hidden
    >
      <rect
        x="3.5"
        y="4.5"
        width="17"
        height="11.5"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M9 19.5H15M12 16.5V19.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

function ShoppingBagIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-7 w-7 text-slate-900"
      aria-hidden
    >
      <path
        d="M5.75 8.5H18.25L17.38 18.96C17.29 20.04 16.38 20.87 15.29 20.87H8.71C7.62 20.87 6.71 20.04 6.62 18.96L5.75 8.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9 9V7.75C9 6.09 10.34 4.75 12 4.75C13.66 4.75 15 6.09 15 7.75V9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

function WebflowMark({ large = false }) {
  return (
    <span
      className={
        large
          ? 'text-7xl font-black uppercase leading-none tracking-[-0.06em] text-white sm:text-8xl'
          : 'text-3xl font-black uppercase leading-none tracking-[-0.06em] text-[#4E47FF]'
      }
      aria-hidden
    >
      W
    </span>
  )
}

function ServiceCard({ icon, title, description, className = '' }) {
  return (
    <article
      className={`flex h-[252px] flex-col rounded-[20px] bg-white p-8 shadow-[0_16px_40px_rgba(15,23,42,0.06)] ${className}`}
    >
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100">
        {icon}
      </div>
      <h3 className="mb-3 text-xl font-semibold text-slate-900">{title}</h3>
      <p className="text-sm leading-7 text-slate-600">{description}</p>
    </article>
  )
}

export default function WhatWeDo() {
  return (
    <section className="w-full py-16 md:py-24" aria-labelledby="what-we-do-title">
      <div className="mx-auto max-w-[1216px] px-4 md:px-8">
        <div className="mb-12 md:mb-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-[#4E47FF]">
            Services
          </p>
          <h2
            id="what-we-do-title"
            className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl"
          >
            What We do
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 lg:[grid-template-rows:repeat(2,252px)]">

          {/* div1 — Row 1, Col 1 */}
          <ServiceCard
            icon={<SunIcon />}
            title="Web Design"
            description="From concept to launch, we create polished websites that reflect your brand and turn visitors into customers."
            className="lg:col-start-1 lg:row-start-1"
          />

          {/* div2 — Row 1, Col 2 */}
          <ServiceCard
            icon={<StarIcon />}
            title="UI/UX Design"
            description="We shape intuitive user journeys, clear interfaces, and delightful interactions that keep every experience effortless."
            className="lg:col-start-2 lg:row-start-1"
          />

          {/* div3 — Row 1, Col 3 */}
          <ServiceCard
            icon={<MonitorIcon />}
            title="Responsive Design"
            description="Every layout is optimized for mobile, tablet, and desktop so your site looks sharp and works beautifully everywhere."
            className="lg:col-start-3 lg:row-start-1"
          />

          {/* div4 — Row 1–2, Col 4 (row-span-2) */}
          <ServiceCard
            icon={<ShoppingBagIcon />}
            title="E-commerce Solutions"
            description="Launch conversion-focused storefronts with streamlined product flows, secure checkout experiences, and flexible merchandising."
            className="lg:col-start-4 lg:row-start-1 lg:row-span-2 lg:h-full"
          />

          {/* div6 — Row 2, Col 1–2 (col-span-2) */}
          <article className="flex h-[252px] flex-col justify-between rounded-[20px] bg-white p-8 shadow-[0_16px_40px_rgba(15,23,42,0.06)] lg:col-start-1 lg:col-span-2 lg:row-start-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF2FF]">
              <WebflowMark />
            </div>
            <div>
              <h3 className="mb-3 text-xl font-semibold text-slate-900">Webflow</h3>
              <p className="text-sm leading-7 text-slate-600">
                We build scalable Webflow sites with clean structure, reusable components, and an editor-friendly CMS setup.
              </p>
            </div>
          </article>

          {/* div5 — Row 2, Col 3 */}
          <article className="flex h-[252px] items-center justify-center rounded-[20px] bg-[#4E47FF] p-8 shadow-[0_20px_50px_rgba(78,71,255,0.35)] lg:col-start-3 lg:row-start-2">
            <div className="flex flex-col items-center justify-center text-center">
              <WebflowMark large />
            </div>
          </article>

        </div>
      </div>
    </section>
  )
}
