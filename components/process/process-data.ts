import {
  ClipboardCheck,
  FilePenLine,
  MapPin,
  Truck,
  type LucideIcon,
} from "lucide-react";

export type ProcessStep = {
  step: number;
  title: string;
  description: string;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  labelColor: string;
};

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Request a Quote",
    description:
      "Fill our quick form with cargo details, origin & destination. Hear back within 2 hours.",
    icon: FilePenLine,
    iconBg: "bg-krossland-blue/10",
    iconColor: "text-krossland-blue",
    labelColor: "text-krossland-blue",
  },
  {
    step: 2,
    title: "Plan & Confirm",
    description:
      "We design the optimal route, prepare all documentation and confirm your booking.",
    icon: ClipboardCheck,
    iconBg: "bg-krossland-orange/10",
    iconColor: "text-krossland-orange",
    labelColor: "text-krossland-orange",
  },
  {
    step: 3,
    title: "Pickup & Clear",
    description:
      "Cargo pickup, professional packing & full customs clearance — all handled by our team.",
    icon: Truck,
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-600",
    labelColor: "text-emerald-600",
  },
  {
    step: 4,
    title: "Track & Deliver",
    description:
      "Live GPS tracking with milestone alerts until your cargo arrives safely at its destination.",
    icon: MapPin,
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-600",
    labelColor: "text-violet-600",
  },
];
