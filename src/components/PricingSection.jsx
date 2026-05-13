const avatarColors = [
  'bg-blue-500',
  'bg-orange-500',
  'bg-purple-500',
  'bg-pink-500',
  'bg-teal-500',
]

const features = [
  'Unlimited requests',
  'Unlimited revisions',
  'Unlimited brands',
  'Fast turnaround',
  'Webflow development',
  'Priority support',
]

function CheckCircleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5 shrink-0 text-emerald-600"
      aria-hidden
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M8.5 12.25L10.9 14.65L15.8 9.75"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function PricingSection() {
  return (
    <section className="relative py-16 md:py-24">
      <div className="pointer-events-none absolute bottom-0 left-0 -z-10">
        <svg
          className="h-[200px] w-[300px] md:h-[240px] md:w-[360px]"
          viewBox="0 0 300 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <path
            d="M0 92C34 64 75 46 111 56C145 65 165 103 197 111C229 119 258 98 300 72V200H0V92Z"
            fill="#C7D2FE"
            opacity="0.55"
          />
          <path
            d="M0 116C42 95 72 103 112 120C153 137 196 161 236 151C258 146 278 135 300 123V200H0V116Z"
            fill="#E0E7FF"
            opacity="0.9"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1216px] px-4 md:px-8">
        <div className="absolute left-1/2 top-0 z-20 flex -translate-x-1/2 -translate-y-1/2 items-center gap-4 rounded-full bg-white px-6 py-4 shadow-[0_24px_60px_rgba(15,23,42,0.14)]">
          <div className="flex items-center">
            {avatarColors.map((color, index) => (
              <span
                key={color}
                className={`${
                  index === 0 ? '' : '-ml-3'
                } flex h-10 w-10 items-center justify-center rounded-full border-2 border-white ${color}`}
                aria-hidden
              />
            ))}
          </div>

          <div className="min-w-0">
            <p className="text-sm leading-5 text-slate-600">
              <span className="font-semibold text-slate-900">5.0</span> Based On{' '}
              <span className="font-semibold text-slate-900">145</span> Reviews
            </p>
            <div className="mt-1 text-sm tracking-[0.24em] text-yellow-400">★★★★★</div>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-1 items-end gap-12 pt-16 lg:grid-cols-2 lg:gap-16 lg:pt-20">
          <div>
            <h2 className="mb-4 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
              Pricing
            </h2>
            <p className="mb-8 text-base leading-8 text-slate-600">
              Take a look at some of our recent projects to see how we&apos;ve
              helped businesses like yours succeed online.
            </p>

            <div className="rounded-[20px] bg-white p-8 shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
              <h3 className="mb-6 text-2xl font-bold leading-tight text-slate-900 md:text-3xl">
                Let&apos;s Schedule
                <br />
                a Meeting
              </h3>
              <button
                type="button"
                className="w-full rounded-full bg-[#4E47FF] px-6 py-4 text-base font-semibold text-white transition hover:bg-[#3D36CC]"
              >
                Schedule Meeting
              </button>
            </div>
          </div>

          <div className="rounded-[20px] bg-white p-8 shadow-[0_24px_60px_rgba(15,23,42,0.08)] md:p-10">
            <div>
              <h3 className="mb-4 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                Unlimited Services
              </h3>
              <p className="mb-8 max-w-[34rem] text-base leading-8 text-slate-600">
                Take a look at some of our recent projects to see how we&apos;ve
                helped businesses like yours succeed online.
              </p>

              <div className="mb-8 grid grid-cols-2 gap-4">
                {features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2.5">
                    <CheckCircleIcon />
                    <span className="text-sm font-medium text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-baseline justify-between gap-6">
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold tracking-tight text-slate-900 md:text-6xl">
                  $3,250
                </span>
                <span className="text-xl text-slate-500">/mo</span>
              </div>

              <a
                href="#"
                aria-label="View pricing details"
                className="text-2xl leading-none text-slate-900 transition hover:text-[#4E47FF]"
              >
                &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
