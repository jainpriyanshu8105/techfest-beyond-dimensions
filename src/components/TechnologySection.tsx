import { useState } from 'react';
import { Sparkles, Brain, Bot, Cpu, ArrowUpRight, Zap, Check } from 'lucide-react';
import { TechCardScene } from './3d/TechCardScene';
import { TechnologyItem, ThemeConfig } from '../types';
import { soundEngine } from '../utils/audio';

interface TechnologySectionProps {
  theme: ThemeConfig;
}

const TECH_DATA: TechnologyItem[] = [
  {
    id: 'ai',
    title: 'ARTIFICIAL INTELLIGENCE',
    category: 'Cognitive Computing',
    description:
      'Neural networks and generative architectures capable of multidimensional reasoning, real-time spatial vision, and adaptive cognition.',
    specs: ['Deep Neural Nodes', 'Self-Organizing Latent Space', 'Sub-millisecond Inference'],
    color: '#38bdf8',
    modelType: 'ai',
  },
  {
    id: 'robotics',
    title: 'ROBOTICS & BIONICS',
    category: 'Autonomous Systems',
    description:
      'Kinematic multi-axis gimbals and adaptive biomechatronics engineering autonomous navigation across extreme environments.',
    specs: ['6-DOF Gyro Actuation', 'Tactile Feedback Matrix', 'Reinforcement Dynamics'],
    color: '#a855f7',
    modelType: 'robotics',
  },
  {
    id: 'quantum',
    title: 'FUTURE COMPUTING',
    category: 'Quantum Supercomputing',
    description:
      'Quantum superposition lattice structures and photon processors solving hyper-complex cryptographic and planetary simulations.',
    specs: ['Topological Qubits', 'Coherence Stabilization', 'Entangled Architecture'],
    color: '#06b6d4',
    modelType: 'quantum',
  },
];

export function TechnologySection({ theme }: TechnologySectionProps) {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [selectedTech, setSelectedTech] = useState<TechnologyItem | null>(null);

  const getTechIcon = (type: string) => {
    switch (type) {
      case 'ai':
        return Brain;
      case 'robotics':
        return Bot;
      default:
        return Cpu;
    }
  };

  return (
    <section
      id="tech"
      className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Core Exhibition Tracks</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
          EXPLORE THE TECHNOLOGY
        </h2>
        <p className="mt-4 text-sm sm:text-base text-slate-400">
          Hover over each 3D artifact to activate its kinematics, enhance its photon glow, and inspect futuristic engineering specifications.
        </p>
      </div>

      {/* 3 Interactive 3D Technology Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {TECH_DATA.map((item) => {
          const isHovered = hoveredCard === item.id;
          const Icon = getTechIcon(item.modelType);

          return (
            <div
              key={item.id}
              onMouseEnter={() => {
                soundEngine.playHover();
                setHoveredCard(item.id);
              }}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => {
                soundEngine.playClick();
                setSelectedTech(item);
              }}
              className={`group relative rounded-2xl bg-[#090e1a]/80 border transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer ${
                isHovered
                  ? 'border-cyan-400/60 shadow-[0_10px_30px_rgba(6,182,212,0.25)] -translate-y-2'
                  : 'border-slate-800/80 hover:border-slate-700'
              }`}
            >
              {/* Dynamic Neon Corner Glow */}
              <div
                className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl pointer-events-none transition-opacity duration-300 ${
                  isHovered ? 'opacity-40' : 'opacity-10'
                }`}
                style={{ backgroundColor: item.color }}
              />

              {/* Card 3D WebGL Viewport */}
              <div className="p-4 pt-6">
                <div className="flex items-center justify-between px-2 mb-2">
                  <div className="flex items-center space-x-2">
                    <div
                      className="p-1.5 rounded-lg border text-xs"
                      style={{
                        backgroundColor: `${item.color}15`,
                        borderColor: `${item.color}40`,
                        color: item.color,
                      }}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                      {item.category}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700">
                    3D Interactive
                  </span>
                </div>

                {/* The 3D Canvas */}
                <div className="rounded-xl bg-slate-950/40 border border-slate-900 overflow-hidden">
                  <TechCardScene
                    type={item.modelType}
                    isHovered={isHovered}
                    color={item.color}
                  />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 pt-2 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white tracking-wide group-hover:text-cyan-300 transition-colors flex items-center justify-between">
                    <span>{item.title}</span>
                    <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Specs List */}
                <div className="mt-6 pt-4 border-t border-slate-800/80 space-y-1.5">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold mb-1">
                    System Architecture
                  </div>
                  {item.specs.map((spec, i) => (
                    <div
                      key={i}
                      className="flex items-center space-x-2 text-xs text-slate-300"
                    >
                      <Zap
                        className="w-3 h-3 shrink-0"
                        style={{ color: item.color }}
                      />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hover Status Indicator Bar */}
              <div
                className="h-1 w-full transition-all duration-300"
                style={{
                  backgroundColor: isHovered ? item.color : 'transparent',
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Detail Modal for Selected Tech */}
      {selectedTech && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-[#0a0f1d] border border-cyan-500/40 rounded-2xl p-6 shadow-2xl text-slate-100">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-semibold">
                  {selectedTech.category}
                </span>
                <h3 className="text-2xl font-black text-white mt-1">
                  {selectedTech.title}
                </h3>
              </div>
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedTech(null);
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-slate-800/80"
              >
                ✕
              </button>
            </div>

            <div className="my-5 rounded-xl bg-slate-950/60 border border-slate-800 p-2">
              <TechCardScene
                type={selectedTech.modelType}
                isHovered={true}
                color={selectedTech.color}
              />
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              {selectedTech.description}
            </p>

            <div className="mt-5 pt-4 border-t border-slate-800 space-y-2">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Key Innovations at Techfest 2026
              </div>
              {selectedTech.specs.map((spec, i) => (
                <div
                  key={i}
                  className="flex items-center space-x-2 text-xs text-slate-300 bg-slate-900/60 p-2 rounded-lg border border-slate-800"
                >
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{spec}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedTech(null);
                }}
                className="px-5 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 transition-colors"
              >
                Done Inspecting
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
