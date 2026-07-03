import Image from "next/image";
import AnimateIn from "@/components/ui/AnimateIn";
import SectionHeading from "@/components/ui/SectionHeading";
import { contactPhoneTel } from "@/components/contact/contact-data";
import FeaturedIndustry from "./FeaturedIndustry";
import IndustryListItem from "./IndustryListItem";
import { industries, industriesCta } from "./industries-data";

export default function IndustriesSection() {
  return (
    <section
      id="industries"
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
          className="object-contain object-center opacity-20 sm:opacity-25"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-bg-primary/85" />
      </AnimateIn>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          layout="center"
          eyebrow="Industries We Serve"
          title={
            <>
              Tailored Logistics for{" "}
              <span className="text-krossland-blue">Every Industry</span>
            </>
          }
          description="Specialized freight solutions designed for the unique needs of your sector — from heavy manufacturing to fast-moving consumer goods."
        />

        <div className="mt-10 divide-y divide-border-card sm:mt-12 lg:grid lg:grid-cols-2 lg:items-stretch lg:divide-y-0 lg:[&>*:nth-child(odd)]:border-r lg:[&>*:not(:nth-last-child(-n+2))]:border-b lg:[&>*]:border-border-card">
          {industries.map((industry, index) => (
            <IndustryListItem
              key={industry.title}
              industry={industry}
              index={index}
            />
          ))}
        </div>

        <AnimateIn delay={200}>
          <div className="mt-8 rounded-2xl border border-border-card bg-bg-card px-5 py-8 text-center shadow-card sm:mt-10 sm:px-8 sm:py-10">
            <h3 className="text-xl font-bold text-krossland-navy sm:text-2xl">
              {industriesCta.title}
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-[15px]">
              {industriesCta.description}
            </p>
            <a
              href={contactPhoneTel}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-krossland-orange px-5 py-3 text-sm font-semibold text-white shadow-card transition-colors hover:bg-orange-hover sm:px-6 sm:py-2.5"
            >
              {industriesCta.buttonLabel}
            </a>
          </div>
        </AnimateIn>

        <FeaturedIndustry />
      </div>
    </section>
  );
}
