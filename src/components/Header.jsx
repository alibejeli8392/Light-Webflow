function NavPill() {
  const items = [
    { label: "Home", active: true },
    { label: "About", active: false },
    { label: "How it Works", active: false },
    { label: "Services", active: false },
  ];

  return (
    <nav
      aria-label="Primary"
      className="flex h-[68px] w-[499px] flex-nowrap items-center justify-between rounded-[20px] bg-white px-10 shadow-[0_10px_40px_rgba(0,0,0,0.06)]"
    >
      {items.map(({ label, active }) => (
        <a
          key={label}
          href="#"
          className={
            active
              ? "flex items-center px-4 py-2 text-sm font-semibold text-slate-900"
              : "flex items-center px-4 py-2 text-sm font-normal text-slate-500 transition-colors hover:text-slate-900"
          }
        >
          {label}
        </a>
      ))}
    </nav>
  );
}

export default function Header() {
  return (
    <header className="flex min-h-[72px] w-full flex-col items-center gap-5 py-6 md:flex-row md:items-center md:justify-between md:gap-8">
      <div className="flex items-center justify-center md:justify-start">
        <a href="#" className="flex items-center gap-3 text-slate-900">
          <span
            className="flex size-[38px] shrink-0 items-center justify-center rounded-[12px] bg-[#000000]"
            aria-hidden
          >
            <svg
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              className="h-[25px] w-[25px]"
            >
              <path
                d="M4.93971 13.2253L11.2396 3.00369C11.7685 2.14561 13.0909 2.52041 13.0909 3.52837V8.24996C13.0909 8.80224 13.5386 9.24996 14.0909 9.24996H17.209C17.9916 9.24996 18.4709 10.1084 18.0603 10.7746L11.7604 20.9962C11.2315 21.8543 9.90909 21.4795 9.90909 20.4715V15.75C9.90909 15.1977 9.46137 14.75 8.90909 14.75H5.79101C5.00838 14.75 4.52908 13.8915 4.93971 13.2253Z"
                fill="#FFFFFF"
              />
            </svg>
          </span>
          <span className="whitespace-nowrap font-bold text-[26px] leading-[37px] tracking-[-0.02em]">
            FasterUI
          </span>
        </a>
      </div>

      <div className="flex items-center justify-center">
        <NavPill />
      </div>

      <div className="flex items-center justify-center gap-4 md:justify-end md:gap-5">
        <a
          href="#"
          className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
        >
          Sign In
        </a>
        <a
          href="#"
          className="inline-flex h-[48px] w-[132px] items-center justify-center rounded-[10px] bg-[#4E47FF] text-sm font-semibold text-white transition hover:opacity-90"
        >
          Sign Up
        </a>
      </div>
    </header>
  );
}
