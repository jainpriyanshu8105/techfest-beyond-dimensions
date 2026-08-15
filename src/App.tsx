import { useState, useEffect } from 'react';
import { ThemeConfig, ThemeColor } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TechnologySection } from './components/TechnologySection';
import { ScrollSection } from './components/ScrollSection';
import { InteractiveObject } from './components/InteractiveObject';
import { Timeline } from './components/Timeline';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
import { LearningGuideModal } from './components/LearningGuideModal';
import { AmbassadorPassModal } from './components/AmbassadorPassModal';

const THEMES: Record<ThemeColor, ThemeConfig> = {
  cyan: {
    id: 'cyan',
    name: 'Neon Cyan',
    primary: '#06b6d4',
    glow: 'rgba(6, 182, 212, 0.4)',
    accent: '#38bdf8',
    bgGrad: 'from-[#050811] via-[#070b16] to-[#04060c]',
    threeColor: '#38bdf8',
    threeEmissive: '#0284c7',
  },
  purple: {
    id: 'purple',
    name: 'Cyber Violet',
    primary: '#a855f7',
    glow: 'rgba(168, 85, 247, 0.4)',
    accent: '#c084fc',
    bgGrad: 'from-[#0a0514] via-[#0d071a] to-[#05020a]',
    threeColor: '#c084fc',
    threeEmissive: '#7e22ce',
  },
  emerald: {
    id: 'emerald',
    name: 'Quantum Emerald',
    primary: '#10b981',
    glow: 'rgba(16, 185, 129, 0.4)',
    accent: '#34d399',
    bgGrad: 'from-[#040e0b] via-[#061511] to-[#020705]',
    threeColor: '#34d399',
    threeEmissive: '#059669',
  },
  amber: {
    id: 'amber',
    name: 'Solar Flare',
    primary: '#f59e0b',
    glow: 'rgba(245, 158, 11, 0.4)',
    accent: '#fbbf24',
    bgGrad: 'from-[#120a03] via-[#170e04] to-[#080401]',
    threeColor: '#fbbf24',
    threeEmissive: '#d97706',
  },
};

export default function App() {
  const [currentTheme, setCurrentTheme] = useState<ThemeConfig>(THEMES.cyan);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isPassOpen, setIsPassOpen] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);

  // Global window scroll progress tracking for Navbar indicator
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollPercent((window.scrollY / totalScroll) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleExploreClick = () => {
    const el = document.getElementById('tech');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#04060c] text-slate-100 selection:bg-cyan-500 selection:text-slate-950 font-sans antialiased overflow-x-hidden">
      {/* Top Navbar */}
      <Navbar
        currentTheme={currentTheme}
        themes={THEMES}
        onSelectTheme={setCurrentTheme}
        onOpenGuide={() => setIsGuideOpen(true)}
        onOpenPass={() => setIsPassOpen(true)}
        scrollPercent={scrollPercent}
      />

      {/* 1. Hero Section — Enter the Third Dimension */}
      <Hero theme={currentTheme} onExploreClick={handleExploreClick} />

      {/* 2. 3D Technology Section — Explore the Technology */}
      <TechnologySection theme={currentTheme} />

      {/* 3. Scroll-Based 3D Section — Dimensions in Motion */}
      <ScrollSection theme={currentTheme} />

      {/* 4. Interactive 3D Object Section — Touch the Future */}
      <InteractiveObject theme={currentTheme} />

      {/* 5. Future Timeline — 2026 → 2030 → 2040 → 2050 */}
      <Timeline theme={currentTheme} />

      {/* 6. Final CTA — Ready to Explore the Future? */}
      <CTASection
        theme={currentTheme}
        onEnterClick={() => setIsPassOpen(true)}
      />

      {/* Footer */}
      <Footer onOpenGuide={() => setIsGuideOpen(true)} />

      {/* Educational 3D Learning Guide Modal */}
      <LearningGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />

      {/* Techfest 3D Digital Access Pass Modal */}
      <AmbassadorPassModal
        isOpen={isPassOpen}
        onClose={() => setIsPassOpen(false)}
        color={currentTheme.threeColor}
      />
    </div>
  );
}
