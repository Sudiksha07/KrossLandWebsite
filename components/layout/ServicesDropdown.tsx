"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  primaryServiceHref,
  serviceNavItems,
} from "@/components/services/detail/service-nav-data";
import { isNavLinkActive } from "./nav-data";

type ServicesDropdownProps = {
  hash: string;
};

export default function ServicesDropdown({ hash }: ServicesDropdownProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const active = isNavLinkActive(pathname, primaryServiceHref, hash);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href={primaryServiceHref}
        onClick={() => setOpen(false)}
        className={`relative rounded-l-md px-3 py-2 text-[15px] transition-colors ${
          active
            ? "font-bold text-krossland-navy"
            : "font-semibold text-krossland-navy/70 hover:text-krossland-blue"
        }`}
      >
        Services
        {active && (
          <span className="absolute inset-x-3 -bottom-1 h-0.5 rounded-full bg-krossland-blue" />
        )}
      </Link>

      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Show all services"
        onClick={() => setOpen((prev) => !prev)}
        className={`rounded-r-md py-2 pr-3 pl-1 transition-colors ${
          active
            ? "text-krossland-navy"
            : "text-krossland-navy/70 hover:text-krossland-blue"
        }`}
      >
        <ChevronDown
          className={`h-3.5 w-3.5 opacity-60 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 w-[min(100vw-2rem,22rem)]">
          <div className="overflow-hidden rounded-xl border border-border-card bg-white shadow-[0_16px_40px_rgba(10,27,77,0.12)]">
            <ul className="max-h-[min(70vh,24rem)] overflow-y-auto py-1.5">
              {serviceNavItems
                .filter((item) => item.available)
                .map((item) => {
                  const Icon = item.icon;
                  const isCurrent = pathname === item.href;

                  return (
                    <li key={item.slug}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                          isCurrent
                            ? "bg-krossland-orange/10 font-semibold text-krossland-navy"
                            : "text-krossland-navy/80 hover:bg-krossland-blue/5 hover:text-krossland-navy"
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                            isCurrent
                              ? "bg-krossland-blue text-white"
                              : "bg-krossland-blue/10 text-krossland-blue"
                          }`}
                        >
                          <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
