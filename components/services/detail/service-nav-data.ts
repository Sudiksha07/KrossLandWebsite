import {
  ChevronRight,
  Construction,
  FileCheck,
  Package,
  Plane,
  Send,
  Ship,
  Truck,
  Warehouse,
  type LucideIcon,
} from "lucide-react";

export type ServiceNavItem = {
  slug: string;
  label: string;
  icon: LucideIcon;
  href: string;
  available?: boolean;
};

export const serviceNavItems: ServiceNavItem[] = [
  {
    slug: "ocean-freight",
    label: "Ocean Freight",
    icon: Ship,
    href: "/services/ocean-freight",
    available: true,
  },
  {
    slug: "air-freight",
    label: "Air Freight",
    icon: Plane,
    href: "/services/air-freight",
    available: true,
  },
  {
    slug: "road-transport",
    label: "Road Transport",
    icon: Truck,
    href: "/services/road-transport",
    available: true,
  },
  {
    slug: "warehousing",
    label: "Warehousing",
    icon: Warehouse,
    href: "/services/warehousing",
    available: true,
  },
  {
    slug: "customs-clearance",
    label: "Customs Clearance",
    icon: FileCheck,
    href: "/services/customs-clearance",
    available: true,
  },
  {
    slug: "project-handling",
    label: "Project Handling",
    icon: Construction,
    href: "/services/project-handling",
    available: true,
  },
  {
    slug: "international-courier",
    label: "International Courier",
    icon: Send,
    href: "/services/international-courier",
    available: true,
  },
];

export const primaryServiceHref =
  serviceNavItems.find((item) => item.available)?.href ?? "/services/ocean-freight";
