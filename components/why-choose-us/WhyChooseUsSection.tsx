import Image from "next/image";
import AnimateIn from "@/components/ui/AnimateIn";
import SectionHeading from "@/components/ui/SectionHeading";
import AdvantageCard from "./AdvantageCard";
import AdvantageStack from "./AdvantageStack";
import { advantages } from "./why-choose-data";

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="relative scroll-mt-[var(--header-offset)] overflow-hidden bg-bg-primary pb-8 pt-6 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16"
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
          className="object-contain object-center opacity-25 sm:opacity-30"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-bg-primary/88" />
      </AnimateIn>

      <AnimateIn
        direction="none"
        duration={1000}
        delay={100}
        className="pointer-events-none absolute -right-8 top-6 z-[1] hidden w-[min(42%,320px)] sm:block lg:-right-4 lg:top-4 lg:w-[min(38%,380px)]"
      >
        <Image
          src="/images/air-frieght.png"
          alt=""
          width={1536}
          height={1024}
          className="h-auto w-full object-contain opacity-90"
          sizes="(max-width: 1024px) 320px, 380px"
        />
        <div
          className="absolute inset-0 bg-gradient-to-l from-bg-primary via-bg-primary/40 to-transparent"
          aria-hidden="true"
        />
      </AnimateIn>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          layout="center"
          className="max-sm:[&_h2]:mt-3 max-sm:[&_p]:mt-3"
          eyebrow="Why Choose Us"
          title={
            <>
              The <span className="text-krossland-blue">KrossLand</span> Advantage
            </>
          }
          description="Every feature is built around one goal — your cargo, safe and on time, every single time."
        />

        <AdvantageStack />

        <div className="mt-10 hidden grid-cols-1 gap-4 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-5 lg:mt-14 lg:gap-6">
          {advantages.map((advantage, index) => (
            <AdvantageCard key={advantage.title} advantage={advantage} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
