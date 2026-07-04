import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { serviceNavItems } from "./service-nav-data";

type ServiceSidebarProps = {
  activeSlug: string;
};

function NavItemContent({
  item,
  isActive,
}: {
  item: (typeof serviceNavItems)[number];
  isActive: boolean;
}) {
  const Icon = item.icon;

  return (
    <>
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
          isActive
            ? "bg-krossland-blue text-white"
            : "bg-krossland-blue/10 text-krossland-blue"
        }`}
      >
        <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
      </span>

      <span
        className={`flex-1 text-[15px] font-semibold ${
          isActive ? "text-krossland-navy" : "text-krossland-navy/75"
        }`}
      >
        {item.label}
      </span>

      <ChevronRight
        className={`h-4 w-4 shrink-0 ${
          isActive ? "text-krossland-orange" : "text-text-light"
        }`}
        aria-hidden="true"
      />
    </>
  );
}

export default function ServiceSidebar({ activeSlug }: ServiceSidebarProps) {
  return (
    <aside className="lg:sticky lg:top-[calc(var(--header-offset)+0.5rem)] lg:self-start lg:pr-4">
      <div className="rounded-2xl border border-border-card bg-gradient-to-b from-white via-white to-krossland-orange/[0.07] px-4 pb-4 pt-3 shadow-[0_4px_20px_rgba(10,27,77,0.06)] lg:px-5 lg:pb-5 lg:pt-4">
        <div className="flex items-center gap-2">
          <span
            className="h-4 w-1 rounded-full bg-krossland-orange"
            aria-hidden="true"
          />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-krossland-blue">
            Services
          </p>
        </div>


        <nav className="mt-4 space-y-1" aria-label="Service navigation">
          {serviceNavItems.map((item) => {
            const isActive = item.slug === activeSlug;
            const className = `group flex items-center gap-3 rounded-xl border px-3 py-3 transition-all ${
              isActive
                ? "border-krossland-orange/35 border-l-[3px] border-l-krossland-orange bg-gradient-to-r from-krossland-orange/10 to-krossland-blue/8 shadow-sm"
                : item.available
                  ? "border-transparent hover:border-krossland-orange/20 hover:bg-white/90"
                  : "cursor-not-allowed border-transparent opacity-50"
            }`;

            if (!item.available) {
              return (
                <div key={item.slug} className={className} aria-disabled="true">
                  <NavItemContent item={item} isActive={isActive} />
                </div>
              );
            }

            return (
              <Link key={item.slug} href={item.href} scroll={false} className={className}>
                <NavItemContent item={item} isActive={isActive} />
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
