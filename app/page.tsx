import AboutSection from "@/components/about/AboutSection";
import ContactSection from "@/components/contact/ContactSection";
import Hero from "@/components/home/Hero";
import IndustriesSection from "@/components/industries/IndustriesSection";
import ProcessSection from "@/components/process/ProcessSection";
import ServicesSection from "@/components/services/ServicesSection";
import WhyChooseUsSection from "@/components/why-choose-us/WhyChooseUsSection";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-hero">
      <Hero />
      <ServicesSection embedded />
      <ProcessSection />
      <IndustriesSection />
      <WhyChooseUsSection />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
