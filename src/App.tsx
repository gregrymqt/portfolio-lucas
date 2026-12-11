import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StackStripSection } from './components/StackStripSection';
import { ProjectsBentoSection } from './components/ProjectsBentoSection';
import { SpecialtiesSection } from './components/SpecialtiesSection';
import { AboutContactSection } from './components/AboutContactSection';
import { Footer } from './components/Footer';

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[var(--bg-base)] text-[var(--text-primary)]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--accent-primary-fg)]"
      >
        Pular para o conteúdo principal
      </a>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main id="conteudo-principal" className="flex-1">
        <HeroSection />
        <StackStripSection />
        <ProjectsBentoSection />
        <SpecialtiesSection />
        <AboutContactSection />
      </main>
      <Footer theme={theme} onToggleTheme={toggleTheme} />
    </div>
  );
}

export default App;
