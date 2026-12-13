import {useState} from 'react';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {ServicesSection} from './components/ServicesSection';
import {FleetSection} from './components/FleetSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';

export default function App() {
  const [preselectedOption, setPreselectedOption] = useState('');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleReserveIntent = (itemTitle: string) => {
    setPreselectedOption(itemTitle);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#050507] text-[#F4F4F6]">
      <Header onReserveClick={() => scrollToSection('contact')} />
      <main>
        <HeroSection onExploreClick={() => scrollToSection('fleet')} />
        <ServicesSection onBookService={(serviceTitle) => handleReserveIntent(serviceTitle)} />
        <FleetSection onReserveVehicle={(vehicleName) => handleReserveIntent(vehicleName)} />
        <ContactSection preselectedOption={preselectedOption} />
      </main>
      <Footer />
    </div>
  );
}
