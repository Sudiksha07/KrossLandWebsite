import { primaryResourcesHref } from "@/components/layout/resources-nav-data";
import { primaryContactHref } from "@/components/contact/contact-data";
import { primaryServiceHref } from "@/components/services/detail/service-nav-data";

export type NavLink = {
  label: string;
  href: string;
  hasDropdown?: boolean;
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: primaryServiceHref, hasDropdown: true },
  { label: "Industries", href: "/#industries" },
  { label: "Why Us", href: "/#why-choose-us" },
  { label: "Resources", href: primaryResourcesHref },
  { label: "Contact", href: primaryContactHref },
];

export function isNavLinkActive(pathname: string, href: string, hash = "") {
  if (href === "/") {
    return pathname === "/" && !hash;
  }

  if (href.startsWith("/services/")) {
    return pathname.startsWith("/services/");
  }

  if (href === primaryServiceHref || href === "/#services") {
    return (
      (pathname === "/" && hash === "#services") ||
      pathname.startsWith("/services/")
    );
  }

  if (href === primaryResourcesHref || href.startsWith("/resources")) {
    return pathname.startsWith("/resources");
  }

  if (href === primaryContactHref || href === "/#contact") {
    return pathname === "/contact";
  }

  if (href.startsWith("/#")) {
    return pathname === "/" && hash === href.slice(1);
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}
