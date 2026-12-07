import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { TeleatendimentoSection } from './components/TeleatendimentoSection';
import { ApproachSection } from './components/ApproachSection';
import { FaqAndContactSection } from './components/FaqAndContactSection';
import { Footer } from './components/Footer';
import { LegalDocumentType, LegalModal } from './components/LegalModal';

export default function App() {
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocumentType>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F1] text-[#1C1B19]">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <PortfolioSection />
        <TeleatendimentoSection />
        <ApproachSection />
        <FaqAndContactSection />
      </main>

      <Footer onOpenLegal={setActiveLegalDoc} />

      <LegalModal
        documentType={activeLegalDoc}
        onClose={() => setActiveLegalDoc(null)}
      />
    </div>
  );
}
