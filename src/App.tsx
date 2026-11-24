import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { FinancialHorizons } from "./components/FinancialHorizons";
import { MarketProblems } from "./components/MarketProblems";
import { ValueProposition } from "./components/ValueProposition";
import { MarketOpportunity } from "./components/MarketOpportunity";
import { About } from "./components/About";
import { Platform } from "./components/Platform";
import { HowItWorks } from "./components/HowItWorks";
import { Pricing } from "./components/Pricing";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import { PilotModal } from "./components/PilotModal";
import { PrivacyModal } from "./components/modals/PrivacyModal";
import { TermsModal } from "./components/modals/TermsModal";
import { ScrollToTop } from "./components/ScrollToTop";

export function App() {
  const [isPilotModalOpen, setIsPilotModalOpen] = useState(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);

  const handleOpenPilot = () => setIsPilotModalOpen(true);
  const handleClosePilot = () => setIsPilotModalOpen(false);

  const handleOpenPrivacy = () => setIsPrivacyModalOpen(true);
  const handleClosePrivacy = () => setIsPrivacyModalOpen(false);

  const handleOpenTerms = () => setIsTermsModalOpen(true);
  const handleCloseTerms = () => setIsTermsModalOpen(false);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-teal-500 selection:text-white flex flex-col">
      {/* Header & Sticky Navigation */}
      <Header onRequestPilot={handleOpenPilot} />

      <main className="flex-grow">
        {/* 1. Home Section */}
        <Hero onRequestPilot={handleOpenPilot} />
        <FinancialHorizons />
        <MarketProblems />
        <ValueProposition />
        <MarketOpportunity />

        {/* 2. About Section */}
        <About />

        {/* 3. Platform Section */}
        <Platform />

        {/* 4. How It Works Section */}
        <HowItWorks />

        {/* 5. Market Pricing Section */}
        <Pricing onRequestPilot={handleOpenPilot} />

        {/* 6. FAQ Section */}
        <FAQ />
      </main>

      {/* 7. Footer Section */}
      <Footer
        onRequestPilot={handleOpenPilot}
        onOpenPrivacy={handleOpenPrivacy}
        onOpenTerms={handleOpenTerms}
      />

      {/* Reusable Modals */}
      <PilotModal isOpen={isPilotModalOpen} onClose={handleClosePilot} />
      <PrivacyModal isOpen={isPrivacyModalOpen} onClose={handleClosePrivacy} />
      <TermsModal isOpen={isTermsModalOpen} onClose={handleCloseTerms} />

      {/* Floating Scroll to Top */}
      <ScrollToTop />
    </div>
  );
}

export default App;
