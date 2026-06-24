"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { serviceNavItems, primaryServiceHref } from "@/components/services/detail/service-nav-data";
import { contactPhoneTel } from "@/components/contact/contact-data";
import { isNavLinkActive, navLinks } from "./nav-data";

type MobileNavProps = {
  hash: string;
  onOpenChange?: (open: boolean) => void;
};

export default function MobileNav({ hash, onOpenChange }: MobileNavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  function setMenuOpen(next: boolean) {
    setOpen(next);
    onOpenChange?.(next);
  }

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setOpen(false);
    onOpenChange?.(false);
    setServicesOpen(false);
  }, [pathname, hash, onOpenChange]);

  const drawer = open ? (
    <>
      <div
        className="pointer-events-none fixed inset-0 z-[90] bg-krossland-navy/45 transition-opacity duration-300"
        aria-hidden="true"
      />

      <nav
        aria-label="Mobile navigation"
        className="fixed inset-y-0 right-0 z-[110] flex w-[min(88vw,21rem)] max-w-full flex-col border-l border-border-card bg-white shadow-[-12px_0_40px_rgba(10,27,77,0.18)] transition-transform duration-300 ease-out"
      >
        <div className="flex items-center justify-between border-b border-border-card px-5 py-4">
          <span className="text-sm font-bold uppercase tracking-wide text-krossland-navy/50">
            Menu
          </span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-krossland-navy transition-colors hover:bg-krossland-blue/5"
          >
            <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <ul className="flex-1 overflow-y-auto py-2">
          {navLinks.map((link) => {
            if (link.label === "Services") {
              const active = isNavLinkActive(pathname, primaryServiceHref, hash);

              return (
                <li key={link.label}>
                  <div className="flex items-center">
                    <Link
                      href={primaryServiceHref}
                      onClick={() => setMenuOpen(false)}
                      className={`flex-1 px-5 py-3.5 text-[15px] transition-colors ${
                        active
                          ? "font-bold text-krossland-navy"
                          : "font-semibold text-krossland-navy/80 hover:text-krossland-blue"
                      }`}
                    >
                      Services
                    </Link>
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-label="Show all services"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      className="px-5 py-3.5 text-xs font-semibold text-krossland-blue"
                    >
                      {servicesOpen ? "−" : "+"}
                    </button>
                  </div>

                  {servicesOpen ? (
                    <ul className="border-t border-border-card bg-krossland-blue/[0.03] py-1">
                      {serviceNavItems
                        .filter((item) => item.available)
                        .map((item) => (
                          <li key={item.slug}>
                            <Link
                              href={item.href}
                              onClick={() => setMenuOpen(false)}
                              className="block px-6 py-2.5 text-sm font-medium text-krossland-navy/80 transition-colors hover:text-krossland-blue"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  ) : null}
                </li>
              );
            }

            const active = isNavLinkActive(pathname, link.href, hash);

            return (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-5 py-3.5 text-[15px] transition-colors ${
                    active
                      ? "font-bold text-krossland-navy"
                      : "font-semibold text-krossland-navy/80 hover:text-krossland-blue"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="border-t border-border-card p-4">
          <a
            href={contactPhoneTel}
            onClick={() => setMenuOpen(false)}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-krossland-orange px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-orange-hover"
          >
            Call Now
            <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </nav>
    </>
  ) : null;

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setMenuOpen(!open)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-krossland-navy transition-colors hover:bg-krossland-blue/5"
      >
        {open ? (
          <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
        )}
      </button>

      {mounted && drawer ? createPortal(drawer, document.body) : null}
    </div>
  );
}
