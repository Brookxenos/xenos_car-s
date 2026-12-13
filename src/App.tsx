import {useState} from 'react';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {FleetSection} from './components/FleetSection';
import {ServicesSection} from './components/ServicesSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {type InquiryMode} from './data/xenosData';

export default function App() {
  const [inquiryMode, setInquiryMode] = useState<InquiryMode>('rent');
  const [preselectedSubject, setPreselectedSubject] = useState('');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleInquiryTrigger = (mode: InquiryMode, subject = '') => {
    setInquiryMode(mode);
    if (subject) {
      setPreselectedSubject(subject);
    }
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#050507] text-[#F4F4F6]">
      <Header onBookRepairClick={() => handleInquiryTrigger('repair')} />
      <main>
        <HeroSection
          onViewFleet={() => scrollToSection('fleet')}
          onQuickAction={(mode) => handleInquiryTrigger(mode)}
        />
        <FleetSection
          onRentVehicle={(vehicleName) => handleInquiryTrigger('rent', vehicleName)}
          onBuyVehicle={(vehicleName) => handleInquiryTrigger('buy', vehicleName)}
        />
        <ServicesSection
          onBookRepairService={(serviceTitle) => handleInquiryTrigger('repair', serviceTitle)}
        />
        <ContactSection
          inquiryMode={inquiryMode}
          onModeChange={setInquiryMode}
          preselectedSubject={preselectedSubject}
        />
      </main>
      <Footer />
    </div>
  );
}
