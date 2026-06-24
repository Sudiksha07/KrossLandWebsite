import type { Metadata } from "next";
import ServiceDetailContent from "@/components/services/detail/ServiceDetailContent";
import ServiceDetailLayout from "@/components/services/detail/ServiceDetailLayout";
import { internationalCourierDetail } from "@/components/services/detail/service-detail-data";

export const metadata: Metadata = {
  title: "International Courier | KrossLand Global Logistics",
  description:
    "Fast worldwide courier services with express and standard delivery, door-to-door tracking, and customs support.",
};

export default function InternationalCourierPage() {
  return (
    <div className="overflow-x-hidden">
      <main>
        <ServiceDetailLayout activeSlug="international-courier">
          <ServiceDetailContent data={internationalCourierDetail} />
        </ServiceDetailLayout>
      </main>
    </div>
  );
}
