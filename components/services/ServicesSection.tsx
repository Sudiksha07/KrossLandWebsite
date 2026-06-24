import Image from "next/image";
import AnimateIn from "@/components/ui/AnimateIn";
import ServicesGrid from "./ServicesGrid";
import ServicesHero from "./ServicesHero";

type ServicesSectionProps = {
  embedded?: boolean;
};

export default function ServicesSection({ embedded = false }: ServicesSectionProps) {
  return (
    <div id="services" className="relative scroll-mt-24 overflow-hidden">
      <AnimateIn
        direction="none"
        duration={1000}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src="/images/map.png"
          alt=""
          fill
          className="object-contain object-center opacity-40 sm:opacity-50"
          sizes="100vw"
          priority={!embedded}
        />
        <div
          className={`absolute inset-0 ${
            embedded ? "bg-white/70" : "bg-white/75"
          }`}
        />
      </AnimateIn>

      <div className="relative z-10">
        <ServicesHero embedded={embedded} />
        <ServicesGrid />
      </div>
    </div>
  );
}
