const stats = [
  {
    label: "Countries Served",
    value: "150+",
    icon: (
      <svg className="h-5 w-5 sm:h-6 sm:w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    label: "Shipments / Year",
    value: "12K+",
    icon: (
      <svg className="h-5 w-5 sm:h-6 sm:w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <path d="M3.3 7l8.7 5 8.7-5M12 22V12" />
      </svg>
    ),
  },
  {
    label: "On-time Delivery",
    value: "98.5%",
    icon: (
      <svg className="h-5 w-5 sm:h-6 sm:w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    label: "Years Experience",
    value: "10+",
    icon: (
      <svg className="h-5 w-5 sm:h-6 sm:w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

export default function HeroStats() {
  return (
    <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 divide-x divide-y divide-border-card overflow-hidden rounded-2xl border border-border-card bg-bg-card shadow-card sm:grid-cols-4 sm:divide-y-0">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-2.5 p-3.5 sm:justify-center sm:gap-3 sm:p-6 sm:px-3"
          >
            <div className="shrink-0 text-krossland-blue">{stat.icon}</div>
            <div className="min-w-0">
              <p className="text-base font-bold text-krossland-navy sm:text-2xl">
                {stat.value}
              </p>
              <p className="text-[10px] leading-snug text-text-light sm:text-sm">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
