import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { EducationAndMediaSection } from './components/EducationAndMediaSection';
import { HeroSection } from './components/HeroSection';
import { InteractiveCursor } from './components/InteractiveCursor';
import { Navbar } from './components/Navbar';
import { PortfolioAIWidget } from './components/PortfolioAIWidget';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { FontPreset, ScrollProgressHUD } from './components/ScrollProgressHUD';
import { SceneTheme, ScrollScene3D } from './components/ScrollScene3D';
import { ServicesSection } from './components/ServicesSection';
import { TechMarquee } from './components/TechMarquee';
import { PORTFOLIO_PROFILE } from './data/portfolioData';

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [sceneTheme, setSceneTheme] = useState<SceneTheme>('cyber');
  const [fontPreset, setFontPreset] = useState<FontPreset>('poppins');
  const [warpBoost, setWarpBoost] = useState(false);

  return (
    <div
      data-font={fontPreset}
      className="relative min-h-screen bg-[#04060c] text-slate-100"
    >
      <InteractiveCursor />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 grid-bg opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 noise-overlay"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,240,255,0.14),transparent_52%),radial-gradient(ellipse_at_bottom_left,rgba(139,92,246,0.14),transparent_52%)]"
      />

      <ScrollScene3D theme={sceneTheme} warpBoost={warpBoost} />

      <ScrollProgressHUD
        theme={sceneTheme}
        onChangeTheme={setSceneTheme}
        fontPreset={fontPreset}
        onChangeFont={setFontPreset}
        warpBoost={warpBoost}
        onToggleWarp={() => setWarpBoost((prev) => !prev)}
      />

      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main className="relative z-10">
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <TechMarquee />
        <ServicesSection />
        <ProjectsSection />
        <EducationAndMediaSection />
        <ContactSection />
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-slate-950/75 py-8 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p className="font-medium">
            © {new Date().getFullYear()} {PORTFOLIO_PROFILE.name} · Co-Founder @ Rudraalab
          </p>
          <div className="flex items-center gap-5 font-mono text-xs sm:text-sm">
            <a
              href={`mailto:${PORTFOLIO_PROFILE.email}`}
              className="transition hover:text-cyan-300"
            >
              {PORTFOLIO_PROFILE.email}
            </a>
            <a
              href={`tel:${PORTFOLIO_PROFILE.phoneRaw}`}
              className="transition hover:text-cyan-300"
            >
              {PORTFOLIO_PROFILE.phoneDisplay}
            </a>
          </div>
        </div>
      </footer>

      <PortfolioAIWidget
        onOpenResume={() => setResumeOpen(true)}
        onChangeTheme={setSceneTheme}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
