import { useCallback, useState } from 'react';
import AboutSection from './components/AboutSection';
import AuroraPrismStage from './components/AuroraPrismStage';
import EventsShowcase from './components/EventsShowcase';
import FloatingHudWidgets from './components/FloatingHudWidgets';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import MagneticCursor from './components/MagneticCursor';
import MarqueeTicker from './components/MarqueeTicker';
import Navbar from './components/Navbar';
import NeonBlasterModal from './components/NeonBlasterModal';
import PassesSection from './components/PassesSection';
import RegistrationModal from './components/RegistrationModal';
import RetroArcadeZone from './components/RetroArcadeZone';
import ScheduleSection from './components/ScheduleSection';
import ScrollProgressLaser from './components/ScrollProgressLaser';
import WarpTransitionOverlay from './components/WarpTransitionOverlay';
import { REGISTRATION_OPTIONS, type AuraTheme } from './data/festivalData';
import { synthAudio } from './utils/synthAudio';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isArcadeOpen, setIsArcadeOpen] = useState(false);
  const [selectedRegistration, setSelectedRegistration] = useState<string>(
    REGISTRATION_OPTIONS.passes[1],
  );
  const [auraTheme, setAuraTheme] = useState<AuraTheme>('cyan-lime');
  const [warpKey, setWarpKey] = useState(0);

  const handleOpenRegister = useCallback((defaultSelection?: string) => {
    if (defaultSelection) {
      setSelectedRegistration(defaultSelection);
    }
    setIsModalOpen(true);
  }, []);

  const handleToggleAuraTheme = useCallback(() => {
    setAuraTheme((prev) => (prev === 'cyan-lime' ? 'magenta-violet' : 'cyan-lime'));
  }, []);

  const handleNavigateSection = useCallback((sectionId: string) => {
    setWarpKey((prev) => prev + 1);
    synthAudio.playWarpChime();

    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div
      data-aura={auraTheme}
      className="relative min-h-screen bg-[#040308] text-[#F4F6FB]"
    >
      {/* Continuous Scroll-Progress Laser Line fixed at top viewport edge */}
      <ScrollProgressLaser auraTheme={auraTheme} />

      {/* Custom Magnetic Ring Cursor on Desktop */}
      <MagneticCursor auraTheme={auraTheme} />

      {/* Warp-Speed HUD Scanline Transition Flash */}
      <WarpTransitionOverlay warpKey={warpKey} auraTheme={auraTheme} />

      {/* Multi-depth Lerp Parallax Aurora Plasma & 3D Rings + Film-Grain Noise */}
      <AuroraPrismStage auraTheme={auraTheme} />

      <div className="relative z-10">
        <Navbar
          auraTheme={auraTheme}
          onNavigateSection={handleNavigateSection}
          onOpenRegister={handleOpenRegister}
        />

        <main>
          <HeroSection
            auraTheme={auraTheme}
            onOpenRegister={handleOpenRegister}
            onExploreLineup={() => handleNavigateSection('lineup')}
          />
          <MarqueeTicker auraTheme={auraTheme} />
          <AboutSection />
          <EventsShowcase onRegisterEvent={handleOpenRegister} />
          <RetroArcadeZone onLaunchArcadeGame={() => setIsArcadeOpen(true)} />
          <ScheduleSection onRegisterEvent={handleOpenRegister} />
          <PassesSection onSelectPass={handleOpenRegister} />
        </main>

        <Footer
          onNavigateSection={handleNavigateSection}
          onOpenRegister={handleOpenRegister}
        />
      </div>

      {/* 3 Floating Spatial HUD Windows */}
      <FloatingHudWidgets
        auraTheme={auraTheme}
        onToggleAuraTheme={handleToggleAuraTheme}
        onOpenRegister={handleOpenRegister}
      />

      {/* Playable 8-Bit Arcade Cabinet Modal */}
      <NeonBlasterModal
        isOpen={isArcadeOpen}
        onClose={() => setIsArcadeOpen(false)}
      />

      {/* Digital Cyber-Ticket Registration Modal */}
      <RegistrationModal
        isOpen={isModalOpen}
        defaultSelection={selectedRegistration}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
