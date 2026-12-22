import { useState } from 'react';
import { AreasAndFaqSection } from './components/AreasAndFaqSection';
import { ComparisonSlider } from './components/ComparisonSlider';
import { Footer } from './components/Footer';
import { HeroSlider } from './components/HeroSlider';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { QuoteSection } from './components/QuoteSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { SERVICES } from './data/siteContent';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);

  const navigateToQuote = (serviceName?: string) => {
    if (serviceName) {
      setSelectedService(serviceName);
    }
    const target = document.getElementById('quote');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#455459]">
      <Navbar onQuoteClick={navigateToQuote} />
      <main>
        <HeroSlider onQuoteClick={navigateToQuote} />
        <ServicesSection onSelectServiceForQuote={navigateToQuote} />
        <ProcessSection />
        <ComparisonSlider />
        <ReviewsSection />
        <AreasAndFaqSection />
        <QuoteSection preselectedService={selectedService} />
      </main>
      <Footer />
    </div>
  );
}
