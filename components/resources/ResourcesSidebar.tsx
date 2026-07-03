import Link from "next/link";
import { primaryContactHref } from "@/components/contact/contact-data";
import { resourceNavItems } from "@/components/layout/resources-nav-data";

const sectionLinks = resourceNavItems.filter((item) => item.sectionId);

export default function ResourcesSidebar() {
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-[calc(var(--header-offset)+1.25rem)] overflow-hidden rounded-2xl border border-border-card bg-bg-card shadow-card">
        <div className="border-b border-border-card bg-gradient-to-r from-krossland-blue/[0.06] to-krossland-orange/[0.04] px-5 py-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-krossland-blue">
            Resources
          </p>
          <p className="mt-1 text-sm font-semibold text-krossland-navy">
            Browse by topic
          </p>
        </div>

        <nav aria-label="Resource sections" className="p-3">
          <ul className="space-y-1">
            {sectionLinks.map((item) => {
              const Icon = item.icon;

              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-krossland-blue/[0.06]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-krossland-blue/10 text-krossland-blue transition-colors group-hover:bg-krossland-blue group-hover:text-white">
                      <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold text-krossland-navy/80 transition-colors group-hover:text-krossland-blue">
                      {item.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-border-card p-4">
          <p className="text-xs leading-relaxed text-text-secondary">
            Need help choosing the right incoterm or shipping mode?
          </p>
          <Link
            href={primaryContactHref}
            className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-krossland-orange px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-hover"
          >
            Talk to Our Team
          </Link>
        </div>
      </div>
    </aside>
  );
}
