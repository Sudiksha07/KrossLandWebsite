import SectionHeading from "@/components/ui/SectionHeading";

type ServicesHeroProps = {
  embedded?: boolean;
};

export default function ServicesHero({ embedded = false }: ServicesHeroProps) {
  return (
    <section className="pt-10 pb-10 sm:pt-14 sm:pb-16 lg:pt-10 lg:pb-8">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          as={embedded ? "h2" : "h1"}
          layout="center"
          eyebrow="What we offer"
          title={
            <>
              All Your Logistics Needs,{" "}
              <span className="text-krossland-blue">One Trusted Partner</span>
            </>
          }
          description="From first mile to last mile — complete import, export & supply chain management with full transparency."
        />
      </div>
    </section>
  );
}
