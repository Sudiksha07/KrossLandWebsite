import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { carrierLogos } from "./carrier-logos-data";

function CarrierLogo({
  name,
  src,
  width,
  height,
}: {
  name: string;
  src: string;
  width: number;
  height: number;
}) {
  return (
    <div className="flex h-14 w-[9.5rem] shrink-0 items-center justify-center px-4 sm:h-16 sm:w-[11rem] sm:px-5">
      <Image
        src={src}
        alt={`${name} logo`}
        width={width}
        height={height}
        className="h-8 w-auto max-w-full object-contain opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 sm:h-9"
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
        <SectionHeading
          layout="center"
          eyebrow="Shipping Line Logos"
          title={
            <>
              Global{" "}
              <span className="text-krossland-blue">Carrier Coverage</span>
            </>
          }
          description="Partnered with the world's leading ocean carriers to move your cargo reliably across every major trade lane."
        />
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
