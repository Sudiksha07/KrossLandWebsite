import { Clock, Mail, MapPin, Phone } from "lucide-react";

export const contactInfo = {
  eyebrow: "Contact Us",
  heading: "Let's Move Your",
  headingAccent: "Cargo Forward",
  description:
    "Get a free quote or speak with our logistics team. We respond within 2 business hours.",
  phone: "+91 98765 43210",
  email: "info@krossland.com",
  address: "KrossLand Global Logistics, Mumbai, Maharashtra, India",
  hours: "Mon – Sat, 9:00 AM – 7:00 PM IST",
};

export const contactChannels = [
  {
    label: "Phone",
    value: contactInfo.phone,
    href: "tel:+919876543210",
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
