import type { Metadata } from "next";
import ServiceDetailContent from "@/components/services/detail/ServiceDetailContent";
import ServiceDetailLayout from "@/components/services/detail/ServiceDetailLayout";
import { airFreightDetail } from "@/components/services/detail/service-detail-data";

export const metadata: Metadata = {
  title: "Air Freight | KrossLand Global Logistics",
  description:
    "Fast, secure air freight with global coverage, priority handling, and end-to-end cargo management from booking to delivery.",
};

export default function AirFreightPage() {
  return (
    <div className="overflow-x-hidden">
      <main>
        <ServiceDetailLayout activeSlug="air-freight">
          <ServiceDetailContent data={airFreightDetail} />
        </ServiceDetailLayout>
      </main>
    </div>
  );
}
