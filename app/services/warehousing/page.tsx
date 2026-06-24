import type { Metadata } from "next";
import ServiceDetailContent from "@/components/services/detail/ServiceDetailContent";
import ServiceDetailLayout from "@/components/services/detail/ServiceDetailLayout";
import { warehousingDetail } from "@/components/services/detail/service-detail-data";

export const metadata: Metadata = {
  title: "Warehousing | KrossLand Global Logistics",
  description:
    "Secure bonded and non-bonded warehousing with inventory management, pick & pack, and order fulfilment services.",
};

export default function WarehousingPage() {
  return (
    <div className="overflow-x-hidden">
      <main>
        <ServiceDetailLayout activeSlug="warehousing">
          <ServiceDetailContent data={warehousingDetail} />
        </ServiceDetailLayout>
      </main>
    </div>
  );
}
