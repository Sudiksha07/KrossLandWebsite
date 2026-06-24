"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import MobileNav from "./MobileNav";
import ServicesDropdown from "./ServicesDropdown";
import { contactPhoneTel } from "@/components/contact/contact-data";
import { isNavLinkActive, navLinks } from "./nav-data";

function ChevronDownIcon() {
  return (
    <svg
      className="h-3 w-3 opacity-50"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);
    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  return (
    <header
      className={`sticky top-0 border-b border-krossland-navy/5 bg-white/95 shadow-header backdrop-blur-sm ${
        menuOpen ? "z-[120]" : "z-50"
      }`}
    >
      <div
        className="h-[3px] w-full bg-gradient-to-r from-krossland-navy via-krossland-blue to-krossland-orange"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:gap-4 sm:px-6 sm:py-3 lg:px-8">
        <Logo />

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3 lg:gap-4">
          <nav
            className="hidden items-center gap-0.5 xl:flex"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => {
              if (link.label === "Services" && link.hasDropdown) {
                return <ServicesDropdown key={link.label} hash={hash} />;
              }

              const active = isNavLinkActive(pathname, link.href, hash);

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative flex items-center gap-1 rounded-md px-3 py-2 text-[15px] transition-colors ${
                    active
                      ? "font-bold text-krossland-navy"
                      : "font-semibold text-krossland-navy/70 hover:text-krossland-blue"
                  }`}
                >
                  {link.label}
                  {link.hasDropdown && <ChevronDownIcon />}
                  {active && (
                    <span className="absolute inset-x-3 -bottom-1 h-0.5 rounded-full bg-krossland-orange" />
                  )}
                </Link>
              );
            })}
          </nav>

          <span
            className="hidden h-7 w-px bg-krossland-navy/10 xl:block"
            aria-hidden="true"
          />

          <a
            href={contactPhoneTel}
            className="hidden shrink-0 items-center gap-2 rounded-lg bg-krossland-orange px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-orange-hover sm:inline-flex xl:gap-2"
          >
            <span className="whitespace-nowrap">Call Now</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </a>

          <MobileNav hash={hash} onOpenChange={setMenuOpen} />
        </div>
      </div>
    </header>
  );
}
