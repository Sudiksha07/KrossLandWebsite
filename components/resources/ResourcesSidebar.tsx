import Link from "next/link";
import { primaryContactHref } from "@/components/contact/contact-data";
import { resourceNavItems } from "@/components/layout/resources-nav-data";

const sectionLinks = resourceNavItems.filter((item) => item.sectionId);

export default function ResourcesSidebar() {
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-[calc(var(--header-offset)+1.25rem)] overflow-hidden rounded-2xl border border-krossland-blue/20 bg-gradient-to-br from-[#1a3278] via-[#244792] to-[#2a5098] shadow-[0_12px_32px_rgba(10,27,77,0.35)]">
        {/* Header */}
        <div className="m-4 rounded-xl bg-[#16306f] px-4 py-3 shadow-md">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-white">
            Resources
          </p>
          <p className="mt-1 text-sm font-semibold text-white/80">
            Browse by topic
          </p>
        </div>

        {/* Navigation */}
        <nav aria-label="Resource sections" className="px-4 pb-4">
          <ul className="space-y-2">
            {sectionLinks.map((item) => {
              const Icon = item.icon;

              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group flex items-center gap-3 rounded-xl px-3 py-3 transition-all duration-300 hover:bg-[#7CB8FF]/20"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white transition-all duration-300 group-hover:bg-[#A6D4FF]/40">
                      <Icon
                        className="h-[18px] w-[18px]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </span>

                    <span className="flex-1 text-sm font-semibold text-white/85 transition-colors group-hover:text-white">
                      {item.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="border-t border-white/10 p-4">
          <p className="text-xs leading-relaxed text-white/70">
            Need help choosing the right incoterm or shipping mode?
          </p>

          <Link
            href={primaryContactHref}
            className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-krossland-orange px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-orange-hover"
          >
            Talk to Our Team
          </Link>
        </div>
      </div>
    </aside>
  );
}