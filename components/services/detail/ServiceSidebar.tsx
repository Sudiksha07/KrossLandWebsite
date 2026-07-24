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
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-all duration-300 ${
          isActive
            ? "bg-[#A6D4FF]/40 text-white"
            : "bg-white/10 text-white"
        }`}
      >
        <Icon
          className="h-[18px] w-[18px]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </span>

      <span
        className={`flex-1 text-[15px] font-semibold transition-colors ${
          isActive ? "text-white" : "text-white/85"
        }`}
      >
        {item.label}
      </span>

      <ChevronRight
        className={`h-4 w-4 shrink-0 transition-colors ${
          isActive ? "text-krossland-orange" : "text-white/60"
        }`}
        aria-hidden="true"
      />
    </>
  );
}

export default function ServiceSidebar({
  activeSlug,
}: ServiceSidebarProps) {
  return (
    <aside className="lg:sticky lg:top-[calc(var(--header-offset)+0.5rem)] lg:self-start lg:pr-4">
      <div className="rounded-2xl border border-krossland-blue/20 bg-gradient-to-br from-[#1a3278] via-[#244792] to-[#2a5098] p-4 shadow-[0_12px_32px_rgba(10,27,77,0.35)]">
        {/* Header */}
        <div className="mb-4 rounded-xl bg-[#16306f] px-4 py-3 shadow-md">
          <div className="flex items-center gap-2">
            <span
              className="h-4 w-1 rounded-full bg-krossland-orange"
              aria-hidden="true"
            />
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white">
              Services
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-2" aria-label="Service navigation">
          {serviceNavItems.map((item) => {
            const isActive = item.slug === activeSlug;

            const className = `group flex items-center gap-3 rounded-xl border px-3 py-3 transition-all duration-300 ${
              isActive
                ? "border-l-4 border-l-krossland-orange border-[#8CC8FF]/40 bg-[#8CC8FF]/40 shadow-lg"
                : item.available
                ? "border-transparent hover:border-[#8CC8FF]/40 hover:bg-[#7CB8FF]/20"
                : "cursor-not-allowed border-transparent opacity-50"
            }`;

            if (!item.available) {
              return (
                <div
                  key={item.slug}
                  className={className}
                  aria-disabled="true"
                >
                  <NavItemContent item={item} isActive={isActive} />
                </div>
              );
            }

            return (
              <Link
                key={item.slug}
                href={item.href}
                scroll={false}
                className={className}
              >
                <NavItemContent item={item} isActive={isActive} />
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}