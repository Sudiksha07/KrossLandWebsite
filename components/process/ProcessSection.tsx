import Image from "next/image";
import AnimateIn from "@/components/ui/AnimateIn";
import SectionHeading from "@/components/ui/SectionHeading";
import ProcessWaves from "./ProcessWaves";
import { processSteps } from "./process-data";

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="relative scroll-mt-[var(--header-offset)] overflow-hidden bg-white pb-10 pt-6 sm:pb-12 sm:pt-10 lg:pb-14 lg:pt-8"
    >
      <AnimateIn
        direction="none"
        duration={1000}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src="/images/map.png"
          alt=""
          fill
          className="object-contain object-center opacity-30 sm:opacity-35"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-white/80" />
      </AnimateIn>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="sm:hidden">
          <SectionHeading
            layout="left"
            eyebrow="Our Process"
            title={
              <>
                Ship Globally in{" "}
                <span className="text-krossland-blue">4 Simple Steps</span>
              </>
            }
            description="Transparent, stress-free shipping experience from first inquiry to safe delivery."
          />
        </div>

        <div className="hidden sm:block">
          <SectionHeading
            layout="split"
            eyebrow="Our Process"
            title={
              <>
                Ship Globally in{" "}
                <span className="text-krossland-blue">4 Simple Steps</span>
              </>
            }
            description="Transparent, stress-free shipping experience from first inquiry to safe delivery."
          />
        </div>

        <div className="relative mt-5 sm:hidden">
          <div
            className="absolute bottom-6 left-[18px] top-[2.375rem] w-0 border-l-2 border-dashed border-krossland-blue/35"
            aria-hidden="true"
          />

          <div className="space-y-4">
            {processSteps.map((item, index) => {
              const Icon = item.icon;

              return (
                <AnimateIn key={item.title} delay={120 + index * 90}>
                  <div className="relative flex items-start gap-3">
                    <div className="relative z-10 mt-5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-krossland-blue text-sm font-bold text-white shadow-sm ring-4 ring-white">
                      {item.step}
                    </div>

                    <article className="flex min-w-0 flex-1 gap-3 rounded-2xl border border-border-card bg-white/95 p-4 text-left shadow-[0_10px_28px_-6px_rgba(10,27,77,0.18)]">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.iconBg} ${item.iconColor}`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      </span>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-base font-bold text-krossland-navy">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  </div>
                </AnimateIn>
              );
            })}
          </div>
        </div>

        <div className="relative mt-2 hidden sm:mt-6 lg:mt-8 lg:block">
          <div
            className="absolute left-[10%] right-[10%] top-5 h-0.5 bg-krossland-blue"
            aria-hidden="true"
          />

          <div className="grid grid-cols-4 gap-6">
            {processSteps.map((item, index) => {
              const Icon = item.icon;
              const isFirst = item.step === 1;

              return (
                <AnimateIn key={item.title} delay={120 + index * 90}>
                  <div className="flex flex-col items-center">
                    <div
                      className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold shadow-sm ${
                        isFirst
                          ? "bg-krossland-blue text-white"
                          : "border-2 border-krossland-blue bg-white text-krossland-blue"
                      }`}
                    >
                      {item.step}
                    </div>

                    <div
                      className="my-4 flex flex-col items-center gap-[5px]"
                      aria-hidden="true"
                    >
                      {Array.from({ length: 6 }).map((_, dotIndex) => (
                        <span
                          key={dotIndex}
                          className="block h-[3px] w-[3px] rounded-full bg-krossland-blue/50"
                        />
                      ))}
                    </div>

                    <article className="flex h-full w-full flex-col rounded-2xl border border-border-card bg-white/95 p-6 text-left shadow-[0_10px_28px_-6px_rgba(10,27,77,0.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_-6px_rgba(10,27,77,0.22)]">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${item.iconBg} ${item.iconColor}`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      </span>

                      <h3 className="mt-4 text-lg font-bold text-krossland-navy">
                        {item.title}
                      </h3>

                      <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                        {item.description}
                      </p>

                      <span
                        className="mt-5 block h-0.5 w-8 rounded-full bg-krossland-orange"
                        aria-hidden="true"
                      />
                    </article>
                  </div>
                </AnimateIn>
              );
            })}
          </div>
        </div>

        <div className="relative mt-2 hidden sm:mt-6 sm:block lg:hidden">
          <div className="grid grid-cols-2 gap-8">
            {processSteps.map((item, index) => {
              const Icon = item.icon;
              const isFirst = item.step === 1;

              return (
                <AnimateIn key={`tablet-${item.title}`} delay={120 + index * 90}>
                  <div className="flex flex-col items-center">
                    <div
                      className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold shadow-sm ${
                        isFirst
                          ? "bg-krossland-blue text-white"
                          : "border-2 border-krossland-blue bg-white text-krossland-blue"
                      }`}
                    >
                      {item.step}
                    </div>

                    <div
                      className="my-4 flex flex-col items-center gap-[5px]"
                      aria-hidden="true"
                    >
                      {Array.from({ length: 6 }).map((_, dotIndex) => (
                        <span
                          key={dotIndex}
                          className="block h-[3px] w-[3px] rounded-full bg-krossland-blue/50"
                        />
                      ))}
                    </div>

                    <article className="flex h-full w-full flex-col rounded-2xl border border-border-card bg-white/95 p-6 text-left shadow-[0_10px_28px_-6px_rgba(10,27,77,0.18)]">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${item.iconBg} ${item.iconColor}`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      </span>

                      <h3 className="mt-4 text-lg font-bold text-krossland-navy">
                        {item.title}
                      </h3>

                      <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                        {item.description}
                      </p>

                      <span
                        className="mt-5 block h-0.5 w-8 rounded-full bg-krossland-orange"
                        aria-hidden="true"
                      />
                    </article>
                  </div>
                </AnimateIn>
              );
            })}
          </div>
        </div>
      </div>

      <ProcessWaves />
    </section>
  );
}
