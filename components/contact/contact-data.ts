import { Clock, Mail, MapPin, Phone, User } from "lucide-react";

export const contactPhone = "8950957812";
export const contactPhoneTel = "tel:+918950957812";
export const whatsappUrl = "https://wa.me/918950957812";
export const contactPerson = "Meet Batish";

export const contactInfo = {
  eyebrow: "Contact Us",
  heading: "Let's Move Your",
  headingAccent: "Cargo Forward",
  description:
    "Get a free quote or speak with our logistics team. We respond within 2 business hours.",
  contactPerson,
  phone: contactPhone,
  email: "info@krossland.com",
  address: "KrossLand Global Logistics, Mumbai, Maharashtra, India",
  hours: "24 × 7",
};

export const contactChannels = [
  {
    label: "Contact Person",
    value: contactPerson,
    icon: User,
  },
  {
    label: "Phone",
    value: contactPhone,
    href: contactPhoneTel,
    icon: Phone,
  },
  {
    label: "Email",
    value: contactInfo.email,
    href: "mailto:info@krossland.com",
    icon: Mail,
  },
  {
    label: "Office",
    value: contactInfo.address,
    icon: MapPin,
  },
  {
    label: "Business Hours",
    value: contactInfo.hours,
    icon: Clock,
  },
];

export const socialLinks = [
  {
    label: "LinkedIn",
    href: "#",
    icon: "linkedin" as const,
  },
  {
    label: "Instagram",
    href: "#",
    icon: "instagram" as const,
  },
  {
    label: "WhatsApp",
    href: whatsappUrl,
    icon: "whatsapp" as const,
  },
];

export const serviceOptions = [
  "Ocean Freight",
  "Air Freight",
  "Road Transport",
  "Warehousing",
  "Customs Clearance",
  "Project Handling",
  "International Courier",
  "General Inquiry",
];
