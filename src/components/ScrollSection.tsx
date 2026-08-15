import { useState, useEffect, useRef } from 'react';
import { Sparkles, Layers, Sliders, Eye, MoveRight, HelpCircle } from 'lucide-react';
import { ScrollMorphScene } from './3d/ScrollMorphScene';
import { ThemeConfig } from '../types';
import { soundEngine } from '../utils/audio';

interface ScrollSectionProps {
  theme: ThemeConfig;
}

const STAGES = [
  {
    id: 0,
    title: 'Phase I: Spatial Singularity',
    subtitle: 'Primary Coordinate Genesis',
    description:
      'The initial quantum core initializes at center coordinates (0,0,0). Rotation begins at baseline frequency as space-time matrix stabilizes.',
    metrics: { rotation: '0° - 120°', cameraZ: '5.2 units', topology: 'Icosahedral Core' },
  },
  {
    id: 1,
    title: 'Phase II: Cybernetic Topology',
    subtitle: 'Geometric Flux & Warp',
    description:
      'As scroll acceleration increases, the core morphs into a high-order Torus Knot with wireframe mesh calculations on the GPU.',
    metrics: { rotation: '120° - 240°', cameraZ: '4.8 units', topology: 'Torus Knot Matrix' },
  },
  {
    id: 2,
    title: 'Phase III: Holographic Nexus',
    subtitle: 'Crystal Polyhedral Expansion',
    description:
      'The artifact unfolds into an octahedral crystal structure with expanding orbital gyroscope rings and dynamic specular reflection.',
    metrics: { rotation: '240° - 360°', cameraZ: '4.4 units', topology: 'Octahedral Lattice' },
  },
  {
    id: 3,
    title: 'Phase IV: Quantum Synthesis',
    subtitle: 'Trans-Dimensional Convergence',
    description:
      'Full 720° multidimensional hyper-spin. Satellite data nodes synchronize along the equatorial perimeter as dimensional gates open.',
    metrics: { rotation: '360° - 720°', cameraZ: '4.0 units', topology: 'Synchronized Cluster' },
  },
];

