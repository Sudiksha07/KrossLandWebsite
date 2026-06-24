import {
  Car,
  Cpu,
  Factory,
  FlaskConical,
  HeartPulse,
  Package,
  ShoppingBag,
  Sprout,
  type LucideIcon,
} from "lucide-react";

export type Industry = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const industries: Industry[] = [
  {
    title: "Manufacturing",
    description: "Industrial freight, raw materials & heavy cargo solutions.",
    icon: Factory,
  },
  {
    title: "Retail & E-Commerce",
    description: "Fast fulfillment and last-mile delivery solutions.",
    icon: ShoppingBag,
  },
  {
    title: "Automotive",
    description: "Reliable transport for auto parts and finished vehicles.",
    icon: Car,
  },
  {
    title: "Healthcare",
    description: "Secure and compliant logistics for medical supplies.",
    icon: HeartPulse,
  },
  {
    title: "Chemicals",
    description: "Safe handling of hazardous and bulk chemical cargo.",
    icon: FlaskConical,
  },
  {
    title: "FMCG",
    description: "High-volume distribution with speed and efficiency.",
    icon: Package,
  },
  {
    title: "Technology",
    description: "Secure shipping for electronics and high-value cargo.",
    icon: Cpu,
  },
  {
    title: "Agriculture",
    description: "Temperature-controlled logistics for perishable goods.",
    icon: Sprout,
  },
];

export const featuredIndustry = {
  label: "Featured Industry",
  title: "Manufacturing Industry",
  description:
    "We help manufacturers move raw materials, machinery and finished products efficiently across global markets.",
  image: {
    src: "/images/manufacturing.png",
    alt: "Large industrial component loaded on a flatbed truck inside a manufacturing facility",
    width: 1536,
    height: 1024,
  },
  services: [
    "Ocean Freight",
    "Air Freight",
    "Customs Clearance",
    "Warehousing & Distribution",
  ],
};
