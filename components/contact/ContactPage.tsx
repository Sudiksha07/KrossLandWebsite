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
    <div className="min-h-screen overflow-x-clip bg-[#071A33]">
      <section className="relative overflow-hidden border-b border-white/10 pb-10 pt-10 sm:pb-14 sm:pt-14 lg:pb-16 lg:pt-16">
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

          <div className="absolute inset-0 bg-[#071A33]/90" />
        </AnimateIn>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            layout="left"
            eyebrow={contactInfo.eyebrow}
            title={
              <>
                <span className="text-white">
                  {contactInfo.heading}{" "}
                </span>
                <span className="text-krossland-orange">
                  {contactInfo.headingAccent}
                </span>
              </>
            }
            description={contactInfo.description}
          />

          <AnimateIn delay={80}>
            <p className="mt-5 max-w-2xl border-l-[3px] border-krossland-orange pl-4 text-base font-semibold leading-relaxed text-white/90 sm:text-lg">
              {contactTrustStatement}
            </p>
          </AnimateIn>

          <AnimateIn delay={120}>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
              <span
                className="h-2 w-2 rounded-full bg-krossland-orange"
                aria-hidden="true"
              />
              {contactResponseTime}
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#071A33] py-12 sm:py-16 lg:py-20">
        <AnimateIn
          direction="none"
          duration={1000}
          className="pointer-events-none absolute inset-0"
        >
          <Image
            src="/images/map.png"
            alt=""
            fill
            className="object-contain object-center opacity-10"
            sizes="100vw"
          />

          <div className="absolute inset-0 bg-[#071A33]/90" />
        </AnimateIn>

        <div
          className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-krossland-blue/20 blur-3xl"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute bottom-0 left-0 h-56 w-56 rounded-full bg-krossland-orange/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-14 xl:gap-20">

            <div>

              <ul className="mt-8 space-y-5 sm:mt-10">
                {contactChannels.map((channel, index) => {
                  const Icon = channel.icon;

                  return (
                    <AnimateIn
                      key={channel.label}
                      delay={120 + index * 60}
                    >
                      <li>
                        {channel.href ? (
                          <a
                            href={channel.href}
                            className="group flex gap-4 transition-colors"
                          >
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/10 transition-colors group-hover:bg-krossland-orange/20 group-hover:text-krossland-orange">
                              <Icon
                                className="h-5 w-5"
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                            </span>

                            <div className="min-w-0">
                              <p className="text-xs font-bold uppercase tracking-[0.14em] text-krossland-orange">
                                {channel.label}
                              </p>

                              <p className="mt-1 text-sm leading-relaxed text-white/70 transition-colors group-hover:text-white sm:text-[15px]">
                                {channel.value}
                              </p>
                            </div>
                          </a>
                        ) : (
                          <div className="flex gap-4">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/10">
                              <Icon
                                className="h-5 w-5"
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                            </span>

                            <div className="min-w-0">
                              <p className="text-xs font-bold uppercase tracking-[0.14em] text-krossland-orange">
                                {channel.label}
                              </p>

                              <p className="mt-1 text-sm leading-relaxed text-white/70 sm:text-[15px]">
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