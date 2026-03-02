import { Toaster } from "@/components/ui/sonner";
import { useCallback, useState } from "react";
import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { DestinationsSection } from "./components/DestinationsSection";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { HotelsSection } from "./components/HotelsSection";
import { InquiryModal } from "./components/InquiryModal";
import { Navbar } from "./components/Navbar";
import { PackagesSection } from "./components/PackagesSection";
import { RentalsSection } from "./components/RentalsSection";
import { ServicesSection } from "./components/ServicesSection";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [defaultServiceType, setDefaultServiceType] = useState("");

  const openModal = useCallback((serviceType: string) => {
    setDefaultServiceType(serviceType);
    setModalOpen(true);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main>
        <HeroSection
          onExplorePackages={() => scrollToSection("packages")}
          onBookRental={() => scrollToSection("rentals")}
        />
        <ServicesSection />
        <PackagesSection onBook={(serviceType) => openModal(serviceType)} />
        <DestinationsSection />
        <RentalsSection onBook={(serviceType) => openModal(serviceType)} />
        <HotelsSection onBook={(serviceType) => openModal(serviceType)} />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />

      <InquiryModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        defaultServiceType={defaultServiceType}
      />

      <Toaster richColors position="top-right" />
    </div>
  );
}
