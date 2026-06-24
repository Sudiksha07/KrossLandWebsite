import type { Metadata } from "next";
import ServiceDetailContent from "@/components/services/detail/ServiceDetailContent";
import ServiceDetailLayout from "@/components/services/detail/ServiceDetailLayout";
import { projectHandlingDetail } from "@/components/services/detail/service-detail-data";

export const metadata: Metadata = {
  title: "Project Handling | KrossLand Global Logistics",
  description:
    "Specialized project cargo logistics for heavy, oversized, and complex shipments with end-to-end planning and execution.",
};

export default function ProjectHandlingPage() {
  return (
    <div className="overflow-x-hidden">
      <main>
        <ServiceDetailLayout activeSlug="project-handling">
          <ServiceDetailContent data={projectHandlingDetail} />
        </ServiceDetailLayout>
      </main>
    </div>
  );
}
