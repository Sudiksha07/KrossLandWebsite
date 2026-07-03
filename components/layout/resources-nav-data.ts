import {
  BookOpen,
  CalendarDays,
  FileText,
  HelpCircle,
  Newspaper,
  type LucideIcon,
} from "lucide-react";

export const primaryResourcesHref = "/resources";

export type ResourceNavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  sectionId?: string;
};

export const resourceNavItems: ResourceNavItem[] = [
  { label: "All Resources", href: "/resources", icon: BookOpen },
  { label: "Blogs", href: "/resources#blogs", icon: Newspaper, sectionId: "blogs" },
  { label: "Incoterms", href: "/resources#incoterms", icon: FileText, sectionId: "incoterms" },
  {
    label: "Shipping Schedules",
    href: "/resources#shipping-schedules",
    icon: CalendarDays,
    sectionId: "shipping-schedules",
  },
  { label: "FAQs", href: "/resources#faqs", icon: HelpCircle, sectionId: "faqs" },
];
