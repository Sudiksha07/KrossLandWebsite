import {
  Armchair,
  Car,
  Cog,
  Factory,
  FlaskConical,
  HardHat,
  Package,
  Pill,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Sprout,
  Sun,
  Wrench,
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
    description:
      "End-to-end freight for raw materials, industrial inputs and finished goods — coordinated across ocean, air and road for manufacturers shipping globally.",
    icon: Factory,
  },
  {
    title: "Automotive",
    description:
      "Export and import logistics for automotive components, machinery and finished vehicles through air, sea and road freight.",
    icon: Car,
  },
  {
    title: "Chemicals",
    description:
      "Safe transport of hazardous, bulk and specialty chemical cargo with full regulatory compliance and expert documentation support.",
    icon: FlaskConical,
  },
  {
    title: "Pharmaceuticals",
    description:
      "Compliant, temperature-controlled logistics for medicines, APIs and medical supplies with careful handling and documentation at every stage.",
    icon: Pill,
  },
  {
    title: "Textiles & Garments",
    description:
      "Reliable shipping for fabrics, apparel and textile products with efficient handling for high-volume seasonal and export consignments.",
    icon: Shirt,
  },
  {
    title: "Engineering Goods",
    description:
      "Specialized freight for precision components, industrial parts and engineering products requiring secure packing and on-time delivery.",
    icon: Wrench,
  },
  {
    title: "Food & Agriculture",
    description:
      "Cold chain and dry freight solutions for fresh produce, processed foods and agricultural exports across domestic and international markets.",
    icon: Sprout,
  },
  {
    title: "Retail & E-commerce",
    description:
      "Cross-border fulfillment, warehousing and last-mile delivery solutions that help retail and online brands move inventory quickly and reliably.",
    icon: ShoppingBag,
  },
  {
    title: "Solar & Renewable Energy",
    description:
      "Project cargo and equipment logistics for solar panels, wind components and renewable energy infrastructure shipped worldwide.",
    icon: Sun,
  },
  {
    title: "Construction Materials",
    description:
      "Heavy and bulk freight for cement, steel, tiles and building materials with dependable port-to-site coordination.",
    icon: HardHat,
  },
  {
    title: "Machinery & Equipment",
    description:
      "Oversized and heavy machinery transport with expert loading, lashing and multimodal routing for industrial equipment.",
    icon: Cog,
  },
  {
    title: "Paper & Packaging",
    description:
      "Efficient logistics for paper rolls, corrugated products and packaging materials with moisture-safe handling and timely dispatch.",
    icon: Package,
  },
  {
    title: "Furniture",
    description:
      "Careful handling and global shipping for home, office and commercial furniture with protective packing and damage-free delivery.",
    icon: Armchair,
  },
  {
    title: "Consumer Goods",
    description:
      "Dependable supply chain solutions for everyday consumer products requiring fast inventory movement and consistent delivery schedules.",
    icon: ShoppingCart,
  },
];

export const industriesCta = {
  title: "Can't Find Your Industry?",
  description:
    "We provide customized logistics solutions for businesses across every sector.",
  buttonLabel: "Talk to an Expert",
};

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
