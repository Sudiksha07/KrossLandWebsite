import type { Metadata } from "next";
import ServiceDetailContent from "@/components/services/detail/ServiceDetailContent";
import ServiceDetailLayout from "@/components/services/detail/ServiceDetailLayout";
import { roadTransportDetail } from "@/components/services/detail/service-detail-data";

export const metadata: Metadata = {
  title: "Road Transport | KrossLand Global Logistics",
  description:
    "Cross-border trucking and last-mile road freight with GPS tracking, secure handling, and end-to-end delivery across major trade routes.",
};

export default function RoadTransportPage() {
  return (
    <div className="overflow-x-hidden">
      <main>
        <ServiceDetailLayout activeSlug="road-transport">
          <ServiceDetailContent data={roadTransportDetail} />
        </ServiceDetailLayout>
      </main>
    </div>
  );
}
