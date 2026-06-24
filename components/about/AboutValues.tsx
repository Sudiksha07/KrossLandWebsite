import AnimateIn from "@/components/ui/AnimateIn";
import type { AboutValue } from "./about-data";
import { aboutValues } from "./about-data";

function AboutValueMobileCard({ value }: { value: AboutValue }) {
  const Icon = value.icon;

  return (
    <article
      className={`flex gap-4 rounded-2xl border bg-gradient-to-br p-4 shadow-[0_10px_28px_-8px_rgba(10,27,77,0.1)] ${value.cardGradient} ${value.borderColor}`}
    >
      <span
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${value.iconBg} ${value.iconColor}`}
      >
        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
      </span>

      <div className="min-w-0 flex-1 text-left">
        <h3 className="text-base font-bold leading-snug text-krossland-navy">
          {value.title}
        </h3>
        <span
          className={`mt-2 block h-0.5 w-8 rounded-full ${value.accentLine}`}
          aria-hidden="true"
        />
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          {value.description}
        </p>
      </div>
    </article>
  );
}

export default function AboutValues() {
  return (
    <div className="mt-8 sm:mt-12 lg:mt-14">
      <div className="space-y-3 lg:hidden">
        {aboutValues.map((value, index) => (
          <AnimateIn key={value.title} delay={index * 80}>
            <AboutValueMobileCard value={value} />
          </AnimateIn>
        ))}
      </div>

      <div className="hidden border-t border-border-card lg:grid lg:grid-cols-3">
        {aboutValues.map((value, index) => {
          const Icon = value.icon;

          return (
            <AnimateIn key={value.title} delay={index * 80}>
              <div
                className={`py-8 ${
                  index < aboutValues.length - 1 ? "border-r border-border-card" : ""
                } ${index > 0 ? "px-8" : "pr-8"} ${
                  index === aboutValues.length - 1 ? "pl-8" : ""
                }`}
              >
                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-full ${value.iconBg} ${value.iconColor} ring-1 ring-black/5`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-krossland-navy">{value.title}</h3>
                <span
                  className={`mt-2 block h-0.5 w-8 rounded-full ${value.accentLine}`}
                  aria-hidden="true"
                />
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {value.description}
                </p>
              </div>
            </AnimateIn>
          );
        })}
      </div>
    </div>
  );
}
