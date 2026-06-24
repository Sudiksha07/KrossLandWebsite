import {
  FileCheck,
  Plane,
  RefreshCw,
  Ship,
  Truck,
  Warehouse,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  title: string;
  slug?: string;
  description: string;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
};

export const services: Service[] = [
  {
    title: "Ocean Freight",
    slug: "ocean-freight",
    description:
      "FCL & LCL shipments to 150+ ports worldwide. Full port-to-port visibility with real-time tracking and dedicated support team.",
    icon: Ship,
    iconBg: "bg-krossland-blue/10",
    iconColor: "text-krossland-blue",
  },
  {
    title: "Air Freight",
    slug: "air-freight",
    description:
      "Express & consolidated air cargo for time-sensitive global deliveries. Door-to-door service with customs handling included.",
    icon: Plane,
    iconBg: "bg-krossland-orange/10",
    iconColor: "text-krossland-orange",
  },
  {
    title: "Road Transport",
    slug: "road-transport",
    description:
      "Cross-border trucking & last-mile delivery across South Asia. GPS-tracked fleet with live ETA updates and proof of delivery.",
    icon: Truck,
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-600",
  },
  {
    title: "Customs Clearance",
    slug: "customs-clearance",
    description:
      "Expert import/export documentation, duty management & full regulatory compliance across all major global trade routes.",
    icon: FileCheck,
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-600",
  },
  {
    title: "Warehousing & Storage",
    slug: "warehousing",
    description:
      "Secure bonded & non-bonded warehouses with inventory management, pick & pack, and order fulfilment services.",
    icon: Warehouse,
    iconBg: "bg-krossland-orange/10",
    iconColor: "text-krossland-orange",
  },
  {
    title: "Supply Chain Management",
    description:
      "End-to-end supply chain optimisation with live dashboards, analytics, and proactive risk management strategies.",
    icon: RefreshCw,
    iconBg: "bg-krossland-blue/10",
    iconColor: "text-krossland-blue",
  },
];
