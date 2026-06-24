import { Check } from "lucide-react";
import Image from "next/image";
import AnimateIn from "@/components/ui/AnimateIn";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  aboutHighlights,
  aboutPillars,
  aboutStory,
} from "./about-data";
import AboutValues from "./AboutValues";

function ImageEdgeBlur() {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-[30%] backdrop-blur-[8px] lg:block"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, rgba(0,0,0,0.75) 0%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, rgba(0,0,0,0.75) 0%, transparent 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[35%] backdrop-blur-[10px] lg:hidden"
        style={{
          WebkitMaskImage:
            "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)",
          maskImage:
            "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-white via-transparent to-transparent lg:bg-gradient-to-r lg:from-white/90 lg:via-white/20 lg:to-transparent"
        aria-hidden="true"
      />
    </>
  );
}

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-[var(--header-offset)] overflow-hidden bg-white pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16"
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
          className="object-contain object-center opacity-15 sm:opacity-20"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-white/88" />
      </AnimateIn>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          layout="left"
          className="max-w-3xl"
          eyebrow={aboutStory.eyebrow}
          title={
            <>
              {aboutStory.heading}{" "}
              <span className="text-krossland-blue">{aboutStory.headingAccent}</span>
            </>
          }
          description={aboutStory.intro}
        />

        <div className="mt-10 lg:mt-12 lg:grid lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-12 xl:gap-16">
          <AnimateIn delay={120} className="relative order-2 lg:order-1">
            <div className="relative min-h-[220px] overflow-hidden sm:min-h-[280px] lg:min-h-[380px]">
              <Image
                src={aboutStory.image.src}
                alt={aboutStory.image.alt}
                width={aboutStory.image.width}
                height={aboutStory.image.height}
                className="h-full w-full object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <ImageEdgeBlur />
            </div>
          </AnimateIn>

          <div className="order-1 lg:order-2">
            <AnimateIn delay={180}>
              <div className="space-y-4 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                {aboutStory.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </AnimateIn>

            <AnimateIn delay={260}>
              <ul className="mt-7 space-y-3 border-t border-border-card pt-7">
                {aboutHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-krossland-blue/10 text-krossland-blue">
                      <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium text-krossland-navy sm:text-[15px]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </AnimateIn>
          </div>
        </div>

        <AboutValues />

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 lg:mt-14 lg:grid-cols-2 lg:gap-8">
          {aboutPillars.map((pillar, index) => {
            const Icon = pillar.icon;

            return (
              <AnimateIn key={pillar.label} delay={120 + index * 100}>
                <div className="border-l-[3px] border-krossland-orange bg-krossland-blue/[0.03] px-5 py-6 sm:px-7 sm:py-7">
                  <div className="flex items-center gap-2.5">
                    <Icon
                      className="h-4 w-4 text-krossland-blue"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-krossland-blue">
                      {pillar.label}
                    </p>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-krossland-navy sm:text-[15px]">
                    {pillar.text}
                  </p>
                </div>
              </AnimateIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
