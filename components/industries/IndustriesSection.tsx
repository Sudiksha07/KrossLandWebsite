import Image from "next/image";
import AnimateIn from "@/components/ui/AnimateIn";
import SectionHeading from "@/components/ui/SectionHeading";
import FeaturedIndustry from "./FeaturedIndustry";
import IndustryListItem from "./IndustryListItem";
import { industries } from "./industries-data";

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

        <div className="mt-10 sm:mt-12 lg:grid lg:grid-cols-2">
          {industries.map((industry, index) => (
            <IndustryListItem
              key={industry.title}
              industry={industry}
              index={index}
            />
          ))}
        </div>

        <FeaturedIndustry />
      </div>
    </section>
  );
}
