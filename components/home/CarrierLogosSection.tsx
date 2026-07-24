import Image from "next/image";
import AnimateIn from "@/components/ui/AnimateIn";
import { carrierLogos, type CarrierLogo } from "./carrier-logos-data";

function CarrierLogo({ name, src, width, height, wide = false }: CarrierLogo) {
  return (
    <div className="flex h-20 w-[10rem] shrink-0 items-center justify-center px-5 sm:h-24 sm:w-[11.5rem] sm:px-6 lg:h-28 lg:w-[12.5rem]">
      <Image
        src={src}
        alt={`${name} logo`}
        width={width}
        height={height}
        className={`h-auto w-auto max-w-full object-contain object-center opacity-80 transition-opacity duration-300 hover:opacity-100 ${
          wide
            ? "max-h-12 sm:max-h-14 lg:max-h-16"
            : "max-h-14 sm:max-h-[3.75rem] lg:max-h-[4.25rem]"
        }`}
        sizes="180px"
      />
    </div>
  );
}

export default function CarrierLogosSection() {
  const marqueeLogos = [...carrierLogos, ...carrierLogos];

  return (
    <section
      aria-label="Global carrier coverage"
      className="relative overflow-hidden border-y border-border-card bg-white py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn delay={0}>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-krossland-navy sm:text-4xl lg:text-[2.75rem]">
              Global{" "}
              <span className="text-krossland-blue">Carrier Coverage</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary sm:mt-5 sm:text-base">
              Partnered with the world&apos;s leading ocean carriers to move your cargo reliably
              across every major trade lane.
            </p>
          </div>
        </AnimateIn>
      </div>

      <div className="relative mt-8 sm:mt-10">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-24"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-24"
          aria-hidden="true"
        />

        <div className="overflow-hidden">
          <div className="carrier-marquee-track flex w-max items-center">
            {marqueeLogos.map((carrier, index) => (
              <CarrierLogo key={`${carrier.name}-${index}`} {...carrier} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
