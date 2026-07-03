import {
  Eye,
  Globe2,
  Handshake,
  ShieldCheck,
  Target,
  type LucideIcon,
} from "lucide-react";

export type AboutValue = {
  title: string;
  description: string;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  cardGradient: string;
  borderColor: string;
  accentLine: string;
};

export const aboutStory = {
  eyebrow: "About KrossLand",
  heading: "Moving the World",
  headingAccent: "With Confidence",
  intro:
    "KrossLand Global Logistics helps businesses simplify international shipping through reliable freight forwarding, customs support, and end-to-end logistics solutions. We work with trusted global partners to ensure your cargo moves safely, efficiently, and on time.",
  paragraphs: [
    "Our team brings years of industry knowledge and works with a carefully selected global partner network to provide dependable logistics solutions. Whether you're shipping your first container or managing regular international cargo, we're committed to making the process simple and transparent.",
  ],
  mission:
    "To simplify global shipping by delivering reliable, transparent, and cost-effective logistics solutions for businesses of every size.",
  vision:
    "To become a trusted global logistics partner known for reliability, customer service, and long-term business relationships.",
  image: {
    src: "/images/company.png",
    alt: "KrossLand Global Logistics headquarters and warehouse facility with branded freight truck",
    width: 1536,
    height: 1024,
  },
};

export const aboutValues: AboutValue[] = [
  {
    title: "Reliable Service",
    description: "On-time delivery backed by proven carriers and proactive tracking.",
    icon: ShieldCheck,
    iconBg: "bg-krossland-blue/10",
    iconColor: "text-krossland-blue",
    cardGradient: "from-white via-white to-krossland-blue/[0.14]",
    borderColor: "border-krossland-blue/20",
    accentLine: "bg-krossland-blue",
  },
  {
    title: "Transparent Communication",
    description: "Clear pricing, honest timelines and updates at every stage.",
    icon: Handshake,
    iconBg: "bg-krossland-orange/10",
    iconColor: "text-krossland-orange",
    cardGradient: "from-white via-white to-krossland-orange/[0.14]",
    borderColor: "border-krossland-orange/25",
    accentLine: "bg-krossland-orange",
  },
  {
    title: "Worldwide Network",
    description: "A worldwide network covering major trade lanes and ports.",
    icon: Globe2,
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-600",
    cardGradient: "from-white via-white to-emerald-500/[0.12]",
    borderColor: "border-emerald-500/20",
    accentLine: "bg-emerald-500",
  },
];

export const aboutPillars = [
  {
    label: "Our Mission",
    text: aboutStory.mission,
    icon: Target,
  },
  {
    label: "Our Vision",
    text: aboutStory.vision,
    icon: Eye,
  },
];

export const aboutHighlights = [
  "Ocean, air, road & courier freight under one roof",
  "Licensed customs clearance & compliance support",
  "Dedicated account managers for every client",
  "Real-time shipment visibility & documentation",
];
