import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import { socialLinks } from "@/components/contact/contact-data";
import {
  footerAbout,
  footerContact,
  footerCopyright,
  footerQuickLinks,
  footerServices,
} from "./footer-data";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from "./SocialIcons";

const socialIconMap = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  linkedin: LinkedInIcon,
  youtube: YouTubeIcon,
} as const;

const socialStyles = {
  facebook: "bg-[#1877F2] hover:bg-[#166fe0]",
  instagram: "bg-white/10 hover:bg-white/20",
  linkedin: "bg-krossland-blue hover:bg-[#1854d6]",
  youtube: "bg-[#FF0000] hover:bg-[#e60000]",
} as const;

export default function Footer() {
  return (
    <footer className="relative bg-krossland-navy text-white">
      <div className="h-1.5 bg-krossland-blue" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 xl:gap-12">
          <div>
            <h3 className="text-lg font-bold text-white">{footerAbout.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              {footerAbout.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {socialLinks.map((social) => {
                const Icon = socialIconMap[social.icon];

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={social.label}
                    className={`flex h-9 w-9 items-center justify-center rounded-md text-white transition-colors ${socialStyles[social.icon]}`}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-krossland-orange"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {footerServices.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-sm text-white/70 transition-colors hover:text-krossland-orange"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">{footerContact.title}</h3>
            <ul className="mt-4 space-y-4">
              <li>
                <a
                  href={footerContact.phone.href}
                  className="group flex items-center gap-3 transition-colors"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-krossland-orange/15 text-krossland-orange ring-1 ring-krossland-orange/25 transition-colors group-hover:bg-krossland-orange group-hover:text-white">
                    <Phone className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 whitespace-nowrap text-sm text-white/70 transition-colors group-hover:text-white">
                    <span className="font-semibold text-white/90">{footerContact.phone.label}:</span>{" "}
                    {footerContact.phone.value}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={footerContact.email.href}
                  className="group flex items-center gap-3 transition-colors"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-krossland-orange/15 text-krossland-orange ring-1 ring-krossland-orange/25 transition-colors group-hover:bg-krossland-orange group-hover:text-white">
                    <Mail className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 whitespace-nowrap text-sm text-white/70 transition-colors group-hover:text-white">
                    <span className="font-semibold text-white/90">{footerContact.email.label}:</span>{" "}
                    {footerContact.email.value}
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 sm:mt-12">
          <p className="text-center text-sm text-white/55">{footerCopyright}</p>
        </div>
      </div>
    </footer>
  );
}