export function ScrollSection({ theme }: ScrollSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.2);
  const [manualScrub, setManualScrub] = useState(false);

  // Monitor scroll position relative to this section
  useEffect(() => {
    const handleScroll = () => {
      if (manualScrub) return; // Keep manual override if active
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Section starts entering when top <= windowHeight, ends when bottom <= 0
      const totalDist = rect.height + windowHeight;
      const currentDist = windowHeight - rect.top;
      const progress = Math.min(Math.max(currentDist / totalDist, 0), 1);

      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [manualScrub]);

  // Determine active stage index (0 to 3) based on scroll progress
  const activeStageIndex = Math.min(Math.floor(scrollProgress * 4), 3);
  const activeStage = STAGES[activeStageIndex];

  const handleStageSelect = (idx: number) => {
    soundEngine.playHover();
    setManualScrub(true);
    setScrollProgress(idx * 0.28 + 0.1);
  };

  return (
    <section
      id="scroll-3d"
      ref={sectionRef}
      className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-4">
          <Layers className="w-3.5 h-3.5" />
          <span>Scroll-Driven Spatial Transformations</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
          DIMENSIONS IN MOTION
        </h2>
        <p className="mt-4 text-sm sm:text-base text-slate-400">
          Scroll down your browser page or adjust the real-time dimensional scrubber below to observe the 3D camera zoom, multi-axis mesh rotation, and structural topology transitions.
        </p>
      </div>

      {/* Main 3D Scroll Stage Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl bg-[#090e1b]/80 border border-slate-800/90 p-6 sm:p-8 lg:p-10 shadow-2xl backdrop-blur-md relative overflow-hidden">
        {/* Ambient Corner Glow */}
        <div
          className="absolute -top-20 -left-20 w-80 h-80 rounded-full blur-[100px] opacity-20 pointer-events-none"
          style={{ backgroundColor: theme.primary }}
        />

        {/* Left Column: Interactive 3D Canvas Viewport */}
        <div className="lg:col-span-7 h-[380px] sm:h-[450px] lg:h-[500px] rounded-2xl bg-gradient-to-b from-[#060913] to-[#04060d] border border-cyan-500/30 relative overflow-hidden flex items-center justify-center shadow-inner">
          <ScrollMorphScene
            scrollProgress={scrollProgress}
            activeStage={activeStageIndex}
            color={theme.threeColor}
          />

          {/* Real-time 3D Telemetry Overlay Badge */}
          <div className="absolute top-4 left-4 p-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 backdrop-blur-md text-[11px] font-mono text-slate-300 space-y-1">
            <div className="flex items-center space-x-1.5 text-cyan-400 font-bold">
              <Eye className="w-3.5 h-3.5" />
              <span>3D TELEMETRY</span>
            </div>
            <div>
              Rot Y: <span className="text-white">{(scrollProgress * 720).toFixed(0)}°</span>
            </div>
            <div>
              Cam Z: <span className="text-white">{(5.2 - scrollProgress * 1.2).toFixed(2)}u</span>
            </div>
            <div>
              Progress: <span className="text-cyan-300">{(scrollProgress * 100).toFixed(0)}%</span>
            </div>
          </div>

          {/* Quick Stage Pills */}
          <div className="absolute bottom-4 left-4 right-4 flex justify-between gap-1.5 bg-slate-950/80 p-1.5 rounded-xl border border-slate-800">
            {STAGES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => handleStageSelect(idx)}
                className={`flex-1 py-1.5 px-2 rounded-lg text-[10px] font-mono font-bold transition-all truncate ${
                  activeStageIndex === idx
                    ? 'bg-cyan-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                Phase {idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Stage Narrative & Interactive Scrubber */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          {/* Active Phase Card */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
                {activeStage.subtitle}
              </span>
              <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-bold">
                Dimension {(scrollProgress * 4).toFixed(1)} / 4.0
              </span>
            </div>

            <h3 className="text-2xl font-black text-white tracking-wide">
              {activeStage.title}
            </h3>

            <p className="text-sm text-slate-300 leading-relaxed bg-slate-900/50 p-3.5 rounded-xl border border-slate-800">
              {activeStage.description}
            </p>
          </div>

          {/* Real-time Metric Badges */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
              <div className="text-[10px] font-mono text-slate-400 uppercase">Rotation</div>
              <div className="text-xs font-bold text-white mt-0.5">{activeStage.metrics.rotation}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
              <div className="text-[10px] font-mono text-slate-400 uppercase">Camera</div>
              <div className="text-xs font-bold text-cyan-400 mt-0.5">{activeStage.metrics.cameraZ}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 truncate">
              <div className="text-[10px] font-mono text-slate-400 uppercase">Geometry</div>
              <div className="text-xs font-bold text-purple-300 mt-0.5 truncate">{activeStage.metrics.topology.split(' ')[0]}</div>
            </div>
          </div>

          {/* Interactive Scroll Scrubber Slider */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                Live 3D Scroll Scrubber
              </span>
              <span className="font-mono text-cyan-400 font-bold">
                {(scrollProgress * 100).toFixed(0)}%
              </span>
            </div>

            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={scrollProgress}
              onChange={(e) => {
                setManualScrub(true);
                setScrollProgress(parseFloat(e.target.value));
              }}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />

            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span>0% (Initial)</span>
              <span>50% (Mid-Morph)</span>
              <span>100% (Converged)</span>
            </div>
          </div>

          {manualScrub && (
            <button
              onClick={() => {
                soundEngine.playClick();
                setManualScrub(false);
              }}
              className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center justify-center gap-1.5"
            >
              <MoveRight className="w-3.5 h-3.5" />
              <span>Resume Window Scroll Sync</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
