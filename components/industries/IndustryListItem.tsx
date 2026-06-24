import AnimateIn from "@/components/ui/AnimateIn";
import type { Industry } from "./industries-data";

type IndustryListItemProps = {
  industry: Industry;
  index: number;
};

export default function IndustryListItem({
  industry,
  index,
}: IndustryListItemProps) {
  const Icon = industry.icon;
  const isLeftColumn = index % 2 === 0;
  const isLastRow = index >= 6;

  return (
    <AnimateIn delay={index * 60} duration={600}>
      <div
        className={`group flex gap-4 py-6 sm:gap-5 sm:py-7 ${
          index < 7 ? "border-b border-border-card" : ""
        } ${isLeftColumn ? "lg:border-r lg:pr-10" : "lg:pl-10"} ${
          isLastRow ? "lg:border-b-0" : ""
        }`}
      >
        <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-krossland-blue/[0.08] text-krossland-blue ring-1 ring-krossland-blue/10 transition-colors duration-300 group-hover:bg-krossland-blue/[0.12] group-hover:text-krossland-orange sm:h-12 sm:w-12">
          <Icon className="h-5 w-5 sm:h-[22px] sm:w-[22px]" strokeWidth={1.75} aria-hidden="true" />
        </span>

        <div className="min-w-0 flex-1">
          <h3 className="text-base font-bold text-krossland-navy transition-colors duration-300 group-hover:text-krossland-blue sm:text-lg">
            {industry.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
            {industry.description}
          </p>
        </div>
      </div>
    </AnimateIn>
  );
}
