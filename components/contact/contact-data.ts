import { Clock, Headphones, Mail, MapPin, Phone, User } from "lucide-react";

export const primaryContactHref = "/contact";

// Update phone and email here when ready — used across contact, header, and WhatsApp.
export const contactPhone = "9729307660";
export const contactPhoneTel = "tel:+919729307660";
export const whatsappUrl = "https://wa.me/919729307660";
export const contactEmail = "sales@krosslandlogistics.com";
export const contactPerson = "Mr. Mitesh";

export const contactResponseTime = "Average Response Time: 30 minutes";

export const contactTrustStatement =
  "Trusted by exporters, importers and manufacturers across the globe.";

export const contactInfo = {
  eyebrow: "Contact Us",
  heading: "Let's Move Your",
  headingAccent: "Cargo Forward",
  description:
    "Get a free quote or speak with our logistics team. We typically respond within 30 minutes during business hours.",
  responseTime: contactResponseTime,
  contactPerson,
  phone: contactPhone,
  email: contactEmail,
  address: "146, Industrial Area A, Cheema Chowk, Ludhiana",
  hours: "Monday – Saturday | 9:00 AM – 7:00 PM IST",
  emergencySupport: "Available 24×7 for Urgent Shipments",
};

export const contactHighlights = [
  {
    title: "Reliable Service",
    description: "Dependable freight solutions you can count on, shipment after shipment.",
  },
  {
    title: "Transparent Communication",
    description: "Clear updates and honest pricing at every stage of your cargo journey.",
  },
  {
    title: "Worldwide Network",
    description: "Global partners and agents connecting your business to key trade corridors.",
  },
];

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
    href: `mailto:${contactEmail}`,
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
  {
    label: "Emergency Support",
    value: contactInfo.emergencySupport,
    icon: Headphones,
  },
];

export const socialLinks = [
  {
    label: "Facebook",
    href: "#",
    icon: "facebook" as const,
  },
  {
    label: "Instagram",
    href: "#",
    icon: "instagram" as const,
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: "linkedin" as const,
  },
  {
    label: "YouTube",
    href: "#",
    icon: "youtube" as const,
  },
];

export const serviceRequiredOptions = [
  "Ocean Freight (FCL)",
  "Ocean Freight (LCL)",
  "Air Freight",
  "Road Transport",
  "Customs Clearance",
  "Warehousing",
  "Door-to-Door Delivery",
  "Project Cargo",
];

export const cargoTypeOptions = [
  "General Cargo",
  "Non-Hazardous Chemicals",
  "Hazardous Cargo",
  "Machinery",
  "FMCG",
  "Textiles",
  "Auto Parts",
  "Electronics",
  "Paper",
  "Agriculture",
  "Other",
];

export const containerTypeOptions = [
  "FCL",
  "LCL",
  "Air Cargo",
  "Break Bulk",
  "Project Cargo",
];

/** @deprecated Use serviceRequiredOptions for the quote form */
export const serviceOptions = serviceRequiredOptions;
