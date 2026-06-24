import Image from "next/image";
import AnimateIn from "@/components/ui/AnimateIn";
import ContactFooter from "./ContactFooter";
import ContactForm from "./ContactForm";
import { contactChannels, contactInfo } from "./contact-data";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-[var(--header-offset)] overflow-hidden bg-krossland-navy pb-14 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-krossland-navy via-[#0d2258] to-[#081840]"
        aria-hidden="true"
      />

      <AnimateIn
        direction="none"
        duration={1000}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src="/images/map.png"
          alt=""
          fill
          className="object-contain object-center opacity-[0.07] sm:opacity-10"
          sizes="100vw"
        />
      </AnimateIn>

      <div
        className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-krossland-blue/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-56 w-56 rounded-full bg-krossland-orange/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-14 xl:gap-20">
          <div>
            <AnimateIn delay={0}>
              <div className="flex items-center gap-3">
                <span
                  className="h-4 w-1 rounded-full bg-krossland-orange"
                  aria-hidden="true"
                />
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-krossland-orange sm:text-[13px]">
                  {contactInfo.eyebrow}
                </p>
              </div>
            </AnimateIn>

            <AnimateIn delay={100}>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
                {contactInfo.heading}{" "}
                <span className="text-[#6ea3ff]">{contactInfo.headingAccent}</span>
              </h2>
            </AnimateIn>

            <AnimateIn delay={180}>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
                {contactInfo.description}
              </p>
            </AnimateIn>

            <ul className="mt-8 space-y-5 sm:mt-10">
              {contactChannels.map((channel, index) => {
                const Icon = channel.icon;

                return (
                  <AnimateIn key={channel.label} delay={220 + index * 70}>
                    <li>
                      {channel.href ? (
                        <a
                          href={channel.href}
                          className="group flex gap-4 transition-colors hover:text-white"
                        >
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20">
                            <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-bold uppercase tracking-[0.14em] text-krossland-orange">
                              {channel.label}
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-white/90 transition-colors group-hover:text-white sm:text-[15px]">
                              {channel.value}
                            </p>
                          </div>
                        </a>
                      ) : (
                        <div className="flex gap-4">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20">
                            <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-bold uppercase tracking-[0.14em] text-krossland-orange">
                              {channel.label}
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-white/90 sm:text-[15px]">
                              {channel.value}
                            </p>
                          </div>
                        </div>
                      )}
                    </li>
                  </AnimateIn>
                );
              })}
            </ul>
          </div>

          <AnimateIn delay={200} className="mt-12 lg:mt-0">
            <ContactForm />
          </AnimateIn>
        </div>

        <ContactFooter />
      </div>
    </section>
  );
}
