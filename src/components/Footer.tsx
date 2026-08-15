import { Sparkles, ArrowUp, Github, Code2, Globe, Heart } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface FooterProps {
  onOpenGuide: () => void;
}

export function Footer({ onOpenGuide }: FooterProps) {
  const scrollToTop = () => {
    soundEngine.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#04060c] border-t border-slate-800/80 pt-16 pb-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-slate-800/80">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-base font-extrabold text-white tracking-wider">
                TECHFEST IIT BOMBAY
              </span>
            </div>
            <p className="max-w-md text-slate-400 text-xs leading-relaxed">
              College Ambassador Program — Web Development Task 2: Build in 3D.
              Demonstrating real-time Three.js WebGL geometry, interactive kinetic gyroscopes, and scroll-driven spatial transformations.
            </p>
            <div className="flex items-center space-x-2 text-[11px] font-mono text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>3D WebGL Engine Active (60 FPS)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <div className="font-bold text-white uppercase tracking-wider text-xs font-mono">
              3D Experiences
            </div>
            <ul className="space-y-2">
              <li>
                <a href="#hero" className="hover:text-cyan-300 transition-colors">
                  Spatial Core (Hero)
                </a>
              </li>
              <li>
                <a href="#tech" className="hover:text-cyan-300 transition-colors">
                  AI & Robotics (Technologies)
                </a>
              </li>
              <li>
                <a href="#scroll-3d" className="hover:text-cyan-300 transition-colors">
                  Dimensions in Motion (Scroll 3D)
                </a>
              </li>
              <li>
                <a href="#interactive" className="hover:text-cyan-300 transition-colors">
                  Touch the Future (Interactive)
                </a>
              </li>
              <li>
                <a href="#timeline" className="hover:text-cyan-300 transition-colors">
                  Future Timeline 2026-2050
                </a>
              </li>
            </ul>
          </div>

          {/* Educational Resources */}
          <div className="space-y-3">
            <div className="font-bold text-white uppercase tracking-wider text-xs font-mono">
              Learning & Tools
            </div>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    onOpenGuide();
                  }}
                  className="hover:text-cyan-300 transition-colors text-left flex items-center gap-1.5"
                >
                  <Code2 className="w-3.5 h-3.5 text-purple-400" />
                  <span>3D Learning Guide (10 Topics)</span>
                </button>
              </li>
              <li>
                <span className="text-slate-500">React Three Fiber (R3F)</span>
              </li>
              <li>
                <span className="text-slate-500">Three.js WebGL Core</span>
              </li>
              <li>
                <span className="text-slate-500">Tailwind CSS & Motion</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div className="flex items-center space-x-1">
            <span>Built for Techfest IIT Bombay College Ambassador Program.</span>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={scrollToTop}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5 text-cyan-400" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
