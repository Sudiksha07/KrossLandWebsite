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
      <article className="group flex h-full flex-row gap-4 rounded-2xl border border-border-card bg-bg-card p-4 shadow-card max-sm:transition-none sm:flex-col sm:p-7 sm:transition-all sm:duration-300 sm:hover:-translate-y-1 sm:hover:border-krossland-blue/20 sm:hover:shadow-[0_12px_28px_rgba(10,27,77,0.14)]">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center self-start rounded-xl max-sm:transition-none sm:mb-5 sm:h-auto sm:w-fit sm:p-3 sm:transition-transform sm:duration-300 sm:group-hover:scale-110 ${service.iconBg}`}
        >
          <Icon
            className={`h-5 w-5 sm:h-6 sm:w-6 ${service.iconColor}`}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>

        <div className="min-w-0 flex-1 text-left">
          <h2 className="text-base font-bold leading-snug text-krossland-navy sm:text-xl">
            {service.title}
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:mt-3">
            {service.description}
          </p>

          <Link
            href={service.slug ? `/services/${service.slug}` : primaryContactHref}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-krossland-blue active:text-krossland-navy sm:mt-5 sm:transition-colors sm:hover:text-krossland-navy"
          >
            Learn more
            <ArrowRight
              className="h-4 w-4 text-krossland-orange max-sm:transition-none sm:transition-transform sm:duration-300 sm:group-hover:translate-x-1"
              strokeWidth={2}
              aria-hidden="true"
            />
          </Link>
        </div>
      </article>
    </AnimateIn>
  );
}
