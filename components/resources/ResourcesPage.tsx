import Image from "next/image";
import Link from "next/link";
import AnimateIn from "@/components/ui/AnimateIn";
import SectionHeading from "@/components/ui/SectionHeading";
import { contactPhoneTel, primaryContactHref } from "@/components/contact/contact-data";
import BlogCard from "./BlogCard";
import ResourcesFaqList from "./ResourcesFaqList";
import ResourcesSidebar from "./ResourcesSidebar";
import {
  blogPosts,
  faqItems,
  incoterms,
  incotermsIntro,
  resourcePageMeta,
  shippingSchedulesInfo,
} from "./resources-data";

export default function ResourcesPage() {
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
          <div className="lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 xl:gap-14">
            <SectionHeading
              as="h1"
              layout="left"
              eyebrow={resourcePageMeta.eyebrow}
              title={
                <>
                  {resourcePageMeta.title}{" "}
                  <span className="text-krossland-blue">{resourcePageMeta.titleAccent}</span>
                </>
              }
              description={resourcePageMeta.description}
            />
            <AnimateIn
              delay={120}
              className="relative mt-8 min-h-[240px] overflow-hidden rounded-2xl shadow-card sm:min-h-[280px] lg:mt-0 lg:min-h-[320px]"
            >
              <Image
                src={resourcePageMeta.heroImage}
                alt={resourcePageMeta.heroImageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-krossland-navy/55 via-krossland-navy/10 to-transparent" />
            </AnimateIn>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[280px_minmax(0,1fr)] xl:gap-14">
          <ResourcesSidebar />

          <div className="space-y-16 sm:space-y-20 lg:space-y-24">
        <section id="blogs" className="scroll-mt-[calc(var(--header-offset)+1rem)]">
          <SectionHeading
            layout="left"
            eyebrow="Blogs"
            title={
              <>
                Trade Insights &{" "}
                <span className="text-krossland-blue">Export Guides</span>
              </>
            }
            description="In-depth articles on customs, documentation, trending exports, free trade agreements, and government benefits for Indian traders."
          />

          <div className="mt-10 grid grid-cols-1 items-start gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6">
            {blogPosts.map((post, index) => (
              <AnimateIn key={post.slug} delay={index * 60}>
                <BlogCard post={post} />
              </AnimateIn>
            ))}
          </div>
        </section>

        <section id="incoterms" className="scroll-mt-[calc(var(--header-offset)+1rem)]">
          <div className="overflow-hidden rounded-2xl border border-border-card bg-bg-card shadow-card">
            <div className="lg:grid lg:grid-cols-[1fr_1.05fr]">
              <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                <div className="flex items-center gap-3">
                  <span
                    className="h-4 w-1 rounded-full bg-krossland-orange"
                    aria-hidden="true"
                  />
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-krossland-blue">
                    Incoterms
                  </p>
                </div>
                <h2 className="mt-4 text-2xl font-extrabold leading-tight text-krossland-navy sm:text-3xl">
                  {incotermsIntro.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                  {incotermsIntro.description}
                </p>
              </div>
              <div className="relative flex min-h-[280px] items-center justify-center bg-krossland-blue/[0.04] p-4 sm:min-h-[320px] sm:p-6 lg:min-h-[380px]">
                <Image
                  src={incotermsIntro.image}
                  alt={incotermsIntro.imageAlt}
                  width={1200}
                  height={800}
                  className="h-full max-h-[340px] w-full object-contain object-center lg:max-h-[360px]"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-border-card bg-bg-secondary/80 px-4 pb-4 pt-4 sm:mt-6 sm:px-6 sm:pb-6 sm:pt-5 lg:px-7 lg:pb-7">
            <div className="relative mb-4 overflow-hidden rounded-xl border border-krossland-blue/15 bg-gradient-to-r from-krossland-navy/[0.07] via-krossland-blue/[0.08] to-krossland-orange/[0.07] px-4 py-4 sm:px-5 sm:py-5">
              <div
                className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-krossland-orange/15 blur-2xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-8 left-1/3 h-20 w-20 rounded-full bg-krossland-blue/10 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative">
                <div className="flex items-center gap-2">
                  <span
                    className="h-4 w-1 rounded-full bg-krossland-orange"
                    aria-hidden="true"
                  />
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-krossland-orange">
                    Quick Reference
                  </p>
                </div>
                <h3 className="mt-2 text-xl font-extrabold text-krossland-navy sm:text-2xl">
                  Incoterms 2020 at a Glance
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary">
                  5 key trade terms — tap each card for seller and buyer responsibilities.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {incoterms.map((term, index) => (
                <AnimateIn key={term.code} delay={index * 30} className="h-full">
                  <article className="flex h-full flex-col rounded-xl border border-border-card bg-white p-4 shadow-card transition-all hover:border-krossland-blue/30 hover:shadow-[0_8px_24px_rgba(10,27,77,0.08)] sm:p-5">
                    <div className="flex shrink-0 flex-col">
                      <div className="flex min-h-12 shrink-0 items-start justify-between gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-krossland-navy text-xs font-extrabold text-white">
                          {term.code}
                        </span>
                        <span className="line-clamp-2 rounded-full bg-krossland-blue/10 px-2.5 py-1 text-right text-[10px] font-bold uppercase leading-snug tracking-wide text-krossland-blue">
                          {term.riskTransfer}
                        </span>
                      </div>
                      <h4 className="mt-3 shrink-0 font-bold text-krossland-navy">{term.name}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                        {term.description}
                      </p>
                    </div>
                    <dl className="mt-4 shrink-0 space-y-2 border-t border-border-card pt-3 text-xs">
                      <div>
                        <dt className="font-bold text-krossland-navy">Seller</dt>
                        <dd className="mt-0.5 leading-relaxed text-text-secondary">
                          {term.sellerResponsibility}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-bold text-krossland-navy">Buyer</dt>
                        <dd className="mt-0.5 leading-relaxed text-text-secondary">
                          {term.buyerResponsibility}
                        </dd>
                      </div>
                    </dl>
                  </article>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>

        <section
          id="shipping-schedules"
          className="scroll-mt-[calc(var(--header-offset)+1rem)]"
        >
          <div className="overflow-hidden rounded-2xl border border-border-card bg-bg-card shadow-card lg:grid lg:grid-cols-2">
            <div className="relative min-h-[260px] sm:min-h-[300px]">
              <Image
                src={shippingSchedulesInfo.image}
                alt={shippingSchedulesInfo.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-krossland-navy/25 to-transparent" />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-krossland-blue">
                Shipping Schedules
              </p>
              <h2 className="mt-3 text-2xl font-extrabold text-krossland-navy sm:text-3xl">
                {shippingSchedulesInfo.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                {shippingSchedulesInfo.description}
              </p>
              <div className="mt-5 space-y-3">
                {shippingSchedulesInfo.content.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 48)}
                    className="text-sm leading-relaxed text-text-secondary"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {shippingSchedulesInfo.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-2 rounded-lg bg-krossland-blue/[0.05] px-3 py-2.5 text-xs font-medium text-krossland-navy"
                  >
                    <span className="text-krossland-orange" aria-hidden="true">
                      •
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <a
                href={contactPhoneTel}
                className="mt-6 inline-flex w-fit items-center justify-center rounded-lg bg-krossland-orange px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-hover"
              >
                Request Schedule Info
              </a>
            </div>
          </div>
        </section>

        <section id="faqs" className="scroll-mt-[calc(var(--header-offset)+1rem)]">
          <SectionHeading
            layout="left"
            eyebrow="FAQs"
            title={
              <>
                Frequently Asked{" "}
                <span className="text-krossland-blue">Questions</span>
              </>
            }
            description="Detailed answers to common questions about shipping, customs clearance, documentation, and working with KrossLand."
          />
          <div className="mt-8">
            <ResourcesFaqList items={faqItems} />
          </div>
          <div className="mt-8 rounded-2xl border border-krossland-blue/20 bg-krossland-blue/[0.05] px-5 py-6 text-center sm:px-8 sm:py-8">
            <h3 className="text-lg font-bold text-krossland-navy">Still have questions?</h3>
            <p className="mx-auto mt-2 max-w-lg text-sm text-text-secondary">
              Our logistics team is ready to help with quotes, documentation, and shipment planning.
            </p>
            <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href={primaryContactHref}
                className="inline-flex items-center justify-center rounded-lg bg-krossland-orange px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-hover"
              >
                Contact Us
              </Link>
              <a
                href={contactPhoneTel}
                className="inline-flex items-center justify-center rounded-lg border border-krossland-blue/30 bg-white px-5 py-2.5 text-sm font-semibold text-krossland-blue transition-colors hover:bg-krossland-blue/5"
              >
                Call Our Team
              </a>
            </div>
          </div>
        </section>
          </div>
        </div>
      </div>
    </div>
  );
}
