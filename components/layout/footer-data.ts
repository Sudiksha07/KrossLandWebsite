import { primaryResourcesHref } from "@/components/layout/resources-nav-data";
import { primaryContactHref } from "@/components/contact/contact-data";
import { serviceNavItems } from "@/components/services/detail/service-nav-data";
import { aboutStory } from "@/components/about/about-data";
import {
  contactEmail,
  contactPhone,
  contactPhoneTel,
} from "@/components/contact/contact-data";

export const footerAbout = {
  title: "About Us",
  description: aboutStory.intro,
};

export const footerQuickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Industries", href: "/#industries" },
  { label: "Resources", href: primaryResourcesHref },
  { label: "Contact Us", href: primaryContactHref },
];

export const footerServices = serviceNavItems.map((item) => ({
  label: item.label,
  href: item.href,
}));

export const footerContact = {
  title: "Contact Info",
  phone: {
    label: "Phone",
    value: `+91-${contactPhone.slice(0, 5)} ${contactPhone.slice(5)}`,
    href: contactPhoneTel,
  },
  email: {
    label: "Email",
    value: contactEmail,
    href: `mailto:${contactEmail}`,
  },
};

export const footerCopyright = `© ${new Date().getFullYear()} KrossLand Global Logistics. All Rights Reserved.`;
