import { useState } from 'react';
import {
  Sparkles,
  Volume2,
  VolumeX,
  BookOpen,
  Menu,
  X,
  Palette,
  Compass,
  Cpu,
  Layers,
  Fingerprint,
  Calendar,
} from 'lucide-react';
import { ThemeConfig, ThemeColor } from '../types';
import { soundEngine } from '../utils/audio';

interface NavbarProps {
  currentTheme: ThemeConfig;
  themes: Record<ThemeColor, ThemeConfig>;
  onSelectTheme: (theme: ThemeConfig) => void;
  onOpenGuide: () => void;
  onOpenPass: () => void;
  scrollPercent: number;
}

export function Navbar({
  currentTheme,
  themes,
  onSelectTheme,
  onOpenGuide,
  onOpenPass,
  scrollPercent,
}: NavbarProps) {
  const [audioActive, setAudioActive] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);

  const toggleAudio = () => {
    const state = soundEngine.toggle();
    setAudioActive(state);
  };

  const navLinks = [
    { label: 'Hero', href: '#hero', icon: Compass },
    { label: 'Technologies', href: '#tech', icon: Cpu },
    { label: 'Dimensions', href: '#scroll-3d', icon: Layers },
    { label: 'Touch 3D', href: '#interactive', icon: Fingerprint },
    { label: 'Timeline', href: '#timeline', icon: Calendar },
  ];

  const handleLinkClick = () => {
    soundEngine.playClick();
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#070a12]/80 backdrop-blur-md border-b border-slate-800/80 transition-colors">
      {/* Dynamic Scroll Progress Bar along bottom of navbar */}
      <div
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-500 transition-all duration-150"
        style={{ width: `${scrollPercent}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#hero"
          onClick={() => soundEngine.playHover()}
          className="flex items-center space-x-2.5 group"
        >
          <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform shadow-[0_0_15px_rgba(6,182,212,0.3)]">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-extrabold tracking-widest text-white text-base">
                TECHFEST
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                IIT BOMBAY
              </span>
            </div>
            <span className="text-[10px] text-slate-400 block tracking-wider uppercase">
              Beyond Dimensions 3D
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={handleLinkClick}
                onMouseEnter={() => soundEngine.playHover()}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-cyan-300 hover:bg-slate-800/50 transition-all"
              >
                <Icon className="w-3.5 h-3.5 opacity-70" />
                <span>{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Action Controls */}
        <div className="hidden sm:flex items-center space-x-2.5">
          {/* Theme Palette Switcher */}
          <div className="relative">
            <button
              onClick={() => {
                soundEngine.playClick();
                setThemeDropdownOpen(!themeDropdownOpen);
              }}
              className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700/80 text-xs text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
              title="Change 3D Neon Color Theme"
            >
              <Palette className="w-3.5 h-3.5 text-cyan-400" />
              <span className="capitalize">{currentTheme.name}</span>
            </button>

            {themeDropdownOpen && (
              <div className="absolute right-0 mt-2 w-44 bg-[#090d16] border border-slate-700 rounded-xl shadow-2xl p-1.5 z-50">
                <div className="text-[10px] font-mono text-slate-400 uppercase px-2 py-1">
                  Select Theme Matrix
                </div>
                {Object.values(themes).map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      soundEngine.playHover();
                      onSelectTheme(t);
                      setThemeDropdownOpen(false);
                    }}
                    className={`w-full flex items-center space-x-2 px-2 py-1.5 rounded-lg text-xs transition-colors ${
                      currentTheme.id === t.id
                        ? 'bg-slate-800 text-white font-semibold'
                        : 'text-slate-400 hover:text-white hover:bg-slate-850'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: t.primary }}
                    />
                    <span>{t.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sound Synthesizer Toggle */}
          <button
            onClick={toggleAudio}
            className={`p-2 rounded-lg border text-xs transition-all flex items-center justify-center ${
              audioActive
                ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.3)]'
                : 'bg-slate-900 border-slate-700/80 text-slate-400 hover:text-slate-200'
            }`}
            title={audioActive ? 'Audio FX Enabled (Click to Mute)' : 'Enable Futuristic Sci-Fi Audio FX'}
          >
            {audioActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Learn 3D Guide Modal Trigger */}
          <button
            onClick={() => {
              soundEngine.playClick();
              onOpenGuide();
            }}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-purple-500/15 border border-purple-500/30 hover:border-purple-400/60 text-xs font-semibold text-purple-300 transition-all shadow-sm"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Learn 3D Code</span>
          </button>

          {/* Enter Techfest Pass Button */}
          <button
            onClick={() => {
              soundEngine.playClick();
              onOpenPass();
            }}
            className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)]"
          >
            <span>Enter Pass</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center space-x-2">
          <button
            onClick={toggleAudio}
            className="p-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-300"
          >
            {audioActive ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-300"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-4 pt-3 pb-6 bg-[#070a12] border-b border-slate-800 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex items-center space-x-2 p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300"
                >
                  <Icon className="w-4 h-4 text-cyan-400" />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenGuide();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-purple-500/20 border border-purple-500/40 text-purple-300 text-xs font-bold"
            >
              <BookOpen className="w-4 h-4" />
              <span>Open 3D Learning Guide</span>
            </button>
            <button
              onClick={() => {
                onOpenPass();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 rounded-xl bg-cyan-500 text-slate-950 text-xs font-extrabold shadow-md"
            >
              Get Techfest 3D Pass
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
