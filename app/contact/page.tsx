import type { Metadata } from "next";
import ContactPage from "@/components/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact Us | KrossLand Global Logistics",
  description:
    "Request a freight quote for ocean, air, road, customs, and warehousing. Average response time: 30 minutes.",
};

export default function Contact() {
  return (
    <main>
      <ContactPage />
    </main>
  );
}
