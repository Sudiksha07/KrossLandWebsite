import {
  BarChart3,
  Globe2,
  Headphones,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export type Advantage = {
  title: string;
  description: string;
  icon: LucideIcon;
  badge?: string;
  iconBg: string;
  iconColor: string;
  cardBg: string;
  borderColor: string;
  accentLine: string;
  cardGradient: string;
};

export const advantages: Advantage[] = [
  {
    title: "Global Network in 150+ Countries",
    description:
      "300+ freight agents worldwide ensure seamless international coverage with local expertise in every key trade corridor.",
    icon: Globe2,
    iconBg: "bg-krossland-blue/10",
    iconColor: "text-krossland-blue",
    cardBg: "bg-krossland-blue/[0.04]",
    borderColor: "border-krossland-blue/20",
    accentLine: "bg-krossland-blue",
    cardGradient: "from-white via-white to-krossland-blue/[0.14]",
  },
  {
    title: "24/7 Dedicated Support",
    description:
      "Your personal operations manager is reachable round the clock via call, WhatsApp, or email — wherever you are in the world.",
    icon: Headphones,
    badge: "24/7",
    iconBg: "bg-krossland-orange/10",
    iconColor: "text-krossland-orange",
    cardBg: "bg-krossland-orange/[0.05]",
    borderColor: "border-krossland-orange/25",
    accentLine: "bg-krossland-orange",
    cardGradient: "from-white via-white to-krossland-orange/[0.14]",
  },
  {
    title: "Customs Clearance Support",
    description:
      "Licensed documentation, duty management, and regulatory compliance handled end-to-end so your shipments clear borders faster and without delays.",
    icon: ShieldCheck,
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-600",
    cardBg: "bg-emerald-500/[0.05]",
    borderColor: "border-emerald-500/20",
    accentLine: "bg-emerald-500",
    cardGradient: "from-white via-white to-emerald-500/[0.12]",
  },
  {
    title: "Live Shipment Dashboard",
    description:
      "Real-time tracking with automated milestone alerts sent directly to your email and phone at every critical stage of the journey.",
    icon: BarChart3,
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-600",
    cardBg: "bg-violet-500/[0.05]",
    borderColor: "border-violet-500/20",
    accentLine: "bg-violet-500",
    cardGradient: "from-white via-white to-violet-500/[0.12]",
  },
];
