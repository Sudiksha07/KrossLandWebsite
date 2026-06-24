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
    "KrossLand Global Logistics is a full-service freight forwarding company helping Indian businesses import, export and distribute goods across 150+ countries.",
  paragraphs: [
    "Founded on the belief that global trade should be simple and transparent, we combine deep customs expertise with reliable carrier partnerships to keep your supply chain moving — on time and on budget.",
    "From single shipments to complex multi-modal projects, our team manages every milestone so you can focus on growing your business.",
  ],
  mission:
    "To make international logistics accessible, predictable and stress-free for every business we serve.",
  vision:
    "To be India's most trusted logistics partner — connecting local enterprise to global opportunity.",
  image: {
    src: "/images/company.png",
    alt: "KrossLand Global Logistics headquarters and warehouse facility with branded freight truck",
    width: 1536,
    height: 1024,
  },
};

export const aboutValues: AboutValue[] = [
  {
    title: "Reliability",
    description: "On-time delivery backed by proven carriers and proactive tracking.",
    icon: ShieldCheck,
    iconBg: "bg-krossland-blue/10",
    iconColor: "text-krossland-blue",
    cardGradient: "from-white via-white to-krossland-blue/[0.14]",
    borderColor: "border-krossland-blue/20",
    accentLine: "bg-krossland-blue",
  },
  {
    title: "Transparency",
    description: "Clear pricing, honest timelines and updates at every stage.",
    icon: Handshake,
    iconBg: "bg-krossland-orange/10",
    iconColor: "text-krossland-orange",
    cardGradient: "from-white via-white to-krossland-orange/[0.14]",
    borderColor: "border-krossland-orange/25",
    accentLine: "bg-krossland-orange",
  },
  {
    title: "Global Reach",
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
