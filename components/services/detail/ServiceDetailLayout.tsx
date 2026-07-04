import Image from "next/image";
import ServiceRouteScroll from "./ServiceRouteScroll";
import ServiceSidebar from "./ServiceSidebar";

type ServiceDetailLayoutProps = {
  activeSlug: string;
  children: React.ReactNode;
};

export default function ServiceDetailLayout({
  activeSlug,
  children,
}: ServiceDetailLayoutProps) {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <Image
          src="/images/map.png"
          alt=""
          fill
          className="object-contain object-center opacity-[0.12]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-white/92" />
      </div>

      <div className="relative mx-auto max-w-[90rem] px-3 pb-6 sm:px-4 sm:pb-8 lg:px-4 lg:pb-9">
        <ServiceRouteScroll />

        <div className="flex flex-col gap-5 lg:grid lg:grid-cols-[minmax(280px,300px)_minmax(0,1fr)] lg:items-start lg:gap-0 xl:grid-cols-[minmax(300px,320px)_minmax(0,1fr)]">
          <ServiceSidebar activeSlug={activeSlug} />

          <div
            id="service-detail-content"
            className="relative min-w-0 scroll-mt-[var(--header-offset)] overflow-x-hidden lg:border-l lg:border-krossland-orange/30 lg:pl-6 xl:pl-8"
          >
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-krossland-orange via-krossland-orange/70 to-krossland-orange/40"
              aria-hidden="true"
            />

            <div className="relative z-10 px-3 pb-4 pt-0 sm:px-4 sm:pb-5 lg:px-5 lg:pb-6 xl:px-6">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
