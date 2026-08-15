import { Sparkles, ArrowRight, ShieldCheck, Zap, Users } from 'lucide-react';
import { CtaScene } from './3d/CtaScene';
import { ThemeConfig } from '../types';
import { soundEngine } from '../utils/audio';

interface CTASectionProps {
  theme: ThemeConfig;
  onEnterClick: () => void;
}

export function CTASection({ theme, onEnterClick }: CTASectionProps) {
  return (
    <section
      id="cta"
      className="relative min-h-[85vh] py-24 flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#060913] via-[#05070e] to-[#030408]"
    >
      {/* 3D Warp Background Canvas */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-75">
        <CtaScene color={theme.threeColor} />
      </div>

      {/* Ambient Neon Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[150px] opacity-20 pointer-events-none"
        style={{ backgroundColor: theme.primary }}
      />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Pill Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/40 text-cyan-300 text-xs font-semibold backdrop-blur-md mb-6 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Techfest IIT Bombay • Beyond Dimensions</span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-black text-white uppercase tracking-tight leading-tight">
          READY TO EXPLORE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-200 to-purple-400">
            THE FUTURE?
          </span>
        </h2>

        {/* Subtitle */}
        <p className="mt-6 max-w-xl text-sm sm:text-base text-slate-300 font-normal leading-relaxed bg-black/40 p-4 rounded-2xl backdrop-blur-sm border border-slate-800/60">
          Claim your official 3D Digital College Ambassador credentials, unlock the 3D developer learning guide, and step into Asia&apos;s largest science and technology festival.
        </p>

        {/* Call to Action Button */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={() => {
              soundEngine.playPulse();
              onEnterClick();
            }}
            className="group flex items-center space-x-3 px-10 py-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-base tracking-wide transition-all shadow-[0_0_35px_rgba(6,182,212,0.5)] hover:shadow-[0_0_50px_rgba(6,182,212,0.8)] transform hover:-translate-y-1"
          >
            <span>ENTER TECHFEST</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>

        {/* Credentials Badges */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-medium">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>Official IIT Bombay Ambassador Task</span>
          </div>
          <div className="flex items-center space-x-2">
            <Zap className="w-4 h-4 text-purple-400" />
            <span>100% Client-Side 3D WebGL</span>
          </div>
          <div className="flex items-center space-x-2">
            <Users className="w-4 h-4 text-sky-400" />
            <span>2,500+ Colleges Participating</span>
          </div>
        </div>
      </div>
    </section>
  );
}
