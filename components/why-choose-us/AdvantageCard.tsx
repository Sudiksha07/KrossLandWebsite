import AnimateIn from "@/components/ui/AnimateIn";
import type { Advantage } from "./why-choose-data";

type AdvantageCardProps = {
  advantage: Advantage;
  index: number;
  stacked?: boolean;
  className?: string;
};

export default function AdvantageCard({
  advantage,
  index,
  stacked = false,
  className = "",
}: AdvantageCardProps) {
  const Icon = advantage.icon;

  const card = (
    <article
      className={`flex h-full gap-4 rounded-2xl border bg-gradient-to-br p-4 sm:gap-5 sm:p-6 ${advantage.cardGradient} ${advantage.borderColor} ${
        stacked
          ? "shadow-[0_12px_32px_-8px_rgba(10,27,77,0.16)]"
          : "shadow-[0_10px_28px_-8px_rgba(10,27,77,0.12)]"
      } ${className}`}
    >
      <div className="relative shrink-0">
        <span
          className={`relative flex h-14 w-14 flex-col items-center justify-center rounded-xl sm:h-16 sm:w-16 ${advantage.iconBg} ${advantage.iconColor}`}
        >
          <Icon
            className={`${advantage.badge ? "h-5 w-5" : "h-6 w-6 sm:h-7 sm:w-7"}`}
            strokeWidth={1.5}
            aria-hidden="true"
          />
          {advantage.badge ? (
            <span className="mt-0.5 text-[9px] font-extrabold leading-none sm:text-[10px]">
              {advantage.badge}
            </span>
          ) : null}
        </span>
        {!stacked ? (
          <span
            className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-krossland-orange ring-2 ring-white"
            aria-hidden="true"
          />
        ) : null}
      </div>

      <div className="min-w-0 flex-1 text-left">
        <h3 className="text-base font-bold leading-snug text-krossland-navy sm:text-lg">
          {advantage.title}
        </h3>
        <span
          className={`mt-2 block h-0.5 w-8 rounded-full ${advantage.accentLine}`}
          aria-hidden="true"
        />
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">
          {advantage.description}
        </p>
      </div>
    </article>
  );

  if (stacked) {
    return card;
  }

  return (
    <AnimateIn delay={index * 90} duration={650}>
      {card}
    </AnimateIn>
  );
}
