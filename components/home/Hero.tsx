import Link from "next/link";
import HeroImage from "./HeroImage";
import HeroStats from "./HeroStats";

function GlobeIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="m10 8 6 4-6 4V8z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-8 pt-4 sm:pb-14 sm:pt-6 lg:pb-20 lg:pt-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:gap-6 lg:grid lg:grid-cols-[minmax(0,400px)_1fr] lg:items-center lg:gap-6">
          <div className="relative z-20 order-1 w-full max-w-[400px] text-left lg:col-start-1 lg:row-start-1">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-krossland-orange/40 bg-white/80 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-wider text-krossland-blue sm:mb-5 sm:px-4 sm:text-xs">
              <GlobeIcon />
              Worldwide Import &amp; Export
            </div>

            <h1 className="text-[1.85rem] font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              <span className="block text-krossland-navy lg:inline">Your Cargo, </span>
              <span className="block text-krossland-orange lg:inline">Delivered </span>
              <span className="block text-krossland-blue lg:inline">Anywhere </span>
              <span className="block text-krossland-navy lg:inline">on Earth</span>
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:mt-4 sm:text-[15px]">
              End-to-end freight forwarding, customs clearance &amp; supply chain
              solutions — trusted by 1,200+ businesses across India and the world.
            </p>

            <div className="mt-6 flex w-full flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 lg:w-auto">
              <Link
                href="/#contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-krossland-orange px-4 py-3 text-sm font-semibold text-white shadow-card transition-colors hover:bg-orange-hover sm:w-auto sm:px-5 sm:py-2.5"
              >
                Get Free Quote
                <SendIcon />
              </Link>
            </div>
          </div>

          <div className="order-2 lg:col-start-2 lg:row-start-1">
            <HeroImage />
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-6 sm:mt-6 lg:-mt-10">
        <HeroStats />
      </div>
    </section>
  );
}
