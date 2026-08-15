import { useState } from 'react';
import { Calendar, Sparkles, CheckCircle2, ChevronRight, Zap, Shield, Globe, Cpu } from 'lucide-react';
import { TimelineMilestone, ThemeConfig } from '../types';
import { soundEngine } from '../utils/audio';

interface TimelineProps {
  theme: ThemeConfig;
}

const TIMELINE_DATA: TimelineMilestone[] = [
  {
    year: '2026',
    title: 'Autonomous Multi-Agent Synapses',
    stage: 'Techfest 2026 Debut',
    description:
      'Widespread deployment of decentralized multi-agent LLM swarms coordinating autonomous research, robotic manufacturing, and spatial WebGL environments.',
    impact: 'First fully decentralized AI campus ambassador network initialized at IIT Bombay.',
    status: 'active',
    tags: ['Swarm Intelligence', 'Spatial Web', 'Autonomous Agents'],
  },
  {
    year: '2030',
    title: 'Room-Temperature Quantum Superiority',
    stage: 'Quantum Phase Shift',
    description:
      'Commercial quantum processors with 10,000+ error-corrected topological qubits achieving sub-femtosecond material simulation and molecular drug discovery.',
    impact: 'Global climate simulation fidelity reaches 99.8% precision.',
    status: 'upcoming',
    tags: ['Topological Qubits', 'Photonics', 'Cryo-Free Computing'],
  },
  {
    year: '2040',
    title: 'Planetary Fusion Grid & Bio-Cybernetic Mesh',
    stage: 'Energy & Cognitive Fusion',
    description:
      'Clean zero-carbon net-positive magnetic confinement fusion powers global direct-neural bio-implants and holographic telepresence networks.',
    impact: 'Infinite sustainable compute with zero environmental footprint.',
    status: 'speculative',
    tags: ['Compact Fusion', 'Neural Lace', 'Zero-Carbon Matrix'],
  },
  {
    year: '2050',
    title: 'Interplanetary Consciousness & Warp Spatial Core',
    stage: 'Trans-Dimensional Frontier',
    description:
      'Interstellar relay arrays connect autonomous colonies across Mars and Europa via entangled quantum quantum repeaters and relativistic spatial propulsion.',
    impact: 'Human civilization officially transitions into a multi-planetary 3D existence.',
    status: 'speculative',
    tags: ['Interstellar Relay', 'Warp Dynamics', 'Cosmic Topology'],
  },
];

export function Timeline({ theme }: TimelineProps) {
  const [selectedYear, setSelectedYear] = useState<string>('2026');

  const activeMilestone =
    TIMELINE_DATA.find((m) => m.year === selectedYear) || TIMELINE_DATA[0];

  return (
    <section
      id="timeline"
      className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-4">
          <Calendar className="w-3.5 h-3.5" />
          <span>Fictional Technological Milestones</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
          FUTURE TIMELINE
        </h2>
        <p className="mt-4 text-sm sm:text-base text-slate-400">
          From Techfest 2026 through the mid-21st century: explore the projected timeline of human technological leapfrogs, connected by our continuous quantum spine.
        </p>
      </div>

      {/* Futuristic Timeline Spine Bar */}
      <div className="relative mb-14">
        {/* Glowing connector neon line */}
        <div className="absolute top-1/2 left-0 right-0 h-1 -translate-y-1/2 bg-slate-800" />
        <div
          className="absolute top-1/2 left-0 h-1 -translate-y-1/2 bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-500 shadow-[0_0_15px_rgba(6,182,212,0.6)] transition-all duration-500"
          style={{
            width:
              selectedYear === '2026'
                ? '12%'
                : selectedYear === '2030'
                ? '38%'
                : selectedYear === '2040'
                ? '68%'
                : '100%',
          }}
        />

        {/* Milestone Indicator Nodes */}
        <div className="relative z-10 grid grid-cols-4 gap-2">
          {TIMELINE_DATA.map((item) => {
            const isSelected = selectedYear === item.year;
            return (
              <button
                key={item.year}
                onClick={() => {
                  soundEngine.playHover();
                  setSelectedYear(item.year);
                }}
                className="flex flex-col items-center group focus:outline-none"
              >
                {/* Node Pill */}
                <div
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                    isSelected
                      ? 'bg-cyan-500 text-slate-950 scale-110 shadow-[0_0_20px_rgba(6,182,212,0.6)] font-black'
                      : 'bg-slate-900 border border-slate-700 text-slate-400 group-hover:border-cyan-400 group-hover:text-white font-bold'
                  }`}
                >
                  <span className="text-xs sm:text-sm">{item.year.slice(2)}</span>
                </div>

                <div className="mt-3 text-center">
                  <div
                    className={`text-xs sm:text-sm font-bold transition-colors ${
                      isSelected ? 'text-cyan-300' : 'text-slate-400 group-hover:text-slate-200'
                    }`}
                  >
                    {item.year}
                  </div>
                  <div className="text-[10px] text-slate-500 hidden sm:block truncate max-w-[120px]">
                    {item.stage}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Milestone Glassmorphism Card */}
      <div className="rounded-3xl bg-[#090e1b]/80 border border-cyan-500/30 p-6 sm:p-10 shadow-2xl relative overflow-hidden backdrop-blur-md">
        <div
          className="absolute -top-10 -right-10 w-64 h-64 rounded-full blur-[90px] opacity-20 pointer-events-none"
          style={{ backgroundColor: theme.primary }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center space-x-3">
              <span className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-200">
                {activeMilestone.year}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                {activeMilestone.stage}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide">
              {activeMilestone.title}
            </h3>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {activeMilestone.description}
            </p>

            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs sm:text-sm text-cyan-200/90 flex items-start space-x-2">
              <Zap className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">Global Impact: </strong>
                {activeMilestone.impact}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {activeMilestone.tags.map((tag, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-400"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950 border border-slate-800 text-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              {selectedYear === '2026' ? (
                <Cpu className="w-7 h-7" />
              ) : selectedYear === '2030' ? (
                <Sparkles className="w-7 h-7" />
              ) : selectedYear === '2040' ? (
                <Shield className="w-7 h-7" />
              ) : (
                <Globe className="w-7 h-7" />
              )}
            </div>
            <div className="text-xs font-bold text-white uppercase tracking-wider">
              Dimension Status
            </div>
            <div className="text-xs text-slate-400 capitalize">
              {activeMilestone.status === 'active'
                ? 'Verified Reality in 2026'
                : 'Projected Computational Horizon'}
            </div>
            <div className="pt-2">
              <span className="text-[10px] font-mono px-2 py-1 rounded bg-slate-800 text-cyan-300">
                PROBABILITY: 99.4%
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
