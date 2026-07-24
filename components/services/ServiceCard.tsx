import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { primaryContactHref } from "@/components/contact/contact-data";
import AnimateIn from "@/components/ui/AnimateIn";
import type { Service } from "./services-data";

type ServiceCardProps = {
  service: Service;
  index: number;
};

export default function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <AnimateIn delay={index * 90} duration={650}>
      <article className="group relative flex h-full flex-row gap-4 overflow-hidden rounded-2xl border border-krossland-blue/20 bg-gradient-to-br from-[#1a3278] via-[#244792] to-[#2a5098] p-4 shadow-[0_8px_24px_rgba(10,27,77,0.22)] max-sm:transition-none sm:flex-col sm:p-7 sm:transition-all sm:duration-300 sm:hover:-translate-y-1 sm:hover:border-krossland-orange/40 sm:hover:shadow-[0_16px_36px_rgba(8,21,64,0.45)]">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-krossland-orange via-krossland-blue to-krossland-orange"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-krossland-orange/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100 sm:opacity-70"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-10 -left-6 h-24 w-24 rounded-full bg-krossland-blue/20 blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-krossland-navy/0 transition-colors duration-300 group-hover:bg-krossland-navy/55 sm:group-hover:bg-[#081540]/65"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-krossland-orange/0 via-transparent to-krossland-blue/0 opacity-0 transition-opacity duration-300 group-hover:from-krossland-orange/10 group-hover:to-krossland-blue/15 group-hover:opacity-100"
          aria-hidden="true"
        />

        <div
          className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center self-start rounded-xl ring-1 ring-white/15 max-sm:transition-none sm:mb-5 sm:h-auto sm:w-fit sm:p-3 sm:transition-transform sm:duration-300 sm:group-hover:scale-110 ${service.iconBg}`}
        >
          <Icon
            className={`h-5 w-5 sm:h-6 sm:w-6 ${service.iconColor}`}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 min-w-0 flex-1 text-left">
          <h2 className="text-base font-bold leading-snug text-white sm:text-xl">
            {service.title}
          </h2>
          <span
            className="mt-2 block h-0.5 w-8 rounded-full bg-krossland-orange"
            aria-hidden="true"
          />

          <p className="mt-2 text-sm leading-relaxed text-white/80 sm:mt-3">
            {service.description}
          </p>

          <Link
            href={service.slug ? `/services/${service.slug}` : primaryContactHref}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-krossland-orange active:text-krossland-navy sm:mt-5 sm:transition-colors sm:group-hover:text-white"
          >
            Learn more
            <ArrowRight
              className="h-4 w-4 max-sm:transition-none sm:transition-transform sm:duration-300 sm:group-hover:translate-x-1"
              strokeWidth={2}
              aria-hidden="true"
            />
          </Link>
        </div>
      </article>
    </AnimateIn>
  );
}
