import type { Metadata } from "next";
import ResourcesPage from "@/components/resources/ResourcesPage";

export const metadata: Metadata = {
  title: "Resources | KrossLand Global Logistics",
  description:
    "Logistics guides, export blogs, incoterms, container types, shipping schedules, and FAQs for Indian importers and exporters.",
};

export default function Resources() {
  return (
    <main>
      <ResourcesPage />
    </main>
  );
}
