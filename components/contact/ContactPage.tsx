import Image from "next/image";
import AnimateIn from "@/components/ui/AnimateIn";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactForm from "./ContactForm";
import {
  contactChannels,
  contactHighlights,
  contactInfo,
  contactResponseTime,
  contactTrustStatement,
} from "./contact-data";

export default function ContactPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-hero">
      <section className="relative overflow-hidden border-b border-border-card pb-10 pt-10 sm:pb-14 sm:pt-14 lg:pb-16 lg:pt-16">
        <AnimateIn
          direction="none"
          duration={1000}
          className="pointer-events-none absolute inset-0"
        >
          <Image
            src="/images/map.png"
            alt=""
            fill
            className="object-contain object-center opacity-20"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-white/80" />
        </AnimateIn>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            layout="left"
            eyebrow={contactInfo.eyebrow}
            title={
              <>
                {contactInfo.heading}{" "}
                <span className="text-krossland-blue">{contactInfo.headingAccent}</span>
              </>
            }
            description={contactInfo.description}
          />
          <AnimateIn delay={80}>
            <p className="mt-5 max-w-2xl border-l-[3px] border-krossland-orange pl-4 text-base font-semibold leading-relaxed text-krossland-navy sm:text-lg">
              {contactTrustStatement}
            </p>
          </AnimateIn>
          <AnimateIn delay={120}>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-krossland-blue/20 bg-krossland-blue/5 px-4 py-2 text-sm font-semibold text-krossland-blue">
              <span className="h-2 w-2 rounded-full bg-krossland-orange" aria-hidden="true" />
              {contactResponseTime}
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className="relative overflow-hidden bg-bg-primary py-12 sm:py-16 lg:py-20">
        <AnimateIn
          direction="none"
          duration={1000}
          className="pointer-events-none absolute inset-0"
        >
          <Image
            src="/images/map.png"
            alt=""
            fill
            className="object-contain object-center opacity-15 sm:opacity-20"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-bg-primary/88" aria-hidden="true" />
        </AnimateIn>

        <div
          className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-krossland-blue/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 h-56 w-56 rounded-full bg-krossland-orange/8 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-14 xl:gap-20">
            <div>
              <AnimateIn delay={0}>
                <h2 className="text-xl font-bold text-krossland-navy sm:text-2xl">
                  Why KrossLand
                </h2>
                <ul className="mt-5 space-y-4">
                  {contactHighlights.map((item) => (
                    <li
                      key={item.title}
                      className="rounded-xl border border-border-card bg-white/80 p-4 shadow-card"
                    >
                      <p className="font-bold text-krossland-navy">{item.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </AnimateIn>

              <ul className="mt-8 space-y-5 sm:mt-10">
                {contactChannels.map((channel, index) => {
                  const Icon = channel.icon;

                  return (
                    <AnimateIn key={channel.label} delay={120 + index * 60}>
                      <li>
                        {channel.href ? (
                          <a
                            href={channel.href}
                            className="group flex gap-4 transition-colors"
                          >
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-krossland-blue/[0.08] text-krossland-blue ring-1 ring-krossland-blue/10 transition-colors group-hover:bg-krossland-blue/[0.12] group-hover:text-krossland-orange">
                              <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs font-bold uppercase tracking-[0.14em] text-krossland-blue">
                                {channel.label}
                              </p>
                              <p className="mt-1 text-sm leading-relaxed text-text-secondary transition-colors group-hover:text-krossland-navy sm:text-[15px]">
                                {channel.value}
                              </p>
                            </div>
                          </a>
                        ) : (
                          <div className="flex gap-4">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-krossland-blue/[0.08] text-krossland-blue ring-1 ring-krossland-blue/10">
                              <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs font-bold uppercase tracking-[0.14em] text-krossland-blue">
                                {channel.label}
                              </p>
                              <p className="mt-1 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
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

            <AnimateIn delay={160}>
              <ContactForm />
            </AnimateIn>
          </div>
        </div>
      </section>
    </div>
  );
}
