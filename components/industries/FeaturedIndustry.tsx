import { Check } from "lucide-react";
import Image from "next/image";
import AnimateIn from "@/components/ui/AnimateIn";
import { featuredIndustry } from "./industries-data";

function ImageEdgeBlur({
  position,
}: {
  position: "right" | "bottom";
}) {
  const styles = {
    right: {
      className: "inset-y-0 right-0 w-[38%] backdrop-blur-[10px]",
      mask: "linear-gradient(to left, rgba(0,0,0,0.85) 0%, transparent 100%)",
    },
    bottom: {
      className: "inset-x-0 bottom-0 h-[40%] backdrop-blur-[10px] lg:hidden",
      mask: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)",
    },
  }[position];

  return (
    <div
      className={`pointer-events-none absolute z-10 ${styles.className}`}
      style={{
        WebkitMaskImage: styles.mask,
        maskImage: styles.mask,
      }}
      aria-hidden="true"
    />
  );
}

export default function FeaturedIndustry() {
  return (
    <AnimateIn delay={200} className="mt-10 sm:mt-12 lg:mt-14">
      <div className="overflow-hidden lg:grid lg:grid-cols-[1.08fr_0.92fr]">
        <div className="relative min-h-[240px] sm:min-h-[300px] lg:min-h-[360px]">
          <Image
            src={featuredIndustry.image.src}
            alt={featuredIndustry.image.alt}
            width={featuredIndustry.image.width}
            height={featuredIndustry.image.height}
            className="h-full w-full object-cover"
            sizes="(max-width: 1024px) 100vw, 55vw"
          />

          <ImageEdgeBlur position="bottom" />
          <ImageEdgeBlur position="right" />

          <div
            className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-krossland-navy/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-krossland-navy/15 lg:to-krossland-navy/70"
            aria-hidden="true"
          />
        </div>

        <div className="relative flex flex-col justify-center bg-krossland-navy px-6 py-8 sm:p-10 lg:p-12">
          <div className="flex items-center gap-2">
            <span
              className="h-4 w-1 rounded-full bg-krossland-orange"
              aria-hidden="true"
            />
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-krossland-orange">
              {featuredIndustry.label}
            </p>
          </div>

          <h3 className="mt-3 text-2xl font-extrabold leading-tight text-white sm:text-[1.75rem] lg:text-3xl">
            {featuredIndustry.title}
          </h3>

          <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/75 sm:text-[15px]">
            {featuredIndustry.description}
          </p>

          <ul className="mt-7 grid grid-cols-1 gap-3 border-t border-white/10 pt-7 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-3.5">
            {featuredIndustry.services.map((service) => (
              <li key={service} className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center text-krossland-orange">
                  <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-white/90">{service}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AnimateIn>
  );
}
