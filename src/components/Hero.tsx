import { ArrowRight, Sparkles, MousePointer, Cpu, Compass, Layers } from 'lucide-react';
import { HeroScene } from './3d/HeroScene';
import { ThemeConfig } from '../types';
import { soundEngine } from '../utils/audio';

interface HeroProps {
  theme: ThemeConfig;
  onExploreClick: () => void;
}

export function Hero({ theme, onExploreClick }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center pt-20 pb-12 overflow-hidden bg-gradient-to-b from-[#050811] via-[#070b16] to-[#04060c]"
    >
      {/* Background Ambient Glow Orbs */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full blur-[140px] opacity-25 pointer-events-none transition-colors duration-700"
        style={{ backgroundColor: theme.primary }}
      />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Main 3D Canvas Canvas Container in Background/Center */}
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <HeroScene
          themeColor={theme.threeColor}
          themeEmissive={theme.threeEmissive}
        />
      </div>

      {/* Foreground Hero Content Overlay */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center flex flex-col items-center pointer-events-none">
        {/* Top Badges */}
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-cyan-300 text-xs font-semibold backdrop-blur-md mb-6 shadow-[0_0_20px_rgba(6,182,212,0.2)] pointer-events-auto">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>IIT Bombay College Ambassador Program — Task 2</span>
        </div>

        {/* Hero Headings */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white uppercase leading-none">
          <span className="block drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
            TECHFEST
          </span>
          <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-200 to-purple-400 font-extrabold tracking-wider">
            BEYOND DIMENSIONS
          </span>
        </h1>

        {/* Tagline */}
        <p className="mt-4 text-xs sm:text-sm md:text-base font-mono tracking-widest text-cyan-300 uppercase font-semibold">
          ENTER THE THIRD DIMENSION OF TECHNOLOGY
        </p>

        {/* Short Description */}
        <p className="mt-4 max-w-2xl text-sm sm:text-base text-slate-300 font-normal leading-relaxed bg-black/30 p-3 rounded-xl backdrop-blur-sm border border-slate-800/40">
          Step into an interactive world where technology, creativity and imagination meet.
          Explore real-time WebGL geometry, physics-responsive gyroscopes, and scroll-driven dimensions.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 pointer-events-auto">
          <button
            onClick={() => {
              soundEngine.playClick();
              onExploreClick();
            }}
            className="group flex items-center space-x-2.5 px-8 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-all shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] transform hover:-translate-y-0.5"
          >
            <span>EXPLORE</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href="#interactive"
            onClick={() => soundEngine.playClick()}
            className="flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-sm transition-all backdrop-blur-md hover:border-cyan-500/50"
          >
            <MousePointer className="w-4 h-4 text-cyan-400" />
            <span>INTERACT WITH 3D</span>
          </a>
        </div>

        {/* Interactive Indicator Pills */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-xl w-full pointer-events-auto">
          <div className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm text-left">
            <MousePointer className="w-4 h-4 text-cyan-400 shrink-0" />
            <div>
              <div className="text-[11px] font-bold text-white">Cursor Reactive</div>
              <div className="text-[10px] text-slate-400">Tilts with mouse</div>
            </div>
          </div>

          <div className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm text-left">
            <Cpu className="w-4 h-4 text-purple-400 shrink-0" />
            <div>
              <div className="text-[11px] font-bold text-white">Click Energy Pulse</div>
              <div className="text-[10px] text-slate-400">Triggers shockwave</div>
            </div>
          </div>

          <div className="col-span-2 sm:col-span-1 flex items-center space-x-2 px-3 py-2 rounded-xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm text-left">
            <Layers className="w-4 h-4 text-sky-400 shrink-0" />
            <div>
              <div className="text-[11px] font-bold text-white">Three.js WebGL</div>
              <div className="text-[10px] text-slate-400">Real 3D rendering</div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Prompt */}
        <div className="mt-10 flex flex-col items-center space-y-1 text-slate-500 text-xs font-mono">
          <span className="tracking-widest uppercase text-[10px]">SCROLL TO EXPLORE 3D WORLDS</span>
          <div className="w-4 h-7 border-2 border-slate-700 rounded-full flex justify-center p-1">
            <div className="w-1 h-1.5 bg-cyan-400 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
