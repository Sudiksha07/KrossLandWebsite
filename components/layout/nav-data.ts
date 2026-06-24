import { primaryServiceHref } from "@/components/services/detail/service-nav-data";

export type NavLink = {
  label: string;
  href: string;
  hasDropdown?: boolean;
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: primaryServiceHref, hasDropdown: true },
  { label: "Process", href: "/#process" },
  { label: "Industries", href: "/#industries"},
  { label: "About Us", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function isNavLinkActive(pathname: string, href: string, hash = "") {
  if (href === "/") {
    return pathname === "/" && !hash;
  }

  if (href.startsWith("/services/")) {
    return pathname.startsWith("/services/");
  }

  if (href === "/#services") {
    return (
      (pathname === "/" && hash === "#services") ||
      pathname.startsWith("/services/")
    );
  }

  if (href.startsWith("/#")) {
    return pathname === "/" && hash === href.slice(1);
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}
