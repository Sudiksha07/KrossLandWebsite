import type { Metadata } from "next";
import ServiceDetailContent from "@/components/services/detail/ServiceDetailContent";
import ServiceDetailLayout from "@/components/services/detail/ServiceDetailLayout";
import { oceanFreightDetail } from "@/components/services/detail/service-detail-data";

export const metadata: Metadata = {
  title: "Ocean Freight | KrossLand Global Logistics",
  description:
    "Reliable FCL & LCL ocean freight with global port coverage, real-time tracking, and end-to-end port-to-port logistics.",
};

export default function OceanFreightPage() {
  return (
    <div className="overflow-x-hidden">
      <main>
        <ServiceDetailLayout activeSlug="ocean-freight">
          <ServiceDetailContent data={oceanFreightDetail} />
        </ServiceDetailLayout>
      </main>
    </div>
  );
}
