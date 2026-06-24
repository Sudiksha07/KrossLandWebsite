import Image from "next/image";
import AnimateIn from "@/components/ui/AnimateIn";
import ProcessCard from "./ProcessCard";
import { sharedIndustries, type ServiceDetailData } from "./service-detail-data";

type ServiceDetailContentProps = {
  data: ServiceDetailData;
};

export default function ServiceDetailContent({ data }: ServiceDetailContentProps) {
  const BadgeIcon = data.badgeIcon;

  return (
    <div className="min-w-0 pt-4 sm:pt-5 lg:pt-6">
      <div className="lg:grid lg:grid-cols-[minmax(0,40%)_minmax(0,60%)] lg:items-start lg:gap-6 xl:gap-8">
        <div>
          <AnimateIn delay={0}>
            <div className="inline-flex items-center gap-2 rounded-full border border-krossland-blue/25 bg-krossland-blue/5 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-krossland-blue">
              <BadgeIcon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              {data.badgeLabel}
            </div>
          </AnimateIn>

          <AnimateIn delay={80}>
            <h1 className="mt-4 text-[1.85rem] font-extrabold leading-[1.12] tracking-tight text-krossland-navy sm:text-4xl lg:text-[2.4rem]">
              {data.title}{" "}
              <span className="text-krossland-blue">{data.titleHighlight}</span>
            </h1>
          </AnimateIn>

          <AnimateIn delay={140}>
            <p className="mt-4 text-sm leading-relaxed text-text-secondary lg:text-[15px]">
              {data.description}
            </p>
          </AnimateIn>

          <ul className="mt-8 grid grid-cols-1 divide-y divide-border-card sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {data.features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <AnimateIn key={feature.title} delay={200 + index * 70}>
                  <li className="flex flex-col items-center px-3 py-5 text-center sm:px-4 sm:py-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-krossland-blue/10 text-krossland-blue">
                      <Icon
                        className="h-6 w-6"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </span>
                    <h3 className="mt-3 text-sm font-bold text-krossland-navy">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                      {feature.description}
                    </p>
                  </li>
                </AnimateIn>
              );
            })}
          </ul>
        </div>

        <AnimateIn
          delay={260}
          duration={900}
          direction="right"
          className="relative mt-8 min-w-0 lg:mt-0"
        >
          <div className="relative mb-24 sm:mb-28 lg:mb-32">
            <Image
              src={data.image.src}
              alt={data.image.alt}
              width={data.image.width}
              height={data.image.height}
              className="h-auto w-full object-contain lg:origin-right lg:scale-105"
              sizes="(max-width: 1024px) 100vw, 58vw"
              priority
            />

            <div className="absolute bottom-0 left-8 z-10 w-full max-w-[min(100%,30rem)] translate-y-[80%]">
              <ProcessCard>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                  <div className="min-w-0 sm:max-w-[13rem]">
                    <h2 className="text-base font-bold leading-snug transition-colors duration-300 group-hover:text-krossland-orange sm:text-lg">
                      {data.processCard.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-[13px]">
                      {data.processCard.subtitle}
                    </p>
                    <p className="mt-2 text-[11px] leading-relaxed text-white/60 sm:text-xs">
                      {data.processCard.description}
                    </p>
                  </div>

                  <ol className="process-card-steps flex flex-col gap-3 sm:min-w-[9.5rem]">
                    {data.processSteps.map((item) => {
                      const Icon = item.icon;

                      return (
                        <li key={item.step} className="flex items-center gap-2.5">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10">
                            <Icon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[9px] font-semibold uppercase tracking-wider text-white/45">
                              {item.step}
                            </p>
                            <p className="text-xs font-semibold">{item.title}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </ProcessCard>
            </div>
          </div>
        </AnimateIn>
      </div>

      <AnimateIn delay={0} duration={450} eager className="mt-10 lg:mt-12">
        <div className="rounded-xl border border-border-card bg-white/95 px-4 py-5 shadow-card sm:px-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-lg font-bold text-krossland-navy">
              Industries We Serve
            </h2>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-4 sm:grid-cols-6 sm:gap-5">
            {sharedIndustries.map((industry) => {
              const Icon = industry.icon;

              return (
                <div
                  key={industry.label}
                  className="flex flex-col items-center gap-2 text-center"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-krossland-blue/8 text-krossland-blue">
                    <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="text-[10px] font-semibold leading-tight text-krossland-navy sm:text-xs">
                    {industry.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </AnimateIn>
    </div>
  );
}
