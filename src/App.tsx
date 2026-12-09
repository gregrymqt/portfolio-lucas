import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SincroShopSection } from './components/SincroShopSection';
import { AboutSection } from './components/AboutSection';
import { ServicesProjectsSection } from './components/ServicesProjectsSection';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-[var(--bg-base)] text-[var(--text-primary)]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <SincroShopSection />
        <AboutSection />
        <ServicesProjectsSection />
      </main>
      <ContactFooter />
    </div>
  );
}

export default App;
