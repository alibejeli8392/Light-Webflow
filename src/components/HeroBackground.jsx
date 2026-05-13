const lightningPath =
  'M4.93971 13.2253L11.2396 3.00369C11.7685 2.14561 13.0909 2.52041 13.0909 3.52837V8.24996C13.0909 8.80224 13.5386 9.24996 14.0909 9.24996H17.209C17.9916 9.24996 18.4709 10.1084 18.0603 10.7746L11.7604 20.9962C11.2315 21.8543 9.90909 21.4795 9.90909 20.4715V15.75C9.90909 15.1977 9.46137 14.75 8.90909 14.75H5.79101C5.00838 14.75 4.52908 13.8915 4.93971 13.2253Z'

export default function HeroBackground() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 900"
      className="h-full w-full opacity-90 mix-blend-screen"
      preserveAspectRatio="xMidYMid slice"
      style={{ filter: 'blur(140px)' }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="warmGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF12DC" />
          <stop offset="100%" stopColor="#FFB912" />
        </linearGradient>
        <linearGradient id="coolGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9403FD" />
          <stop offset="100%" stopColor="#00ADFE" />
        </linearGradient>
      </defs>

      <g transform="translate(860 430) rotate(-110.64)">
        <path
          d={lightningPath}
          transform="translate(-260 -170) scale(30)"
          fill="url(#warmGradient)"
        />
        <path
          d={lightningPath}
          transform="translate(-115 -255) scale(35)"
          fill="url(#coolGradient)"
        />
        <path
          d={lightningPath}
          transform="translate(55 -185) scale(32)"
          fill="url(#warmGradient)"
        />
        <path
          d={lightningPath}
          transform="translate(-205 -15) scale(38)"
          fill="url(#coolGradient)"
        />
        <path
          d={lightningPath}
          transform="translate(-20 -60) scale(34)"
          fill="url(#warmGradient)"
        />
        <path
          d={lightningPath}
          transform="translate(140 -120) scale(29)"
          fill="url(#coolGradient)"
        />
      </g>
    </svg>
  )
}
