import type { Metadata } from "next";
import ServiceDetailContent from "@/components/services/detail/ServiceDetailContent";
import ServiceDetailLayout from "@/components/services/detail/ServiceDetailLayout";
import { customsClearanceDetail } from "@/components/services/detail/service-detail-data";

export const metadata: Metadata = {
  title: "Customs Clearance | KrossLand Global Logistics",
  description:
    "Expert import/export documentation, duty management, and full regulatory compliance for faster customs clearance.",
};

export default function CustomsClearancePage() {
  return (
    <div className="overflow-x-hidden">
      <main>
        <ServiceDetailLayout activeSlug="customs-clearance">
          <ServiceDetailContent data={customsClearanceDetail} />
        </ServiceDetailLayout>
      </main>
    </div>
  );
}
